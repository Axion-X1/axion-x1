/* AXION X1 — announcement bar, hero slider, shop + cart, search, accounts, info pages, newsletter */
window.AXShop = (() => {
  const $ = (s, r = document) => r.querySelector(s);
  const S = {
    en: { region: 'Algeria | DZD', add: 'Add to cart', inCart: 'In cart ✓', onReq: 'Price on request', all: 'All', cart: 'Your cart', empty: 'Your cart is empty.', qty: 'Quantity', remove: 'Remove', total: 'Total', totalReq: 'Prices confirmed with your order',
      checkout: 'Send my order', name: 'Full name', contact: 'Phone or email', city: 'Wilaya / city and address', note: 'Note (optional)', sending: 'Sending…', orderOk: 'Thank you! Your order was sent. We will call or email you to confirm price and delivery.', need: 'Please enter your name and a phone or email.',
      search: 'Search the site', searchPh: 'Search products, questions, features…', noRes: 'No results.', close: 'Close',
      signIn: 'Sign in', signUp: 'Create account', email: 'Email', password: 'Password', pw2: 'Password (8+ characters)', phone: 'Phone (optional)', forgot: 'Forgot password?', resetSent: 'We sent you a link to reset your password.', signedUpMail: 'Account created. Check your email and click the confirmation link, then sign in.',
      hello: 'Hello', myOrders: 'My orders and requests', noOrders: 'No orders yet.', signOut: 'Sign out', newPw: 'New password', savePw: 'Save password', pwSaved: 'Password saved.',
      accOff: 'Customer accounts open soon. Meanwhile you can order without an account: add items to the cart, or write to us.', orderWithout: 'Go to the shop', st: { new: 'Received', read: 'In progress', done: 'Done' },
      newsOk: 'Thank you, you are subscribed.', newsBad: 'Please enter a valid email.', slide: 'Slide', prev: 'Previous', next: 'Next', pages: { contact: 'Contact', shipping: 'Shipping and payment', dealers: 'Dealers', terms: 'Terms and conditions', privacy: 'Privacy policy' },
      sections: { view360: '360° view', workflow: 'How it works', software: 'PCB Studio software', layers: 'Multi-layer boards', speed: 'Production times', gallery: 'Gallery', faq: 'Questions', contact: 'Contact' } },
    ar: { region: 'الجزائر | دج', add: 'أضف إلى السلة', inCart: 'في السلة ✓', onReq: 'السعر عند الطلب', all: 'الكل', cart: 'سلتك', empty: 'سلتك فارغة.', qty: 'الكمية', remove: 'حذف', total: 'المجموع', totalReq: 'تُؤكَّد الأسعار مع طلبك',
      checkout: 'أرسل طلبي', name: 'الاسم الكامل', contact: 'الهاتف أو البريد', city: 'الولاية / المدينة والعنوان', note: 'ملاحظة (اختياري)', sending: 'جارٍ الإرسال…', orderOk: 'شكرًا! تم إرسال طلبك. سنتصل بك أو نراسلك لتأكيد السعر والتوصيل.', need: 'يرجى كتابة الاسم ورقم الهاتف أو البريد.',
      search: 'ابحث في الموقع', searchPh: 'ابحث عن منتج، سؤال، ميزة…', noRes: 'لا توجد نتائج.', close: 'إغلاق',
      signIn: 'تسجيل الدخول', signUp: 'إنشاء حساب', email: 'البريد الإلكتروني', password: 'كلمة المرور', pw2: 'كلمة المرور (8 أحرف على الأقل)', phone: 'الهاتف (اختياري)', forgot: 'نسيت كلمة المرور؟', resetSent: 'أرسلنا لك رابطًا لإعادة تعيين كلمة المرور.', signedUpMail: 'تم إنشاء الحساب. افتح بريدك واضغط رابط التأكيد، ثم سجّل الدخول.',
      hello: 'مرحبًا', myOrders: 'طلباتي ورسائلي', noOrders: 'لا توجد طلبات بعد.', signOut: 'تسجيل الخروج', newPw: 'كلمة مرور جديدة', savePw: 'حفظ كلمة المرور', pwSaved: 'تم حفظ كلمة المرور.',
      accOff: 'حسابات الزبائن ستُفتح قريبًا. يمكنك الطلب الآن بدون حساب: أضف المنتجات إلى السلة أو راسلنا.', orderWithout: 'اذهب إلى المتجر', st: { new: 'تم الاستلام', read: 'قيد المعالجة', done: 'تم' },
      newsOk: 'شكرًا، تم اشتراكك.', newsBad: 'يرجى كتابة بريد صحيح.', slide: 'الشريحة', prev: 'السابق', next: 'التالي', pages: { contact: 'اتصل بنا', shipping: 'الشحن والدفع', dealers: 'الموزّعون', terms: 'الشروط والأحكام', privacy: 'سياسة الخصوصية' },
      sections: { view360: 'عرض 360°', workflow: 'طريقة العمل', software: 'برنامج PCB Studio', layers: 'اللوحات متعددة الطبقات', speed: 'أوقات الإنتاج', gallery: 'معرض الصور', faq: 'الأسئلة', contact: 'اتصل بنا' } },
    fr: { region: 'Algérie | DZD', add: 'Ajouter au panier', inCart: 'Dans le panier ✓', onReq: 'Prix sur demande', all: 'Tout', cart: 'Votre panier', empty: 'Votre panier est vide.', qty: 'Quantité', remove: 'Retirer', total: 'Total', totalReq: 'Prix confirmés avec la commande',
      checkout: 'Envoyer ma commande', name: 'Nom complet', contact: 'Téléphone ou e-mail', city: 'Wilaya / ville et adresse', note: 'Note (facultatif)', sending: 'Envoi…', orderOk: 'Merci ! Votre commande est envoyée. Nous vous appelons ou écrivons pour confirmer prix et livraison.', need: 'Indiquez votre nom et un téléphone ou e-mail.',
      search: 'Rechercher', searchPh: 'Produits, questions, fonctions…', noRes: 'Aucun résultat.', close: 'Fermer',
      signIn: 'Se connecter', signUp: 'Créer un compte', email: 'E-mail', password: 'Mot de passe', pw2: 'Mot de passe (8 caractères ou plus)', phone: 'Téléphone (facultatif)', forgot: 'Mot de passe oublié ?', resetSent: 'Un lien de réinitialisation vous a été envoyé.', signedUpMail: 'Compte créé. Ouvrez l’e-mail de confirmation, puis connectez-vous.',
      hello: 'Bonjour', myOrders: 'Mes commandes et demandes', noOrders: 'Aucune commande.', signOut: 'Se déconnecter', newPw: 'Nouveau mot de passe', savePw: 'Enregistrer', pwSaved: 'Mot de passe enregistré.',
      accOff: 'Les comptes clients ouvrent bientôt. Vous pouvez déjà commander sans compte : panier ou formulaire de contact.', orderWithout: 'Aller à la boutique', st: { new: 'Reçue', read: 'En cours', done: 'Terminée' },
      newsOk: 'Merci, vous êtes inscrit.', newsBad: 'Saisissez un e-mail valide.', slide: 'Diapositive', prev: 'Précédent', next: 'Suivant', pages: { contact: 'Contact', shipping: 'Livraison et paiement', dealers: 'Revendeurs', terms: 'Conditions générales', privacy: 'Confidentialité' },
      sections: { view360: 'Vue 360°', workflow: 'Fonctionnement', software: 'Logiciel PCB Studio', layers: 'Cartes multicouches', speed: 'Temps de production', gallery: 'Galerie', faq: 'Questions', contact: 'Contact' } }
  };
  const SV = (b) => `<svg viewBox="0 0 64 64" fill="none" stroke="#0d1117" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${b}</svg>`;
  const ICON = {
    tools: SV('<path d="M26 4h12v22H26z"/><path d="M26 26h12l-6 30z" fill="#0bb4c8"/>'),
    drills: SV('<path d="M14 6h8v20h-8zM28 6h8v24h-8zM42 6h8v28h-8z"/><path d="M14 26l4 28 4-28M28 30l4 26 4-26M42 34l4 24 4-24" fill="#ffc635"/>'),
    endmill: SV('<path d="M25 4h14v24H25z"/><path d="M25 28h14v28H25z" fill="#ff5a36"/><path d="M25 36l14-6M25 46l14-6M25 56l14-6"/>'),
    material: SV('<path d="M6 20l26-12 26 12-26 12z" fill="#e08a3c"/><path d="M6 20v8l26 12 26-12v-8"/>'),
    pins: SV('<circle cx="20" cy="40" r="8" fill="#0bb4c8"/><circle cx="44" cy="40" r="8" fill="#0bb4c8"/><path d="M20 8v24M44 8v24"/>'),
    plate: SV('<rect x="10" y="30" width="44" height="14" rx="3" fill="#e08a3c"/><path d="M32 30V12c0-4 8-4 8 0v6"/>'),
    spindle: SV('<rect x="18" y="4" width="28" height="32" rx="4" fill="#0d1117"/><path d="M24 36h16l-3 10H27z" fill="#ffc635"/><path d="M32 46v14"/>'),
    spoil: SV('<path d="M6 30l26-12 26 12-26 12z" fill="#cfd8dc"/><path d="M6 30v6l26 12 26-12v-6"/>'),
    collet: SV('<path d="M20 8h24l-5 40H25z" fill="#ffc635"/><path d="M28 12v32M36 12v32"/><path d="M25 48h14v8H25z"/>'),
    nut: SV('<path d="M32 8l20 12v24L32 56 12 44V20z" fill="#e0a64a"/><circle cx="32" cy="32" r="9" fill="#fff"/>'),
    block: SV('<rect x="8" y="38" width="48" height="8" rx="2" fill="#9aa5b1"/><rect x="16" y="20" width="32" height="18" rx="3" fill="#0bb4c8"/><circle cx="24" cy="29" r="2.5" fill="#fff"/><circle cx="40" cy="29" r="2.5" fill="#fff"/>'),
    fuse: SV('<rect x="10" y="24" width="44" height="16" rx="8" fill="#e3f7fa"/><path d="M4 32h6M54 32h6"/><path d="M18 32c4-6 8 6 12 0s8 6 12 0" stroke="#ff5a36"/>'),
    studio: SV('<rect x="8" y="12" width="48" height="32" rx="4" fill="#0d1117"/><path d="M24 54h16M32 44v10"/>'),
    parts: SV('<circle cx="32" cy="32" r="14" fill="#ffc635"/><circle cx="32" cy="32" r="5" fill="#fff"/><path d="M32 6v8M32 50v8M6 32h8M50 32h8M13 13l6 6M45 45l6 6M13 51l6-6M45 19l6-6"/>')
  };
  const iconFor = (p) => ICON[p.id] || ICON[p.cat] || (p.id === 'fr4d' ? ICON.material : ICON.parts);

  let D = null, lang = 'en', T = (k) => k, L = (o) => o, esc = (s) => s, cat = 'all';
  const t = (k) => (S[lang] && S[lang][k]) ?? S.en[k];
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('ax_cart') || '[]'); if (!Array.isArray(cart)) cart = []; } catch (e) { cart = []; }
  const saveCart = () => { try { localStorage.setItem('ax_cart', JSON.stringify(cart)); } catch (e) {} };
  const prod = (id) => (D.products || []).find((p) => p.id === id);
  const money = (n) => Number(n).toLocaleString(lang === 'ar' ? 'ar-DZ' : lang === 'fr' ? 'fr-DZ' : 'en-US') + ' ' + (D.settings.currency || '');

  /* ---------- announcement bar ---------- */
  let annI = 0, annTimer = null;
  function annList() { const a = D.settings.announce || {}; if (!a.on) return []; const l = (a.list || []).map(L).filter(Boolean); if (!l.length && L(a.text)) l.push(L(a.text)); return l; }
  function annShow(dir) {
    const l = annList(), el = $('#annText'); $('#ann').classList.toggle('hidden', !l.length); if (!l.length) return;
    annI = ((annI + (dir || 0)) % l.length + l.length) % l.length;
    el.classList.remove('in'); void el.offsetWidth; el.textContent = l[annI]; el.classList.add('in');
    $('#annPrev').classList.toggle('hidden', l.length < 2); $('#annNext').classList.toggle('hidden', l.length < 2);
  }
  function annAuto() { clearInterval(annTimer); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) annTimer = setInterval(() => annShow(1), 5000); }

  /* ---------- hero slider ---------- */
  let si = 0, sTimer = null, sPaused = false;
  function slides() {
    return (D.slides || []).map((x, i) => ({ a: x.a, b: x.b, t: L(x.t) || (i === 0 ? L(D.hero.title) : ''), s: L(x.s) || (i === 0 ? L(D.hero.sub) : '') }));
  }
  function renderSlider() {
    const sl = D.slides || [];
    $('#slides').innerHTML = sl.map((x, i) => `<div class="slide${i === si ? ' on' : ''}"><img src="${esc(x.a)}" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}></div>`).join('');
    $('#sDots').innerHTML = sl.map((_, i) => `<button role="tab" aria-selected="${i === si}" aria-label="${esc(t('slide'))} ${i + 1}" data-i="${i}"></button>`).join('');
  }
  function go(i) {
    const n = (D.slides || []).length; if (!n) return;
    si = ((i % n) + n) % n;
    document.querySelectorAll('#slides .slide').forEach((el, k) => el.classList.toggle('on', k === si));
    document.querySelectorAll('#sDots button').forEach((b, k) => b.setAttribute('aria-selected', k === si));
  }
  function sAuto() { clearInterval(sTimer); if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; sTimer = setInterval(() => { if (!sPaused && !document.hidden) go(si + 1); }, 6000); }

  /* ---------- shop ---------- */
  function renderShop() {
    const cats = D.categories || [];
    $('#cats').innerHTML = [`<button role="tab" data-c="all" aria-selected="${cat === 'all'}">${esc(t('all'))}</button>`].concat(cats.map((c) => `<button role="tab" data-c="${esc(c.id)}" aria-selected="${cat === c.id}">${esc(L(c.n))}</button>`)).join('');
    const list = (D.products || []).filter((p) => cat === 'all' || p.cat === cat);
    $('#prods').innerHTML = list.map((p) => {
      const inC = cart.find((x) => x.id === p.id);
      return `<article class="prod" id="p-${esc(p.id)}"><div class="pic">${p.img ? `<img src="${esc(p.img)}" alt="" loading="lazy">` : iconFor(p)}</div>
        <span class="chip" style="align-self:flex-start">${esc(L(p.tag))}</span><h3><bdi>${esc(L(p.name))}</bdi></h3>
        <div class="pr">${p.price ? `<bdi>${esc(money(p.price))}</bdi>` : `<span style="font-weight:500;color:var(--ink2)">${esc(t('onReq'))}</span>`}</div>
        <button data-add="${esc(p.id)}" aria-pressed="${!!inC}">${esc(inC ? t('inCart') : t('add'))}</button></article>`;
    }).join('');
  }
  function count() { return cart.reduce((a, x) => a + x.q, 0); }
  function badge() { const n = count(), b = $('#cartCount'); b.textContent = n; b.classList.toggle('hidden', !n); }
  function add(id) { const x = cart.find((c) => c.id === id); if (x) x.q++; else cart.push({ id, q: 1 }); saveCart(); badge(); renderShop(); AXSite.showItems(); }
  function cartNames() { return cart.filter((x) => prod(x.id)).map((x) => `${L(prod(x.id).name)} × ${x.q}`); }

  /* ---------- overlays ---------- */
  let lastFocus = null;
  function openOv(el) { lastFocus = document.activeElement; $('#ov').classList.remove('hidden'); el.classList.remove('hidden'); document.body.style.overflow = 'hidden'; const f = el.querySelector('input,button,[tabindex]'); if (f) f.focus(); }
  function closeOv() { ['#ov', '#drawer', '#modal'].forEach((s) => $(s).classList.add('hidden')); document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
  const xBtn = () => `<button class="x" data-close aria-label="${esc(t('close'))}">✕</button>`;

  function openCart() {
    const dr = $('#drawer'), items = cart.filter((x) => prod(x.id));
    const priced = items.every((x) => prod(x.id).price);
    const total = items.reduce((a, x) => a + (+prod(x.id).price || 0) * x.q, 0);
    dr.innerHTML = `<div class="dhead"><h2 id="drT">${esc(t('cart'))}</h2>${xBtn()}</div>
      ${items.length ? `<ul class="clist">${items.map((x) => { const p = prod(x.id); return `<li><div class="cpic">${p.img ? `<img src="${esc(p.img)}" alt="">` : iconFor(p)}</div><div class="cinfo"><b><bdi>${esc(L(p.name))}</bdi></b><span>${p.price ? esc(money(p.price)) : esc(t('onReq'))}</span>
        <div class="qty"><button data-q="${esc(x.id)}|-1" aria-label="-">−</button><span aria-label="${esc(t('qty'))}">${x.q}</span><button data-q="${esc(x.id)}|1" aria-label="+">+</button><button class="rm" data-rm="${esc(x.id)}">${esc(t('remove'))}</button></div></div></li>`; }).join('')}</ul>
        <p class="ctot">${priced ? `${esc(t('total'))}: <b>${esc(money(total))}</b>` : esc(t('totalReq'))}</p>
        <form id="coForm" class="coform" novalidate>
          <input id="coName" autocomplete="name" placeholder="${esc(t('name'))}" aria-label="${esc(t('name'))}">
          <input id="coContact" autocomplete="tel" placeholder="${esc(t('contact'))}" aria-label="${esc(t('contact'))}">
          <input id="coCity" autocomplete="street-address" placeholder="${esc(t('city'))}" aria-label="${esc(t('city'))}">
          <textarea id="coNote" placeholder="${esc(t('note'))}" aria-label="${esc(t('note'))}"></textarea>
          <p id="coMsg" class="note hidden" role="status"></p>
          <button class="btn b-coral">${esc(t('checkout'))}</button>
        </form>` : `<p class="cempty">${esc(t('empty'))}</p><a class="btn b-cyan" href="#shop" data-close>${esc(t('orderWithout'))}</a>`}`;
    openOv(dr);
    if (me) { const n = $('#coName'), c = $('#coContact'); if (n && !n.value) n.value = (me.user_metadata && me.user_metadata.full_name) || ''; if (c && !c.value) c.value = (me.user_metadata && me.user_metadata.phone) || me.email || ''; }
  }

  function openSearch() {
    const m = $('#modal');
    m.innerHTML = `<div class="mbox"><div class="dhead"><h2>${esc(t('search'))}</h2>${xBtn()}</div><input id="q" type="search" placeholder="${esc(t('searchPh'))}" aria-label="${esc(t('search'))}"><ul id="qres" class="qres"></ul></div>`;
    openOv(m);
    const run = () => {
      const q = $('#q').value.trim().toLowerCase(), out = [];
      if (q.length < 2) { $('#qres').innerHTML = ''; return; }
      const hit = (s) => String(s || '').toLowerCase().includes(q);
      (D.products || []).forEach((p) => { if (hit(L(p.name)) || hit(L(p.tag))) out.push([L(p.name), p.price ? money(p.price) : t('onReq'), '#p-' + p.id, p.cat]); });
      (D.features || []).forEach((f) => { if (hit(L(f.t)) || hit(L(f.d))) out.push([L(f.t), L(f.d), '#features']); });
      (D.faq || []).forEach((f) => { if (hit(L(f.q)) || hit(L(f.a))) out.push([L(f.q), L(f.a), '#faq']); });
      (D.software.points || []).forEach((x) => { if (hit(L(x))) out.push([L(x), 'PCB Studio', '#software']); });
      Object.entries(t('sections')).forEach(([id, n]) => { if (hit(n)) out.push([n, '', '#' + id]); });
      $('#qres').innerHTML = out.length ? out.slice(0, 12).map(([a, b, h, c]) => `<li><a href="${esc(h)}" data-close ${c ? `data-cat="${esc(c)}"` : ''}><b>${esc(a)}</b>${b ? `<span>${esc(String(b).slice(0, 110))}</span>` : ''}</a></li>`).join('') : `<li class="none">${esc(t('noRes'))}</li>`;
    };
    $('#q').addEventListener('input', run);
  }

  /* ---------- accounts ---------- */
  let me = null, accTab = 'in';
  async function openAccount(msg) {
    const m = $('#modal');
    if (!AXStore.accounts) {
      m.innerHTML = `<div class="mbox"><div class="dhead"><h2>${esc(t('signIn'))}</h2>${xBtn()}</div><p>${esc(t('accOff'))}</p><a class="btn b-cyan" href="#shop" data-close>${esc(t('orderWithout'))}</a></div>`;
      return openOv(m);
    }
    if (me) {
      const name = (me.user_metadata && me.user_metadata.full_name) || me.email;
      m.innerHTML = `<div class="mbox"><div class="dhead"><h2>${esc(t('hello'))} ${esc(name)}</h2>${xBtn()}</div><p class="muted" dir="ltr">${esc(me.email)}</p>
        <h3>${esc(t('myOrders'))}</h3><ul class="olist" id="olist"><li class="muted">…</li></ul>
        <form id="pwF" class="aform"><input type="password" id="npw" minlength="8" autocomplete="new-password" placeholder="${esc(t('newPw'))}" aria-label="${esc(t('newPw'))}"><button class="btn b-ghost">${esc(t('savePw'))}</button></form>
        <p id="aMsg" class="note ${msg ? '' : 'hidden'}" role="status">${esc(msg || '')}</p>
        <button class="btn b-ink" id="signOut">${esc(t('signOut'))}</button></div>`;
      openOv(m);
      try {
        const rows = await AXStore.myRequests();
        $('#olist').innerHTML = rows.length ? rows.map((r) => `<li><b>${esc(new Date(r.created_at).toLocaleDateString())}</b> · ${esc(r.type || '')} <span class="pill ${esc(r.status)}">${esc((t('st')[r.status]) || r.status)}</span><br><small>${esc((r.items || []).join(' · ') || (r.message || '').slice(0, 80))}</small></li>`).join('') : `<li class="muted">${esc(t('noOrders'))}</li>`;
      } catch (e) { $('#olist').innerHTML = `<li class="muted">${esc(e.message)}</li>`; }
      return;
    }
    m.innerHTML = `<div class="mbox"><div class="dhead"><h2>${esc(accTab === 'in' ? t('signIn') : t('signUp'))}</h2>${xBtn()}</div>
      <div class="tabs2"><button data-tab="in" aria-pressed="${accTab === 'in'}">${esc(t('signIn'))}</button><button data-tab="up" aria-pressed="${accTab === 'up'}">${esc(t('signUp'))}</button></div>
      <form id="accF" class="aform" novalidate>
        ${accTab === 'up' ? `<input id="aName" autocomplete="name" placeholder="${esc(t('name'))}" aria-label="${esc(t('name'))}"><input id="aPhone" autocomplete="tel" placeholder="${esc(t('phone'))}" aria-label="${esc(t('phone'))}">` : ''}
        <input id="aMail" type="email" autocomplete="email" placeholder="${esc(t('email'))}" aria-label="${esc(t('email'))}" dir="ltr">
        <input id="aPw" type="password" autocomplete="${accTab === 'up' ? 'new-password' : 'current-password'}" placeholder="${esc(accTab === 'up' ? t('pw2') : t('password'))}" aria-label="${esc(t('password'))}">
        <p id="aMsg" class="note ${msg ? '' : 'hidden'}" role="status">${esc(msg || '')}</p>
        <button class="btn b-ink">${esc(accTab === 'in' ? t('signIn') : t('signUp'))}</button>
        ${accTab === 'in' ? `<button type="button" class="linkb" id="forgot">${esc(t('forgot'))}</button>` : ''}
      </form></div>`;
    openOv(m);
  }
  function aMsg(s, err) { const p = $('#aMsg'); if (!p) return; p.textContent = s; p.classList.remove('hidden'); p.classList.toggle('err', !!err); }
  function setMe(u) {
    me = u; const d = $('#userDot');
    if (u) { d.textContent = ((u.user_metadata && u.user_metadata.full_name) || u.email || '?').trim().charAt(0).toUpperCase(); d.classList.remove('hidden'); AXSite.prefill((u.user_metadata && u.user_metadata.full_name) || '', (u.user_metadata && u.user_metadata.phone) || u.email); }
    else d.classList.add('hidden');
  }

  /* ---------- info pages, footer links, newsletter ---------- */
  function openPage(key) {
    if (key === 'contact') { closeOv(); location.hash = 'contact'; return; }
    const pg = (D.pages || {})[key]; if (!pg) return;
    const m = $('#modal');
    m.innerHTML = `<div class="mbox"><div class="dhead"><h2>${esc(L(pg.t))}</h2>${xBtn()}</div>${L(pg.b).split(/\n+/).map((x) => `<p>${esc(x)}</p>`).join('')}
      ${key === 'dealers' ? `<a class="btn b-cyan" href="#contact" data-close data-dealer>${esc(t('pages').contact)}</a>` : ''}</div>`;
    openOv(m);
  }

  function wire() {
    $('#annPrev').onclick = () => { annShow(-1); annAuto(); };
    $('#annNext').onclick = () => { annShow(1); annAuto(); };
    const sl = $('#slider');
    $('#sPrev').onclick = () => { go(si - 1); sAuto(); };
    $('#sNext').onclick = () => { go(si + 1); sAuto(); };
    $('#sDots').onclick = (e) => { const b = e.target.closest('button'); if (b) { go(+b.dataset.i); sAuto(); } };
    sl.addEventListener('mouseenter', () => { sPaused = true; }); sl.addEventListener('mouseleave', () => { sPaused = false; });
    sl.addEventListener('focusin', () => { sPaused = true; }); sl.addEventListener('focusout', () => { sPaused = false; });
    let x0 = null;
    sl.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    sl.addEventListener('touchend', (e) => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { const rtl = document.dir === 'rtl'; go(si + ((dx < 0) !== rtl ? 1 : -1)); sAuto(); } x0 = null; });
    sl.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') go(si + (document.dir === 'rtl' ? 1 : -1)); if (e.key === 'ArrowRight') go(si + (document.dir === 'rtl' ? -1 : 1)); });

    $('#cats').onclick = (e) => { const b = e.target.closest('button'); if (b) { cat = b.dataset.c; renderShop(); } };
    $('#prods').onclick = (e) => { const b = e.target.closest('[data-add]'); if (b) add(b.dataset.add); };
    $('#icCart').onclick = openCart;
    $('#icSearch').onclick = openSearch;
    $('#icUser').onclick = () => openAccount();
    $('#ov').onclick = closeOv;
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#ov').classList.contains('hidden')) closeOv(); });
    document.addEventListener('click', (e) => {
      const c = e.target.closest('[data-cat]'); if (c) { cat = c.dataset.cat; renderShop(); }
      const d = e.target.closest('[data-dealer]'); if (d) { const s = $('#fType'); if (s) s.value = 'dealer'; }
      const pg = e.target.closest('[data-page]'); if (pg) { e.preventDefault(); openPage(pg.dataset.page); }
      if (e.target.closest('[data-close]')) closeOv();
    });

    const dr = $('#drawer');
    dr.addEventListener('click', (e) => {
      const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]');
      if (q) { const [id, d] = q.dataset.q.split('|'); const x = cart.find((c) => c.id === id); if (x) { x.q = Math.max(1, x.q + +d); saveCart(); badge(); openCart(); } }
      if (rm) { cart = cart.filter((c) => c.id !== rm.dataset.rm); saveCart(); badge(); renderShop(); AXSite.showItems(); openCart(); }
    });
    dr.addEventListener('submit', async (e) => {
      if (e.target.id !== 'coForm') return; e.preventDefault();
      const name = $('#coName').value.trim(), contact = $('#coContact').value.trim(), msg = $('#coMsg'), btn = e.target.querySelector('button');
      msg.classList.remove('hidden', 'err');
      if (!name || !contact) { msg.classList.add('err'); msg.textContent = t('need'); return; }
      btn.disabled = true; btn.textContent = t('sending');
      try {
        await AXStore.sendMessage({ type: 'order', name, contact, org: '', message: [$('#coCity').value.trim(), $('#coNote').value.trim()].filter(Boolean).join('\n'), items: cartNames(), lang });
        cart = []; saveCart(); badge(); renderShop(); AXSite.showItems();
        e.target.outerHTML = `<p class="note">${esc(t('orderOk'))}</p>`;
        document.querySelectorAll('.clist,.ctot').forEach((x) => x.remove());
      } catch (er) { msg.classList.add('err'); msg.textContent = er.message; btn.disabled = false; btn.textContent = t('checkout'); }
    });

    const m = $('#modal');
    m.addEventListener('click', async (e) => {
      const tb = e.target.closest('[data-tab]'); if (tb) { accTab = tb.dataset.tab; openAccount(); return; }
      if (e.target.id === 'forgot') { const em = $('#aMail').value.trim(); if (!/@/.test(em)) return aMsg(t('newsBad'), true); try { await AXStore.resetPassword(em); aMsg(t('resetSent')); } catch (er) { aMsg(er.message, true); } }
      if (e.target.id === 'signOut') { await AXStore.signOut(); setMe(null); closeOv(); }
    });
    m.addEventListener('submit', async (e) => {
      e.preventDefault();
      const b = e.target.querySelector('button:not([type=button])'); if (b) b.disabled = true;
      try {
        if (e.target.id === 'accF') {
          const em = $('#aMail').value.trim(), pw = $('#aPw').value;
          if (!/@/.test(em) || pw.length < (accTab === 'up' ? 8 : 1)) throw new Error(accTab === 'up' ? t('pw2') : t('need'));
          if (accTab === 'up') { const r = await AXStore.signUp(em, pw, ($('#aName').value || '').trim(), ($('#aPhone').value || '').trim()); if (r && r.session) { setMe(r.user); openAccount(); } else { accTab = 'in'; openAccount(t('signedUpMail')); } }
          else { const r = await AXStore.signIn(em, pw); setMe(r.user); openAccount(); }
        }
        if (e.target.id === 'pwF') { const pw = $('#npw').value; if (pw.length < 8) throw new Error(t('pw2')); await AXStore.setPassword(pw); aMsg(t('pwSaved')); }
      } catch (er) { aMsg(er.message, true); }
      if (b && b.isConnected) b.disabled = false;
    });

    $('#news').addEventListener('submit', async (e) => {
      e.preventDefault();
      const em = $('#newsMail').value.trim(), note = $('#newsNote');
      note.classList.remove('hidden');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { note.textContent = t('newsBad'); return; }
      const b = e.target.querySelector('button'); b.disabled = true;
      try { await AXStore.sendMessage({ type: 'newsletter', name: em, contact: em, message: 'Newsletter', items: [], lang }); note.textContent = t('newsOk'); e.target.reset(); }
      catch (er) { note.textContent = er.message; }
      b.disabled = false;
    });
  }

  let wired = false;
  return {
    render(d, lg, TT, LL, es) {
      D = d; lang = lg; T = TT; L = LL; esc = es;
      if (!wired) { wire(); wired = true; annAuto(); sAuto(); }
      $('#region').textContent = t('region');
      annShow(0); renderSlider(); renderShop(); badge();
      $('#flinks').innerHTML = Object.entries(t('pages')).map(([k, n]) => `<a href="#${k === 'contact' ? 'contact' : 'footer'}" data-page="${k}">${esc(n)}</a>`).join('');
      $('#sPrev').setAttribute('aria-label', t('prev')); $('#sNext').setAttribute('aria-label', t('next'));
    },
    cartNames: () => (D ? cartNames() : []),
    clearCart() { cart = []; saveCart(); if (D) { badge(); renderShop(); } },
    async initAuth() {
      if (!AXStore.accounts) return;
      try { setMe(await AXStore.me()); } catch (e) {}
      AXStore.onAuth((u) => setMe(u));
      if (location.hash === '#account') setTimeout(() => openAccount(), 400);
    }
  };
})();
