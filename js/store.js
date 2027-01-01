/* Storage for the AXION X1 site.
   1. PHP host (api/api.php present): content.json, messages and uploads live on the server.
   2. Claude artifact preview: the artifact database (db) and asset store.
   3. Otherwise: read-only, default content. */
window.AXStore = (() => {
  let mode = 'static', db = null, assets = null, user = null, token = '';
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
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

  return {
    get mode() { return mode; },
    detect,

    async loadContent() {
      if (mode === 'php') { const j = await phpGet('content'); return j.content || null; }
      if (mode === 'db') { const s = await withTimeout(db.doc('site/content').get(), 10000); return s && s.exists ? JSON.parse(s.data().json || 'null') : null; }
      try { const r = await fetch('content.json', { cache: 'no-store' }); if (r.ok) return await r.json(); } catch (e) {}
      return null;
    },
    async saveContent(obj) {
      const json = JSON.stringify(obj);
      if (mode === 'php') return phpPost('save', { content: obj });
      if (mode === 'db') return db.doc('site/content').set({ json, at: Date.now() });
      throw new Error('No storage here: deploy the site with its api folder to save changes.');
    },

    /* Admin access */
    async canAdmin() {
      if (mode === 'php') return !!token;
      if (mode === 'db') { try { return (await user?.canEdit()) ?? false; } catch (e) { return false; } }
      return false;
    },
    async login(password) {
      if (mode !== 'php') return this.canAdmin();
      const j = await phpPost('login', { password });
      token = j.token; try { sessionStorage.setItem('ax_token', token); } catch (e) {}
      return true;
    },
    async changePassword(oldPw, newPw) { if (mode !== 'php') throw new Error('Only on the hosted site'); return phpPost('password', { old: oldPw, new: newPw }); },
    logout() { token = ''; try { sessionStorage.removeItem('ax_token'); } catch (e) {} },

    /* Messages (contact form, quote and order requests) */
    async sendMessage(msg) {
      const m = Object.assign({ id: uid(), at: Date.now(), status: 'new' }, msg);
      if (mode === 'php') return phpPost('message', m);
      if (mode === 'db') return db.doc('messages/' + m.id).set(m);
      throw new Error('offline');
    },
    async listMessages() {
      if (mode === 'php') return (await phpGet('messages')).messages || [];
      if (mode === 'db') { const q = await db.collection('messages').get(); return q.docs.map((d) => d.data()); }
      return [];
    },
    async updateMessage(id, patch) {
      if (mode === 'php') return phpPost('message_update', { id, patch });
      if (mode === 'db') return db.doc('messages/' + id).update(patch);
    },
    async deleteMessage(id) {
      if (mode === 'php') return phpPost('message_delete', { id });
      if (mode === 'db') return db.doc('messages/' + id).delete();
    },

    /* Images */
    async upload(file) {
      if (mode === 'php') {
        const fd = new FormData(); fd.append('file', file);
        const r = await fetch(api + '?action=upload', { method: 'POST', body: fd, headers: token ? { 'X-Auth': token } : {} });
        const j = await r.json(); if (!j.ok) throw new Error(j.error || 'Upload failed'); return j.url;
      }
      if (mode === 'db' && assets) { const a = await assets.upload(file); return a.url; }
      throw new Error('Uploads need the hosted site (or edit rights in the preview).');
    }
  };
})();
