/* AXION X1 — admin dashboard (#admin-panel) */
window.AXAdmin = (() => {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const root = () => $('#admin');
  let ui = 'ar', elang = 'ar', W = null, dirty = false, view = 'overview', isReady = false, allowed = null, msgs = [], lastSaved = null;
  try { ui = localStorage.getItem('ax_admin_ui') || 'ar'; } catch (e) {}

  const S = {
    ar: { title: 'لوحة التحكم', slides: 'الشرائح المتحركة', pagesV: 'الصفحات والأقسام', promises: 'شريط المزايا', icon: 'الأيقونة', imgA: 'الصورة الأولى (الماشينة)', imgB: 'الصورة الثانية', inside: 'من داخل الماشينة', uses: 'ماذا يمكنك أن تصنع', cat: 'الفئة', cats: 'فئات المتجر', overview: 'نظرة عامة', general: 'الواجهة والأسعار', features: 'المزايا', workflow: 'خطوات العمل', software: 'البرنامج والتحميل', layers: 'الطبقات والأوقات', specs: 'المواصفات', shop: 'المتجر والعلبة', gallery: 'المعرض', faq: 'الأسئلة', messages: 'الرسائل', settings: 'الإعدادات',
      save: 'حفظ ونشر', saved: 'تم الحفظ والنشر', preview: 'معاينة الموقع', unsaved: 'تغييرات غير محفوظة', back: 'العودة للموقع', editIn: 'لغة التحرير', add: '+ إضافة', del: 'حذف', up: 'أعلى', down: 'أسفل',
      login: 'دخول', password: 'كلمة المرور', wrong: 'كلمة المرور غير صحيحة', logout: 'خروج', loading: 'جارٍ التحميل…',
      noRights: 'ليس لديك صلاحية التعديل على هذا الموقع. اطلب من المالك أن يمنحك صلاحية المحرّر.', staticMode: 'وضع المعاينة: يمكنك التعديل والمعاينة وتصدير الملف content.json، لكن الحفظ يحتاج استضافة الموقع مع مجلد api.',
      mode: 'التخزين', modes: { supabase: 'Supabase (حسابات وطلبات)', php: 'خادم PHP (الاستضافة)', db: 'قاعدة بيانات المعاينة', static: 'بدون تخزين' },
      kNew: 'رسائل جديدة', kAll: 'كل الرسائل', kProd: 'منتجات', kGal: 'صور المعرض', lastSave: 'آخر حفظ', never: 'لم يُحفظ بعد في هذه الجلسة',
      quick: 'اختصارات', tips: 'كل النصوص لها ثلاث لغات. اختر لغة التحرير من الأعلى ثم عدّل الحقول، ثم اضغط «حفظ ونشر».',
      heroT: 'العنوان الرئيسي', heroS: 'النص تحت العنوان', heroImg: 'صورة الواجهة', showImg: 'الصورة العريضة الملوّنة', ann: 'شريط الإعلان', annOn: 'إظهار شريط الإعلان', annT: 'نص الإعلان',
      price: 'سعر الماشينة (اتركه فارغًا لـ «السعر عند الطلب»)', currency: 'العملة', priceNote: 'نص السعر عند الطلب', stats: 'الأرقام البارزة', value: 'القيمة', unit: 'الوحدة', label: 'الوصف',
      color: 'اللون', name: 'الاسم', desc: 'الوصف', image: 'الصورة', upload: 'رفع صورة', uploading: 'جارٍ الرفع…', url: 'الرابط',
      softT: 'عنوان قسم البرنامج', softS: 'وصف البرنامج', points: 'نقاط البرنامج', point: 'نقطة', shots: 'لقطات الشاشة', shot: 'لقطة',
      dl: 'ملف التحميل', version: 'الإصدار', dlUrl: 'رابط ملف التثبيت (.exe)', size: 'الحجم', os: 'النظام', notes: 'ملاحظات',
      dlHelp: 'ارفع ملف PCB Studio Setup.exe إلى الاستضافة (مجلد downloads) أو إلى Google Drive، ثم ضع رابطه هنا. إذا بقي فارغًا يظهر زر «اطلب ملف التثبيت».',
      layers: 'الطبقات', n: 'الرقم', times: 'أوقات الإنتاج', size2: 'مقاس اللوحة', tA: 'دقائق (المغزل القياسي)', tB: 'دقائق (500W)', holes: 'عدد الثقوب',
      group: 'مجموعة', row: 'سطر', rows: 'الأسطر', key: 'الخاصية', val: 'القيمة',
      products: 'المنتجات والإكسسوارات', id: 'المعرّف', tag: 'التصنيف', pprice: 'السعر (فارغ = عند الطلب)', box: 'محتوى العلبة', item: 'عنصر',
      caption: 'التعليق', q: 'السؤال', a: 'الجواب',
      all: 'الكل', sNew: 'جديدة', sRead: 'مقروءة', sDone: 'تمت', reply: 'رد بالبريد', markRead: 'مقروءة', markDone: 'تمت', delMsg: 'حذف', confirmDel: 'حذف هذه الرسالة نهائيًا؟', noMsgs: 'لا توجد رسائل.', msgsNo: 'الرسائل تُحفظ فقط على الموقع المستضاف أو في المعاينة لمن لديه صلاحية.',
      contact: 'معلومات الاتصال', email: 'البريد الإلكتروني', phone: 'الهاتف', whatsapp: 'واتساب', address: 'العنوان', social: 'الشبكات الاجتماعية',
      pw: 'تغيير كلمة المرور', oldPw: 'كلمة المرور الحالية', newPw: 'كلمة المرور الجديدة (8 أحرف على الأقل)', pwOk: 'تم تغيير كلمة المرور', pwOnly: 'تغيير كلمة المرور متاح على الموقع المستضاف فقط.',
      backup: 'النسخ الاحتياطي', export: 'نسخ المحتوى (JSON)', copied: 'تم النسخ', copyHint: 'حدّد النص وانسخه', expHelp: 'احفظ النص المنسوخ في ملف content.json لتستعمله كنسخة احتياطية أو على استضافة بدون PHP.', ok: 'نعم', cancel: 'إلغاء', import: 'استيراد ملف JSON', reset: 'استعادة المحتوى الافتراضي', confirmReset: 'استبدال كل المحتوى بالمحتوى الافتراضي؟ (لن يُحفظ حتى تضغط حفظ)', imported: 'تم الاستيراد، راجع ثم احفظ', badJson: 'ملف غير صالح',
      leave: 'لديك تغييرات غير محفوظة. الخروج بدونها؟', colors: { cyan: 'أزرق سماوي', coral: 'مرجاني', sun: 'أصفر', ink: 'داكن' } },
    en: { title: 'Dashboard', slides: 'Hero slides', pagesV: 'Pages and sections', promises: 'Promise strip', icon: 'Icon', imgA: 'First image (machine)', imgB: 'Second image', inside: 'Inside the machine', uses: 'What you can make', cat: 'Category', cats: 'Shop categories', overview: 'Overview', general: 'Hero and prices', features: 'Features', workflow: 'Workflow', software: 'Software and download', layers: 'Layers and times', specs: 'Specifications', shop: 'Shop and box', gallery: 'Gallery', faq: 'FAQ', messages: 'Messages', settings: 'Settings',
      save: 'Save and publish', saved: 'Saved and published', preview: 'Preview site', unsaved: 'Unsaved changes', back: 'Back to site', editIn: 'Editing language', add: '+ Add', del: 'Delete', up: 'Up', down: 'Down',
      login: 'Sign in', password: 'Password', wrong: 'Wrong password', logout: 'Sign out', loading: 'Loading…',
      noRights: 'You do not have edit rights on this site. Ask the owner to make you an Editor.', staticMode: 'Preview mode: you can edit, preview and export content.json, but saving needs the hosted site with its api folder.',
      mode: 'Storage', modes: { supabase: 'Supabase (accounts and orders)', php: 'PHP server (hosting)', db: 'Preview database', static: 'No storage' },
      kNew: 'New messages', kAll: 'All messages', kProd: 'Products', kGal: 'Gallery images', lastSave: 'Last save', never: 'Not saved yet in this session',
      quick: 'Shortcuts', tips: 'Every text has three languages. Choose the editing language at the top, edit the fields, then press “Save and publish”.',
      heroT: 'Main title', heroS: 'Text under the title', heroImg: 'Hero image', showImg: 'Wide colour image', ann: 'Announcement bar', annOn: 'Show the announcement bar', annT: 'Announcement text',
      price: 'Machine price (leave empty for “Price on request”)', currency: 'Currency', priceNote: 'Price-on-request text', stats: 'Key figures', value: 'Value', unit: 'Unit', label: 'Label',
      color: 'Colour', name: 'Name', desc: 'Description', image: 'Image', upload: 'Upload image', uploading: 'Uploading…', url: 'URL',
      softT: 'Software section title', softS: 'Software description', points: 'Software points', point: 'Point', shots: 'Screenshots', shot: 'Screenshot',
      dl: 'Download file', version: 'Version', dlUrl: 'Installer link (.exe)', size: 'Size', os: 'System', notes: 'Notes',
      dlHelp: 'Upload PCB Studio Setup.exe to your hosting (downloads folder) or to Google Drive, then paste its link here. Left empty, the site shows “Request the installer”.',
      layers: 'Layers', n: 'Number', times: 'Production times', size2: 'Board size', tA: 'Minutes (standard spindle)', tB: 'Minutes (500 W)', holes: 'Holes',
      group: 'Group', row: 'Row', rows: 'Rows', key: 'Property', val: 'Value',
      products: 'Products and accessories', id: 'ID', tag: 'Category', pprice: 'Price (empty = on request)', box: 'In the box', item: 'Item',
      caption: 'Caption', q: 'Question', a: 'Answer',
      all: 'All', sNew: 'New', sRead: 'Read', sDone: 'Done', reply: 'Reply by email', markRead: 'Read', markDone: 'Done', delMsg: 'Delete', confirmDel: 'Delete this message for good?', noMsgs: 'No messages.', msgsNo: 'Messages are stored only on the hosted site, or in the preview for people with edit rights.',
      contact: 'Contact details', email: 'Email', phone: 'Phone', whatsapp: 'WhatsApp', address: 'Address', social: 'Social networks',
      pw: 'Change password', oldPw: 'Current password', newPw: 'New password (8+ characters)', pwOk: 'Password changed', pwOnly: 'Password change is available on the hosted site only.',
      backup: 'Backup', export: 'Copy content (JSON)', copied: 'Copied', copyHint: 'Select the text and copy it', expHelp: 'Save the copied text as content.json for a backup, or for hosting without PHP.', ok: 'Yes', cancel: 'Cancel', import: 'Import a JSON file', reset: 'Restore default content', confirmReset: 'Replace all content with the defaults? (Not saved until you press Save)', imported: 'Imported, review then save', badJson: 'Invalid file',
      leave: 'You have unsaved changes. Leave without them?', colors: { cyan: 'Cyan', coral: 'Coral', sun: 'Yellow', ink: 'Dark' } }
  };
  const t = (k) => S[ui][k] ?? S.en[k] ?? k;

  /* ---------- path helpers ---------- */
  const parts = (p) => p.split('.').map((x) => (/^\d+$/.test(x) ? +x : x));
  function get(p) { return parts(p).reduce((o, k) => (o == null ? undefined : o[k]), W); }
  function set(p, v) { const ks = parts(p); let o = W; for (let i = 0; i < ks.length - 1; i++) { if (o[ks[i]] == null) o[ks[i]] = typeof ks[i + 1] === 'number' ? [] : {}; o = o[ks[i]]; } o[ks[ks.length - 1]] = v; }
  function mlGet(p) { const v = get(p); return v == null ? '' : typeof v === 'object' ? v[elang] ?? '' : String(v); }
  function mlSet(p, val) { let v = get(p); if (v == null || typeof v !== 'object') { const s = v == null ? '' : String(v); v = { en: s, ar: s, fr: s }; } else v = Object.assign({}, v); v[elang] = val; set(p, v); }
  const mark = () => { dirty = true; const d = $('#adDirty'); if (d) d.classList.remove('hidden'); };

  /* ---------- field renderers ---------- */
  const F = {
    text: (p, label, o = {}) => `<label class="${o.wide ? 'wide' : ''}">${esc(label)}<input data-p="${p}" value="${esc(get(p) ?? '')}" ${o.dir ? `dir="${o.dir}"` : ''} ${o.ph ? `placeholder="${esc(o.ph)}"` : ''}></label>`,
    num: (p, label) => `<label>${esc(label)}<input type="number" data-p="${p}" data-num="1" value="${esc(get(p) ?? '')}"></label>`,
    ml: (p, label, o = {}) => `<label class="${o.wide ? 'wide' : ''}">${esc(label)}<span class="ml">${elang.toUpperCase()}</span>${o.area ? `<textarea data-ml="${p}" dir="${elang === 'ar' ? 'rtl' : 'ltr'}">${esc(mlGet(p))}</textarea>` : `<input data-ml="${p}" dir="${elang === 'ar' ? 'rtl' : 'ltr'}" value="${esc(mlGet(p))}">`}</label>`,
    bool: (p, label) => `<label class="wide" style="display:flex;gap:10px;align-items:center;color:var(--ink)"><input type="checkbox" style="width:22px;height:22px" data-p="${p}" data-bool="1" ${get(p) ? 'checked' : ''}>${esc(label)}</label>`,
    select: (p, label, opts) => `<label>${esc(label)}<select data-p="${p}">${opts.map(([v, l]) => `<option value="${esc(v)}" ${get(p) === v ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></label>`,
    img: (p, label, o = {}) => { const v = get(p) || ''; return `<label class="${o.wide === false ? '' : 'wide'}">${esc(label)}<span class="imgf"><img src="${esc(v)}" alt="" data-thumb="${p}" ${v ? '' : 'style="visibility:hidden"'}><input data-p="${p}" value="${esc(v)}" dir="ltr" placeholder="img/… or https://…"><button type="button" class="btn b-ghost" data-up="${p}" style="min-height:40px;font-size:13px">${esc(t('upload'))}</button><input type="file" accept="image/*" data-file="${p}"></span></label>`; }
  };

  /* a list of cards: path, title fn, fields fn(i, base), blank() */
  function list(path, title, fields, blank, o = {}) {
    const arr = get(path) || [];
    return `<div class="grid" style="gap:12px">${arr.map((_, i) => `<div class="card"><div class="hd"><b>${esc(title(i))}</b>
      <button class="ibtn" data-mv="${path}|${i}|-1" title="${esc(t('up'))}" aria-label="${esc(t('up'))}">↑</button>
      <button class="ibtn" data-mv="${path}|${i}|1" title="${esc(t('down'))}" aria-label="${esc(t('down'))}">↓</button>
      <button class="ibtn del" data-rm="${path}|${i}" title="${esc(t('del'))}" aria-label="${esc(t('del'))}">✕</button></div>
      <div class="fg">${fields(i, `${path}.${i}`)}</div></div>`).join('')}
      <button class="add" data-add="${path}" data-blank='${esc(JSON.stringify(blank()))}'>${esc(o.addLabel || t('add'))}</button></div>`;
  }
  const L = (o) => (o == null ? '' : typeof o === 'object' ? o[elang] || o.en || '' : String(o));
  const blankML = () => ({ en: '', ar: '', fr: '' });

  /* ---------- views ---------- */
  const V = {
    overview() {
      const n = msgs.filter((m) => m.status === 'new').length;
      return `<div class="kpis"><div class="kpi k2"><b>${n}</b>${esc(t('kNew'))}</div><div class="kpi k1"><b>${msgs.length}</b>${esc(t('kAll'))}</div><div class="kpi k3"><b>${(W.products || []).length}</b>${esc(t('kProd'))}</div><div class="kpi k4"><b>${(W.gallery || []).length}</b>${esc(t('kGal'))}</div></div>
        <div class="card"><h2>${esc(t('mode'))}: ${esc(t('modes')[AXStore.mode])}</h2><p style="margin:0;color:var(--ink2)">${esc(t('lastSave'))}: ${lastSaved ? new Date(lastSaved).toLocaleString() : esc(t('never'))}</p>${AXStore.mode === 'static' ? `<p class="note" style="margin-top:12px">${esc(t('staticMode'))}</p>` : ''}</div>
        <div class="card"><h2>${esc(t('quick'))}</h2><p style="color:var(--ink2)">${esc(t('tips'))}</p><div style="display:flex;gap:10px;flex-wrap:wrap">${['general', 'shop', 'software', 'gallery', 'messages'].map((k) => `<button class="btn b-ghost" data-go="${k}" style="min-height:40px;font-size:14px">${esc(t(k))}</button>`).join('')}</div></div>
        ${msgs.slice(0, 3).map(msgCard).join('')}`;
    },
    general() {
      return `<div class="card"><h2>${esc(t('heroT'))}</h2><div class="fg">${F.ml('hero.title', t('heroT'), { wide: true })}${F.ml('hero.sub', t('heroS'), { wide: true, area: true })}${F.img('hero.img', t('heroImg'))}${F.img('showImg', t('showImg'))}</div></div>
        <div class="card"><h2>${esc(t('ann'))}</h2><div class="fg">${F.bool('settings.announce.on', t('annOn'))}</div>${list('settings.announce.list', (i) => `${t('annT')} ${i + 1}`, (i, b) => F.ml(b, t('annT'), { wide: true }), blankML)}</div>
        <div class="card"><h2>${esc(t('promises'))}</h2>${list('promises', (i) => L(get(`promises.${i}.t`)) || '—', (i, b) => F.select(b + '.i', t('icon'), [['soft', 'PCB Studio'], ['lang', '🌐'], ['price', '%'], ['alu', '▣']]) + F.ml(b + '.t', t('label'), { wide: true }), () => ({ i: 'soft', t: blankML() }))}</div>
        <div class="card"><h2>${esc(t('price'))}</h2><div class="fg">${F.text('settings.priceMachine', t('price'), { dir: 'ltr' })}${F.text('settings.currency', t('currency'), { dir: 'ltr' })}${F.ml('settings.priceNote', t('priceNote'))}</div></div>
        <div class="card"><h2>${esc(t('stats'))}</h2>${list('stats', (i) => `${i + 1}. ${get(`stats.${i}.v`)}`, (i, b) => F.text(b + '.v', t('value'), { dir: 'ltr' }) + F.text(b + '.u', t('unit'), { dir: 'ltr' }) + F.ml(b + '.l', t('label'), { wide: true }), () => ({ v: '', u: '', l: blankML() }))}</div>`;
    },
    slides() {
      return list('slides', (i) => `${i + 1}. ${L(get(`slides.${i}.t`)) || (i === 0 ? L(get('hero.title')) : '')}`, (i, b) => F.img(b + '.a', t('imgA')) + F.img(b + '.b', t('imgB')) + F.ml(b + '.t', t('heroT'), { wide: true }) + F.ml(b + '.s', t('heroS'), { wide: true, area: true }), () => ({ a: '', b: '', t: blankML(), s: blankML() }));
    },
    pagesV() {
      return ['shipping', 'dealers', 'terms', 'privacy'].map((k) => `<div class="card"><h2>${esc(L(get(`pages.${k}.t`)) || k)}</h2><div class="fg">${F.ml(`pages.${k}.t`, t('name'), { wide: true })}${F.ml(`pages.${k}.b`, t('desc'), { wide: true, area: true })}</div></div>`).join('')
        + `<div class="card"><h2>${esc(t('inside'))}</h2>${list('inside', (i) => L(get(`inside.${i}.t`)) || '—', (i, b) => F.img(b + '.img', t('image')) + F.ml(b + '.t', t('name')) + F.ml(b + '.d', t('desc'), { wide: true, area: true }), () => ({ img: '', t: blankML(), d: blankML() }))}</div>`
        + `<div class="card"><h2>${esc(t('uses'))}</h2>${list('uses', (i) => L(get(`uses.${i}.t`)) || '—', (i, b) => F.img(b + '.img', t('image')) + F.ml(b + '.t', t('name')) + F.ml(b + '.d', t('desc'), { wide: true, area: true }), () => ({ img: '', t: blankML(), d: blankML() }))}</div>`;
    },
    features() {
      const cols = ['cyan', 'coral', 'sun', 'ink'].map((c) => [c, t('colors')[c]]);
      return list('features', (i) => L(get(`features.${i}.t`)) || '—', (i, b) => F.select(b + '.c', t('color'), cols) + F.ml(b + '.t', t('name')) + F.ml(b + '.d', t('desc'), { wide: true, area: true }), () => ({ c: 'cyan', t: blankML(), d: blankML() }));
    },
    workflow() {
      return list('workflow', (i) => `${i + 1}. ${L(get(`workflow.${i}.t`))}`, (i, b) => F.ml(b + '.t', t('name')) + F.ml(b + '.d', t('desc'), { wide: true, area: true }) + F.img(b + '.img', t('image')), () => ({ img: '', t: blankML(), d: blankML() }));
    },
    software() {
      return `<div class="card"><h2>${esc(t('dl'))}</h2><p class="note">${esc(t('dlHelp'))}</p><div class="fg" style="margin-top:12px">${F.text('download.url', t('dlUrl'), { wide: true, dir: 'ltr', ph: 'https://…/PCB-Studio-Setup.exe' })}${F.text('download.version', t('version'), { dir: 'ltr' })}${F.text('download.size', t('size'), { dir: 'ltr' })}${F.text('download.os', t('os'), { dir: 'ltr' })}${F.ml('download.notes', t('notes'), { wide: true, area: true })}</div></div>
        <div class="card"><h2>PCB Studio</h2><div class="fg">${F.ml('software.title', t('softT'), { wide: true })}${F.ml('software.sub', t('softS'), { wide: true, area: true })}</div></div>
        <div class="card"><h2>${esc(t('points'))}</h2>${list('software.points', (i) => `${t('point')} ${i + 1}`, (i, b) => F.ml(b, t('point'), { wide: true }), blankML)}</div>
        <div class="card"><h2>${esc(t('shots'))}</h2>${list('software.shots', (i) => `${t('shot')} ${i + 1}`, (i, b) => F.img(b, t('image')), () => '')}</div>`;
    },
    layers() {
      return `<div class="card"><h2>${esc(t('layers'))}</h2>${list('layers', (i) => get(`layers.${i}.n`) + ' — ' + L(get(`layers.${i}.t`)), (i, b) => F.text(b + '.n', t('n'), { dir: 'ltr' }) + F.ml(b + '.t', t('name')) + F.ml(b + '.d', t('desc'), { wide: true, area: true }), () => ({ n: '', t: blankML(), d: blankML() }))}</div>
        <div class="card"><h2>${esc(t('times'))}</h2>${list('times', (i) => get(`times.${i}.s`), (i, b) => F.text(b + '.s', t('size2'), { dir: 'ltr' }) + F.num(b + '.a', t('tA')) + F.num(b + '.b', t('tB')) + F.num(b + '.h', t('holes')), () => ({ s: '', a: 0, b: 0, h: 0 }))}</div>`;
    },
    specs() {
      return list('specs', (i) => L(get(`specs.${i}.g`)) || t('group'), (i, b) => F.ml(b + '.g', t('group'), { wide: true }) + `<div class="wide" style="grid-column:1/-1"><b style="font-size:13px;color:var(--ink2)">${esc(t('rows'))}</b>${list(b + '.rows', (j) => L(get(`${b}.rows.${j}.0`)) || t('row'), (j, rb) => F.ml(rb + '.0', t('key')) + F.ml(rb + '.1', t('val')), () => [blankML(), blankML()])}</div>`, () => ({ g: blankML(), rows: [] }));
    },
    shop() {
      return `<div class="card"><h2>${esc(t('products'))}</h2>${list('products', (i) => L(get(`products.${i}.name`)) || '—', (i, b) => F.ml(b + '.name', t('name')) + F.select(b + '.cat', t('cat'), (W.categories || []).map((c) => [c.id, L(c.n)])) + F.ml(b + '.tag', t('tag')) + F.text(b + '.price', t('pprice'), { dir: 'ltr' }) + F.text(b + '.id', t('id'), { dir: 'ltr' }) + F.img(b + '.img', t('image')), () => ({ id: 'p' + Date.now().toString(36), cat: 'accessories', img: '', name: blankML(), tag: blankML(), price: '' }))}</div>
        <div class="card"><h2>${esc(t('cats'))}</h2>${list('categories', (i) => L(get(`categories.${i}.n`)) || '—', (i, b) => F.text(b + '.id', t('id'), { dir: 'ltr' }) + F.ml(b + '.n', t('name')), () => ({ id: 'c' + Date.now().toString(36), n: blankML() }))}</div>
        <div class="card"><h2>${esc(t('box'))}</h2>${list('box', (i) => `${t('item')} ${i + 1}`, (i, b) => F.ml(b, t('item'), { wide: true }), blankML)}</div>`;
    },
    gallery() {
      return list('gallery', (i) => L(get(`gallery.${i}.t`)) || '—', (i, b) => F.img(b + '.img', t('image')) + F.ml(b + '.t', t('caption'), { wide: true }), () => ({ img: '', t: blankML() }));
    },
    faq() {
      return list('faq', (i) => L(get(`faq.${i}.q`)) || '—', (i, b) => F.ml(b + '.q', t('q'), { wide: true }) + F.ml(b + '.a', t('a'), { wide: true, area: true }), () => ({ q: blankML(), a: blankML() }));
    },
    messages() {
      if (AXStore.mode === 'static') return `<p class="note">${esc(t('msgsNo'))}</p>`;
      const f = view === 'messages' && V._filter || 'all';
      const tabs = ['all', 'new', 'read', 'done'].map((k) => `<button data-filter="${k}" aria-pressed="${f === k}">${esc(k === 'all' ? t('all') : t('s' + k[0].toUpperCase() + k.slice(1)))}</button>`).join('');
      const list = msgs.filter((m) => f === 'all' || m.status === f);
      return `<div class="elang" style="justify-self:start">${tabs}</div>${list.length ? list.map(msgCard).join('') : `<p class="card">${esc(t('noMsgs'))}</p>`}`;
    },
    settings() {
      return `<div class="card"><h2>${esc(t('contact'))}</h2><div class="fg">${F.text('settings.email', t('email'), { dir: 'ltr' })}${F.text('settings.phone', t('phone'), { dir: 'ltr' })}${F.text('settings.whatsapp', t('whatsapp'), { dir: 'ltr', ph: '+213…' })}${F.ml('settings.address', t('address'))}</div></div>
        <div class="card"><h2>${esc(t('social'))}</h2><div class="fg">${['youtube', 'facebook', 'instagram', 'linkedin'].map((k) => F.text('settings.social.' + k, k[0].toUpperCase() + k.slice(1), { dir: 'ltr', ph: 'https://' })).join('')}</div></div>
        <div class="card"><h2>${esc(t('pw'))}</h2>${AXStore.mode === 'php' ? `<form id="pwForm" class="fg"><label>${esc(t('oldPw'))}<input type="password" id="pwOld" autocomplete="current-password"></label><label>${esc(t('newPw'))}<input type="password" id="pwNew" minlength="8" autocomplete="new-password"></label><div><button class="btn b-ink" style="min-height:40px">${esc(t('pw'))}</button></div></form>` : `<p class="note">${esc(t('pwOnly'))}</p>`}</div>
        <div class="card"><h2>${esc(t('backup'))}</h2><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn b-cyan" id="exp" style="min-height:40px;font-size:14px">${esc(t('export'))}</button><label class="btn b-ghost" style="min-height:40px;font-size:14px">${esc(t('import'))}<input type="file" id="imp" accept=".json,application/json" hidden></label><button class="btn b-ghost" id="rst" style="min-height:40px;font-size:14px;color:var(--coral)">${esc(t('reset'))}</button></div><textarea id="expTa" class="hidden" dir="ltr" readonly style="margin-top:12px;min-height:200px;font:12px/1.4 monospace"></textarea><p style="font-size:13px;color:var(--ink2);margin:8px 0 0">${esc(t('expHelp'))}</p></div>`;
    }
  };
  const NAV = ['overview', 'messages', 'general', 'slides', 'features', 'workflow', 'software', 'layers', 'shop', 'gallery', 'pagesV', 'faq', 'settings'];
  const NAVI = { slides: '▶', pagesV: '☰', overview: '◎', messages: '✉', general: '★', features: '◆', workflow: '➜', software: '⬇', layers: '≡', specs: '⚙', shop: '🛒', gallery: '▣', faq: '?', settings: '⚑' };

  function msgCard(m) {
    const date = m.at ? new Date(m.at).toLocaleString() : '';
    const st = m.status || 'new';
    const subj = encodeURIComponent('AXION X1');
    const mail = /@/.test(m.contact || '') ? `<a class="btn b-cyan" href="mailto:${esc(m.contact)}?subject=${subj}">${esc(t('reply'))}</a>` : '';
    return `<div class="card msg ${esc(st)}"><div class="hd"><b>${esc(m.name)}</b><span class="pill ${esc(st)}">${esc(t('s' + st[0].toUpperCase() + st.slice(1)))}</span></div>
      <div class="meta"><span dir="ltr">${esc(m.contact)}</span>${m.org ? `<span>${esc(m.org)}</span>` : ''}<span>${esc(m.type)}</span><span>${esc(date)}</span>${m.lang ? `<span>${esc(m.lang.toUpperCase())}</span>` : ''}</div>
      ${m.message ? `<p style="margin:6px 0 0;white-space:pre-wrap">${esc(m.message)}</p>` : ''}
      ${m.items && m.items.length ? `<p class="note" style="margin:6px 0 0">${esc(m.items.join(' · '))}</p>` : ''}
      <div class="acts">${mail}${st !== 'read' ? `<button class="btn b-ghost" data-ms="${esc(m.id)}|read">${esc(t('markRead'))}</button>` : ''}${st !== 'done' ? `<button class="btn b-ghost" data-ms="${esc(m.id)}|done">${esc(t('markDone'))}</button>` : ''}<button class="btn b-ghost" style="color:var(--coral)" data-md="${esc(m.id)}">${esc(t('delMsg'))}</button></div></div>`;
  }

  /* ---------- shell ---------- */
  function shell() {
    const n = msgs.filter((m) => m.status === 'new').length;
    document.documentElement.dir = ui === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = ui;
    root().innerHTML = `<div class="ad"><aside><a class="logo" href="#machine">AXION&nbsp;X1</a>
      ${NAV.map((k) => `<button data-go="${k}" aria-current="${view === k}"><span aria-hidden="true">${NAVI[k]}</span>${esc(t(k))}${k === 'messages' && n ? `<span class="dot">${n}</span>` : ''}</button>`).join('')}
      <span class="sp"></span><button data-ui="${ui === 'ar' ? 'en' : 'ar'}">🌐 ${ui === 'ar' ? 'English' : 'العربية'}</button>${AXStore.mode === 'php' || AXStore.mode === 'supabase' ? `<button data-logout="1">⎋ ${esc(t('logout'))}</button>` : ''}</aside>
      <main><div class="adbar"><h1>${esc(t(view))}</h1><span id="adDirty" class="dirty ${dirty ? '' : 'hidden'}">${esc(t('unsaved'))}</span>
      <span style="font-size:13px;color:var(--ink2)">${esc(t('editIn'))}</span><div class="elang" id="elang">${['ar', 'en', 'fr'].map((l) => `<button data-el="${l}" aria-pressed="${elang === l}">${l.toUpperCase()}</button>`).join('')}</div>
      <button class="btn b-ghost" id="adPrev">${esc(t('preview'))}</button><button class="btn b-ink" id="adSave">${esc(t('save'))}</button></div>
      <div class="pad" id="adBody">${V[view]()}</div></main></div>`;
  }
  function body() { const b = $('#adBody'); if (b) b.innerHTML = V[view](); const h = $('.ad .adbar h1'); if (h) h.textContent = t(view); }
  function ask(msg) {
    return new Promise((res) => {
      const d = document.createElement('div'); d.className = 'lb'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
      d.innerHTML = `<div class="card" style="max-width:420px;display:grid;gap:16px"><p style="margin:0;font-size:16px">${esc(msg)}</p><div style="display:flex;gap:10px;justify-content:flex-end"><button class="btn b-ghost" data-a="0" style="min-height:42px">${esc(t('cancel'))}</button><button class="btn b-coral" data-a="1" style="min-height:42px">${esc(t('ok'))}</button></div></div>`;
      d.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (b || e.target === d) { d.remove(); res(!!(b && b.dataset.a === '1')); } });
      document.body.appendChild(d); d.querySelector('[data-a="1"]').focus();
    });
  }
  function toast(s) { const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = s; document.body.appendChild(d); setTimeout(() => d.remove(), 2800); }

  function wire() {
    const r = root();
    r.addEventListener('input', (e) => {
      const el = e.target;
      if (el.dataset.ml) { mlSet(el.dataset.ml, el.value); mark(); return; }
      if (el.dataset.p) {
        const v = el.dataset.bool ? el.checked : el.dataset.num ? (el.value === '' ? 0 : +el.value) : el.value;
        set(el.dataset.p, v); mark();
        const th = r.querySelector(`img[data-thumb="${el.dataset.p}"]`); if (th) { th.src = el.value; th.style.visibility = el.value ? 'visible' : 'hidden'; }
      }
    });
    r.addEventListener('change', async (e) => {
      const el = e.target;
      if (el.dataset.bool) { set(el.dataset.p, el.checked); mark(); }
      if (el.dataset.file && el.files[0]) {
        const p = el.dataset.file, btn = r.querySelector(`[data-up="${p}"]`); btn.textContent = t('uploading'); btn.disabled = true;
        try { const url = await AXStore.upload(el.files[0]); set(p, url); mark(); body(); }
        catch (er) { toast(er.message); btn.textContent = t('upload'); btn.disabled = false; }
      }
      if (el.id === 'imp' && el.files[0]) {
        try { const j = JSON.parse(await el.files[0].text()); if (!j || typeof j !== 'object' || !j.settings) throw 0; W = AXSite.merge(AXSite.defaults, j); mark(); body(); toast(t('imported')); }
        catch (er) { toast(t('badJson')); }
      }
    });
    r.addEventListener('submit', async (e) => {
      if (e.target.id !== 'pwForm') return; e.preventDefault();
      try { await AXStore.changePassword($('#pwOld').value, $('#pwNew').value); toast(t('pwOk')); e.target.reset(); } catch (er) { toast(er.message); }
    });
    r.addEventListener('click', async (e) => {
      const b = e.target.closest('button,[data-go]'); if (!b) return;
      const d = b.dataset;
      if (d.go) { view = d.go; shell(); window.scrollTo(0, 0); if (view === 'messages' || view === 'overview') refreshMsgs(); return; }
      if (d.el) { elang = d.el; r.querySelectorAll('[data-el]').forEach((x) => x.setAttribute('aria-pressed', x.dataset.el === elang)); body(); return; }
      if (d.ui) { ui = d.ui; try { localStorage.setItem('ax_admin_ui', ui); } catch (er) {} shell(); return; }
      if (d.logout) { AXStore.logout(); allowed = false; loginView(); return; }
      if (d.filter) { V._filter = d.filter; body(); return; }
      if (d.up) { r.querySelector(`[data-file="${d.up}"]`).click(); return; }
      if (d.add) { const arr = get(d.add) || []; arr.push(JSON.parse(d.blank)); set(d.add, arr); mark(); body(); return; }
      if (d.rm) { const [p, i] = d.rm.split('|'); const arr = get(p); arr.splice(+i, 1); mark(); body(); return; }
      if (d.mv) { const [p, i, dir] = d.mv.split('|'); const arr = get(p), a = +i, c = a + +dir; if (c < 0 || c >= arr.length) return; [arr[a], arr[c]] = [arr[c], arr[a]]; mark(); body(); return; }
      if (d.ms) { const [id, st] = d.ms.split('|'); try { await AXStore.updateMessage(id, { status: st }); const m = msgs.find((x) => x.id === id); if (m) m.status = st; shell(); } catch (er) { toast(er.message); } return; }
      if (d.md) { if (!(await ask(t('confirmDel')))) return; try { await AXStore.deleteMessage(d.md); msgs = msgs.filter((x) => x.id !== d.md); shell(); } catch (er) { toast(er.message); } return; }
      if (b.id === 'adPrev') { AXSite.apply(W); location.hash = 'machine'; return; }
      if (b.id === 'adSave') {
        b.disabled = true;
        try { await AXStore.saveContent(W); AXSite.apply(W); dirty = false; lastSaved = Date.now(); $('#adDirty').classList.add('hidden'); toast(t('saved')); }
        catch (er) { toast(er.message || String(er)); }
        b.disabled = false; return;
      }
      if (b.id === 'exp') {
        const json = JSON.stringify(W, null, 2);
        const ta = $('#expTa'); ta.value = json; ta.classList.remove('hidden'); ta.select();
        try { await navigator.clipboard.writeText(json); toast(t('copied')); } catch (er) { toast(t('copyHint')); }
        return;
      }
      if (b.id === 'rst') { if (await ask(t('confirmReset'))) { W = JSON.parse(JSON.stringify(AXSite.defaults)); mark(); body(); } }
    });
  }

  async function refreshMsgs() {
    if (AXStore.mode === 'static' || !allowed) return;
    try { msgs = (await AXStore.listMessages()).sort((a, b) => (b.at || 0) - (a.at || 0)); if (view === 'messages' || view === 'overview') shell(); } catch (e) { /* no rights */ }
  }

  function loginView(msg) {
    document.documentElement.dir = ui === 'ar' ? 'rtl' : 'ltr';
    root().innerHTML = `<div class="login"><form id="lg"><a class="logo" href="#machine">AXION&nbsp;X1</a><h2 style="font-size:24px;margin:0">${esc(t('title'))}</h2>
      ${msg ? `<p class="note err">${esc(msg)}</p>` : ''}
      ${AXStore.mode === 'supabase' ? `<label style="display:grid;gap:6px;font-weight:600;font-size:14px">Email<input type="email" id="lgMail" autocomplete="email" dir="ltr" required></label>` : ''}
      ${AXStore.mode === 'php' || AXStore.mode === 'supabase' ? `<label style="display:grid;gap:6px;font-weight:600;font-size:14px">${esc(t('password'))}<input type="password" id="lgPw" autocomplete="current-password" required></label><button class="btn b-ink">${esc(t('login'))}</button>` : ''}
      <a href="#machine" style="font-size:14px">${esc(t('back'))}</a></form></div>`;
    const f = $('#lg');
    f.onsubmit = async (e) => {
      e.preventDefault();
      try { await AXStore.login($('#lgPw').value, $('#lgMail') ? $('#lgMail').value.trim() : ''); allowed = true; enter(); } catch (er) { loginView(t('wrong')); }
    };
  }

  function enter() {
    W = JSON.parse(JSON.stringify(AXSite.content));
    shell(); refreshMsgs();
  }

  async function open() {
    if (!isReady) { root().innerHTML = `<div class="login"><p>${esc(t('loading'))}</p></div>`; return; }
    if (allowed == null) allowed = AXStore.mode === 'static' ? true : await AXStore.canAdmin();
    if (!allowed) return loginView(AXStore.mode === 'db' ? t('noRights') : AXStore.mode === 'static' ? '' : '');
    if (!W) enter(); else shell();
  }

  let wired = false;
  window.addEventListener('hashchange', () => { if (location.hash !== '#admin-panel') { document.documentElement.dir = AXSite.lang === 'ar' ? 'rtl' : 'ltr'; document.documentElement.lang = AXSite.lang; } });
  window.addEventListener('beforeunload', (e) => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });

  return {
    open() { if (!wired) { wire(); wired = true; } open(); },
    ready() { isReady = true; if (location.hash === '#admin-panel') this.open(); }
  };
})();
