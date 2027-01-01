/* Storage for the AXION X1 site.
   1. PHP host (api/api.php present): content.json, messages and uploads live on the server.
   2. Claude artifact preview: the artifact database (db) and asset store.
   3. Supabase (js/config.js): accounts, orders, content and images.
   4. Otherwise: read-only, default content. Forms are always emailed through FormSubmit. */
window.AXStore = (() => {
  let mode = 'static', db = null, assets = null, user = null, token = '', sb = null;
  const CFG = window.AX_CONFIG || {};
  try { token = sessionStorage.getItem('ax_token') || ''; } catch (e) {}
  const api = 'api/api.php';

  const withTimeout = (p, ms) => Promise.race([p, new Promise((r) => setTimeout(() => r(null), ms))]);

  async function detect() {
    try {
      const r = await withTimeout(fetch(api + '?action=ping', { cache: 'no-store' }), 4000);
      if (r && r.ok && (r.headers.get('content-type') || '').includes('json')) {
        const j = await r.json();
        if (j && j.ok) { mode = 'php'; return mode; }
      }
    } catch (e) {}
    if (CFG.supabaseUrl && CFG.supabaseKey && window.supabase) {
      try { sb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseKey); mode = 'supabase'; return mode; } catch (e) { sb = null; }
    }
    if (window.claude && window.claude.use) {
      db = await withTimeout(window.claude.use('db'), 8000);
      if (db) {
        mode = 'db';
        assets = await withTimeout(window.claude.use('assets'), 5000);
        user = await withTimeout(window.claude.use('user'), 5000);
      }
    }
    return mode;
  }

  async function phpGet(action) {
    const r = await fetch(api + '?action=' + action, { cache: 'no-store', headers: token ? { 'X-Auth': token } : {} });
    const j = await r.json();
    if (!j.ok) throw new Error(j.error || 'Request failed');
    return j;
  }
  async function phpPost(action, body) {
    const r = await fetch(api + '?action=' + action, {
      method: 'POST',
      headers: Object.assign({ 'Content-Type': 'application/json' }, token ? { 'X-Auth': token } : {}),
      body: JSON.stringify(body || {})
    });
    const j = await r.json();
    if (!j.ok) throw new Error(j.error || 'Request failed');
    return j;
  }
  async function mailForm(m) {
    if (!CFG.formEmail) throw new Error('offline');
    const body = {
      _subject: 'AXION X1 — ' + (m.type || 'message') + ' — ' + (m.name || ''),
      _template: 'table', _captcha: 'false',
      name: m.name || '', contact: m.contact || '', email: /@/.test(m.contact || '') ? m.contact : '',
      type: m.type || '', organisation: m.org || '', message: m.message || '',
      items: (m.items || []).join('\n'), language: m.lang || ''
    };
    const r = await fetch('https://formsubmit.co/ajax/' + encodeURIComponent(CFG.formEmail), {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body)
    });
    const j = await r.json().catch(() => ({}));
    if (String(j.success) !== 'true') { const e = new Error(j.message || 'Sending failed'); e.server = true; throw e; }
    return true;
  }
  const sbErr = (r) => { if (r && r.error) throw new Error(r.error.message); return r ? r.data : null; };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

  return {
    get mode() { return mode; },
    detect,

    async loadContent() {
      if (mode === 'php') { const j = await phpGet('content'); return j.content || null; }
      if (mode === 'supabase') { const r = await withTimeout(sb.from('site_content').select('content').eq('id', 1).maybeSingle(), 10000); if (r && r.data) return r.data.content; }
      if (mode === 'db') { const s = await withTimeout(db.doc('site/content').get(), 10000); return s && s.exists ? JSON.parse(s.data().json || 'null') : null; }
      try { const r = await fetch('content.json', { cache: 'no-store' }); if (r.ok) return await r.json(); } catch (e) {}
      return null;
    },
    async saveContent(obj) {
      const json = JSON.stringify(obj);
      if (mode === 'php') return phpPost('save', { content: obj });
      if (mode === 'db') return db.doc('site/content').set({ json, at: Date.now() });
      if (mode === 'supabase') return sbErr(await sb.from('site_content').upsert({ id: 1, content: obj, updated_at: new Date().toISOString() }));
      throw new Error('No storage here: deploy the site with its api folder to save changes.');
    },

    /* Admin access */
    async canAdmin() {
      if (mode === 'php') return !!token;
      if (mode === 'db') { try { return (await user?.canEdit()) ?? false; } catch (e) { return false; } }
      if (mode === 'supabase') { const r = await sb.rpc('is_admin'); return !!(r && r.data); }
      return false;
    },
    async login(password, email) {
      if (mode === 'supabase') { sbErr(await sb.auth.signInWithPassword({ email, password })); if (!(await this.canAdmin())) throw new Error('not admin'); return true; }
      if (mode !== 'php') return this.canAdmin();
      const j = await phpPost('login', { password });
      token = j.token; try { sessionStorage.setItem('ax_token', token); } catch (e) {}
      return true;
    },
    async changePassword(oldPw, newPw) { if (mode !== 'php') throw new Error('Only on the hosted site'); return phpPost('password', { old: oldPw, new: newPw }); },
    logout() { if (sb) sb.auth.signOut(); token = ''; try { sessionStorage.removeItem('ax_token'); } catch (e) {} },

    /* Messages (contact form, quote and order requests) */
    async sendMessage(msg) {
      const m = Object.assign({ id: uid(), at: Date.now(), status: 'new' }, msg);
      if (mode === 'php') return phpPost('message', m);
      if (mode === 'db') return db.doc('messages/' + m.id).set(m);
      let stored = false;
      if (mode === 'supabase') {
        const r = await sb.from('requests').insert({ type: m.type, name: m.name, contact: m.contact, org: m.org || '', message: m.message || '', items: m.items || [], lang: m.lang || '' });
        if (!r.error) stored = true;
      }
      try { await mailForm(m); } catch (e) { if (!stored) throw e; }
      return true;
    },
    async listMessages() {
      if (mode === 'php') return (await phpGet('messages')).messages || [];
      if (mode === 'db') { const q = await db.collection('messages').get(); return q.docs.map((d) => d.data()); }
      if (mode === 'supabase') return (sbErr(await sb.from('requests').select('*').order('created_at', { ascending: false }).limit(500)) || []).map((r) => Object.assign({}, r, { at: Date.parse(r.created_at) }));
      return [];
    },
    async updateMessage(id, patch) {
      if (mode === 'php') return phpPost('message_update', { id, patch });
      if (mode === 'db') return db.doc('messages/' + id).update(patch);
      if (mode === 'supabase') return sbErr(await sb.from('requests').update(patch).eq('id', id));
    },
    async deleteMessage(id) {
      if (mode === 'php') return phpPost('message_delete', { id });
      if (mode === 'db') return db.doc('messages/' + id).delete();
      if (mode === 'supabase') return sbErr(await sb.from('requests').delete().eq('id', id));
    },

    /* Customer accounts (Supabase) */
    get accounts() { return mode === 'supabase'; },
    async me() { if (!sb) return null; const r = await sb.auth.getUser(); return (r && r.data && r.data.user) || null; },
    onAuth(fn) { if (sb) sb.auth.onAuthStateChange((_e, s) => fn(s ? s.user : null)); },
    async signIn(email, password) { return sbErr(await sb.auth.signInWithPassword({ email, password })); },
    async signUp(email, password, name, phone) {
      return sbErr(await sb.auth.signUp({ email, password, options: { data: { full_name: name, phone }, emailRedirectTo: location.origin + location.pathname } }));
    },
    async resetPassword(email) { return sbErr(await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname + '#account' })); },
    async setPassword(pw) { return sbErr(await sb.auth.updateUser({ password: pw })); },
    async signOut() { if (sb) await sb.auth.signOut(); },
    async myRequests() {
      const u = await this.me(); if (!u) return [];
      return sbErr(await sb.from('requests').select('id,created_at,type,items,message,status').eq('user_id', u.id).order('created_at', { ascending: false }).limit(50)) || [];
    },

    /* Images */
    async upload(file) {
      if (mode === 'php') {
        const fd = new FormData(); fd.append('file', file);
        const r = await fetch(api + '?action=upload', { method: 'POST', body: fd, headers: token ? { 'X-Auth': token } : {} });
        const j = await r.json(); if (!j.ok) throw new Error(j.error || 'Upload failed'); return j.url;
      }
      if (mode === 'db' && assets) { const a = await assets.upload(file); return a.url; }
      if (mode === 'supabase') {
        const name = Date.now() + '-' + file.name.replace(/[^a-z0-9.]+/gi, '-').toLowerCase();
        sbErr(await sb.storage.from('media').upload(name, file, { contentType: file.type }));
        return sb.storage.from('media').getPublicUrl(name).data.publicUrl;
      }
      throw new Error('Uploads need the hosted site (or edit rights in the preview).');
    }
  };
})();
