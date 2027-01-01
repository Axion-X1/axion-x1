/* AXION X1 — public site */
(() => {
  const UI = {
    en: { insideT: 'Inside the machine', insideP: 'Close-ups rendered from the real AXION X1 model.', usesT: 'What you can make', tDealer: 'Dealer', newsT: 'Subscribe to our emails', newsB: 'Subscribe', shopT: 'Shop', shopP: 'Add what you need to the cart and send your order. We confirm price and delivery before you pay.', showK: 'Real CAD model', showT: 'Every part you see is a part of the real machine.', order: 'Order', kicker: 'Desktop CNC for printed circuit boards', getQuote: 'Get a quote', getSoftware: 'Download PCB Studio', drag: 'Drag to rotate', play: 'Auto-rotate', pause: 'Pause',
      v360t: 'Look at every side', v360p: 'Rendered from the real AXION X1 CAD model: every rail, screw and motor is where it sits on the machine.',
      flowT: 'From file to finished board in four steps', flowP: 'PCB Studio drives the whole job and tells you when to change a tool or connect the probe.',
      featT: 'Built for fine copper work', layT: 'One, two or four layers', layP: 'Double-sided boards flip on two registration pins. After each flip the tool hovers over holes already drilled so you can see the layers line up.',
      speedT: 'How long does a board take?', speedP: 'Complete jobs, set-up and tool changes included, calculated from real PCB Studio programs.',
      spA: 'Standard spindle, engraving at 150 mm/min', spB: '500 W brushless option, about 300 mm/min', holes: 'holes',
      specT: 'Technical specifications', galT: 'Gallery', boxT: 'In the box',
      add: 'Add to request', added: 'In your request ✓', onReq: 'Price on request',
      faqT: 'Questions', ctT: 'Order or ask us anything', ctP: 'Tell us what you want to make. We answer with a price, delivery time and the right tools.',
      fName: 'Name', fMail: 'Email or phone', fType: 'Request', fOrg: 'Company / school (optional)', fMsg: 'Message', send: 'Send request', sending: 'Sending…',
      tOrder: 'Order AXION X1', tQuote: 'Quote', tSupport: 'Support', tOther: 'Other', items: 'Selected accessories:',
      sent: 'Thank you, your request was sent. We will answer soon.', need: 'Please enter your name and an email or phone number.',
      offline: 'The form cannot be sent from this preview. Send it by email instead:', mailIt: 'Open email',
      foot: 'Desktop CNC and PCB Studio software for printed circuit boards.', fProd: 'Product', fSoft: 'Software', fCo: 'Contact',
      n360: '360° view', nSpecs: 'Specifications', nShop: 'Accessories', nLayers: 'Multi-layer', nFaq: 'Questions', admin: 'Admin',
      nav: [['view360', '360°'], ['workflow', 'How it works'], ['software', 'Software'], ['layers', 'Multi-layer'], ['specs', 'Specs'], ['shop', 'Accessories'], ['faq', 'FAQ']],
      dlBtn: 'Download for Windows', dlSoon: 'Request the installer', version: 'Version', price: 'Price',
      callouts: [['Rigid frame', '15 mm aluminium base and side walls'], ['Three handwheels', 'Move X, Y and Z by hand for set-up'], ['Front controls', 'E-stop, lit start and stop, probe jack']] },
    ar: { insideT: 'من داخل الماشينة', insideP: 'صور مقرّبة مولّدة من نموذج AXION X1 الحقيقي.', usesT: 'ماذا يمكنك أن تصنع', tDealer: 'موزّع', newsT: 'اشترك في رسائلنا', newsB: 'اشترك', shopT: 'المتجر', shopP: 'أضف ما تحتاجه إلى السلة وأرسل طلبك. نؤكد السعر والتوصيل قبل أن تدفع.', showK: 'نموذج التصميم الحقيقي', showT: 'كل قطعة تراها هي قطعة من الماشينة الحقيقية.', order: 'اطلب الآن', kicker: 'ماشينة CNC مكتبية للدارات المطبوعة', getQuote: 'اطلب عرض سعر', getSoftware: 'حمّل PCB Studio', drag: 'اسحب للتدوير', play: 'تدوير تلقائي', pause: 'إيقاف',
      v360t: 'شاهدها من كل الجهات', v360p: 'صور مولّدة من نموذج التصميم الحقيقي لـ AXION X1: كل سكة ولولب ومحرك في مكانه الفعلي على الماشينة.',
      flowT: 'من الملف إلى اللوحة الجاهزة في أربع خطوات', flowP: 'يقود PCB Studio المهمة كاملة ويخبرك متى تغيّر الأداة أو توصل المجس.',
      featT: 'مصممة لأدق أعمال النحاس', layT: 'طبقة، طبقتان أو أربع', layP: 'تُقلب اللوحات ثنائية الوجه على مسماري تسجيل، وبعد كل قلب تحوم الأداة فوق ثقوب محفورة مسبقًا لترى تطابق الطبقات بعينك.',
      speedT: 'كم تستغرق اللوحة؟', speedP: 'مهام كاملة تشمل التجهيز وتغيير الأدوات، محسوبة من برامج PCB Studio حقيقية.',
      spA: 'المغزل القياسي، حفر بسرعة 150 مم/د', spB: 'خيار المغزل بدون فرش 500W، حوالي 300 مم/د', holes: 'ثقب',
      specT: 'المواصفات التقنية', galT: 'معرض الصور', boxT: 'محتوى العلبة',
      add: 'أضف إلى الطلب', added: 'في طلبك ✓', onReq: 'السعر عند الطلب',
      faqT: 'أسئلة شائعة', ctT: 'اطلب أو اسألنا عن أي شيء', ctP: 'أخبرنا بما تريد صنعه، ونرد عليك بالسعر ومدة التسليم والأدوات المناسبة.',
      fName: 'الاسم', fMail: 'البريد أو الهاتف', fType: 'نوع الطلب', fOrg: 'الشركة / المؤسسة (اختياري)', fMsg: 'الرسالة', send: 'أرسل الطلب', sending: 'جارٍ الإرسال…',
      tOrder: 'طلب AXION X1', tQuote: 'عرض سعر', tSupport: 'دعم فني', tOther: 'أخرى', items: 'الإكسسوارات المختارة:',
      sent: 'شكرًا، تم إرسال طلبك وسنرد عليك قريبًا.', need: 'يرجى كتابة الاسم والبريد أو رقم الهاتف.',
      offline: 'لا يمكن إرسال النموذج من هذه المعاينة، أرسله بالبريد:', mailIt: 'افتح البريد',
      foot: 'ماشينة CNC مكتبية وبرنامج PCB Studio لصناعة الدارات المطبوعة.', fProd: 'المنتج', fSoft: 'البرنامج', fCo: 'اتصل بنا',
      n360: 'عرض 360°', nSpecs: 'المواصفات', nShop: 'الإكسسوارات', nLayers: 'تعدد الطبقات', nFaq: 'الأسئلة', admin: 'لوحة التحكم',
      nav: [['view360', '360°'], ['workflow', 'طريقة العمل'], ['software', 'البرنامج'], ['layers', 'الطبقات'], ['specs', 'المواصفات'], ['shop', 'الإكسسوارات'], ['faq', 'الأسئلة']],
      dlBtn: 'تحميل لنظام Windows', dlSoon: 'اطلب ملف التثبيت', version: 'الإصدار', price: 'السعر',
      callouts: [['هيكل صلب', 'قاعدة وجدران ألمنيوم 15 مم'], ['ثلاثة مقابض يدوية', 'حرّك X و Y و Z يدويًا أثناء التجهيز'], ['لوحة تحكم أمامية', 'زر طوارئ، تشغيل وإيقاف مضيئان، مقبس المجس']] },
    fr: { insideT: 'Au cœur de la machine', insideP: 'Gros plans rendus à partir du vrai modèle AXION X1.', usesT: 'Ce que vous pouvez fabriquer', tDealer: 'Revendeur', newsT: 'Abonnez-vous à nos e-mails', newsB: 'S’abonner', shopT: 'Boutique', shopP: 'Ajoutez ce qu’il vous faut au panier et envoyez la commande. Prix et livraison confirmés avant paiement.', showK: 'Vrai modèle CAO', showT: 'Chaque pièce visible est une pièce de la vraie machine.', order: 'Commander', kicker: 'CNC de bureau pour circuits imprimés', getQuote: 'Demander un devis', getSoftware: 'Télécharger PCB Studio', drag: 'Glissez pour tourner', play: 'Rotation auto', pause: 'Pause',
      v360t: 'Sous tous les angles', v360p: 'Rendu à partir du vrai modèle CAO de l’AXION X1 : chaque rail, vis et moteur est à sa place réelle.',
      flowT: 'Du fichier à la carte finie en quatre étapes', flowP: 'PCB Studio pilote tout le travail et vous dit quand changer d’outil ou brancher la sonde.',
      featT: 'Conçue pour le cuivre fin', layT: 'Une, deux ou quatre couches', layP: 'Le double face se retourne sur deux pions. Après chaque retournement, l’outil survole des trous déjà percés pour vérifier l’alignement.',
      speedT: 'Combien de temps pour une carte ?', speedP: 'Travaux complets, réglage et changements d’outil compris, calculés à partir de vrais programmes PCB Studio.',
      spA: 'Broche standard, gravure à 150 mm/min', spB: 'Option sans balais 500 W, environ 300 mm/min', holes: 'trous',
      specT: 'Caractéristiques techniques', galT: 'Galerie', boxT: 'Dans la boîte',
      add: 'Ajouter à la demande', added: 'Dans votre demande ✓', onReq: 'Prix sur demande',
      faqT: 'Questions', ctT: 'Commandez ou posez-nous vos questions', ctP: 'Dites-nous ce que vous voulez fabriquer : nous répondons avec un prix, un délai et les bons outils.',
      fName: 'Nom', fMail: 'E-mail ou téléphone', fType: 'Demande', fOrg: 'Entreprise / école (facultatif)', fMsg: 'Message', send: 'Envoyer', sending: 'Envoi…',
      tOrder: 'Commander l’AXION X1', tQuote: 'Devis', tSupport: 'Assistance', tOther: 'Autre', items: 'Accessoires choisis :',
      sent: 'Merci, votre demande a été envoyée. Nous répondons rapidement.', need: 'Indiquez votre nom et un e-mail ou un téléphone.',
      offline: 'Le formulaire ne peut pas être envoyé depuis cet aperçu. Envoyez-le par e-mail :', mailIt: 'Ouvrir l’e-mail',
      foot: 'CNC de bureau et logiciel PCB Studio pour circuits imprimés.', fProd: 'Produit', fSoft: 'Logiciel', fCo: 'Contact',
      n360: 'Vue 360°', nSpecs: 'Caractéristiques', nShop: 'Accessoires', nLayers: 'Multicouche', nFaq: 'Questions', admin: 'Administration',
      nav: [['view360', '360°'], ['workflow', 'Fonctionnement'], ['software', 'Logiciel'], ['layers', 'Multicouche'], ['specs', 'Caractéristiques'], ['shop', 'Accessoires'], ['faq', 'FAQ']],
      dlBtn: 'Télécharger pour Windows', dlSoon: 'Demander l’installeur', version: 'Version', price: 'Prix',
      callouts: [['Bâti rigide', 'Base et flancs aluminium 15 mm'], ['Trois manivelles', 'Déplacez X, Y et Z à la main au réglage'], ['Commandes en façade', 'Arrêt d’urgence, marche/arrêt lumineux, prise de sonde']] }
  };
  const ICONS = {
    cyan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 17l5-5 4 3 9-9"/><path d="M3 21h18"/></svg>',
    coral: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v10"/><circle cx="12" cy="17" r="3"/><path d="M5 21h14"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12l9 5 9-5"/><path d="M3 16l9 5 9-5"/></svg>',
    ink: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v16"/></svg>'
  };
  const SV = (b) => `<svg viewBox="0 0 64 64" fill="none" stroke="#0d1117" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${b}</svg>`;
  const TOOLS = {
    vbit: SV('<path d="M26 4h12v22H26z"/><path d="M26 26h12l-6 30z" fill="#0bb4c8"/>'),
    drills: SV('<path d="M14 6h8v20h-8zM28 6h8v24h-8zM42 6h8v28h-8z"/><path d="M14 26l4 28 4-28M28 30l4 26 4-26M42 34l4 24 4-24" fill="#ffc635"/>'),
    endmill: SV('<path d="M25 4h14v24H25z"/><path d="M25 28h14v28H25z" fill="#ff5a36"/><path d="M25 36l14-6M25 46l14-6M25 56l14-6"/>'),
    fr4: SV('<path d="M6 20l26-12 26 12-26 12z" fill="#e08a3c"/><path d="M6 20v8l26 12 26-12v-8"/><path d="M6 28l26 12 26-12" fill="#cfd8a8"/>'),
    pins: SV('<circle cx="20" cy="40" r="8" fill="#0bb4c8"/><circle cx="44" cy="40" r="8" fill="#0bb4c8"/><path d="M20 8v24M44 8v24"/>'),
    spindle: SV('<rect x="18" y="4" width="28" height="32" rx="4" fill="#0d1117"/><path d="M24 36h16l-3 10H27z" fill="#ffc635"/><path d="M32 46v14"/>')
  };
  const TOOL = TOOLS.vbit;

  const PIC = {"soft": "<path d=\"M4 5h16v11H4z\"/><path d=\"M8 20h8M12 16v4\"/>", "lang": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18\"/>", "price": "<path d=\"M20 12 12 20l-8-8V4h8z\"/><circle cx=\"8.5\" cy=\"8.5\" r=\"1.5\"/>", "alu": "<path d=\"M3 17l9 4 9-4V7l-9-4-9 4z\"/><path d=\"M3 7l9 4 9-4M12 11v10\"/>"};
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let lang = 'en', C = null;
  try { lang = localStorage.getItem('ax_lang') || ''; } catch (e) {}
  if (!UI[lang]) lang = (navigator.language || '').startsWith('ar') ? 'ar' : (navigator.language || '').startsWith('fr') ? 'fr' : 'en';
  const T = (k) => UI[lang][k] ?? UI.en[k] ?? k;
  const L = (o) => (o == null ? '' : typeof o === 'string' || typeof o === 'number' ? String(o) : o[lang] || o.en || '');

  /* merge saved content over defaults (keeps new default keys) */
  function merge(base, over) {
    if (over == null) return base;
    if (Array.isArray(base) || Array.isArray(over)) return over;
    if (typeof base === 'object' && typeof over === 'object') {
      const o = Object.assign({}, base);
      for (const k of Object.keys(over)) o[k] = merge(base ? base[k] : undefined, over[k]);
      return o;
    }
    return over;
  }

  function render() {
    const d = C, s = d.settings;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = T(el.dataset.t); });
    document.querySelectorAll('#langs button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.l === lang));


    $('#nav').innerHTML = (d.categories || []).map((c) => c.id === 'software' ? `<a href="#software">${esc(L(c.n))}</a>` : `<a href="#shop" data-cat="${esc(c.id)}">${esc(L(c.n))}</a>`).join('') + T('nav').filter(([id]) => ['view360', 'workflow', 'faq'].includes(id)).map(([id, t]) => `<a href="#${id}">${esc(t)}</a>`).join('');
    $('#price').innerHTML = s.priceMachine ? `${esc(T('price'))}: <b>${esc(s.priceMachine)} ${esc(s.currency)}</b>` : esc(L(s.priceNote));
    $('#stats').innerHTML = d.stats.map((x) => `<div class="stat"><b><bdi dir="ltr">${esc(x.v)}</bdi><small>${esc(x.u)}</small></b><span>${esc(L(x.l))}</span></div>`).join('');

    $('#promises').innerHTML = (d.promises || []).map((x) => `<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${PIC[x.i] || PIC.soft}</svg>${esc(L(x.t))}</li>`).join('');
    $('#insg').innerHTML = (d.inside || []).map((x) => `<figure class="ins"><img src="${esc(x.img)}" alt="${esc(L(x.t))}" loading="lazy"><figcaption><b>${esc(L(x.t))}</b>${esc(L(x.d))}</figcaption></figure>`).join('');
    $('#usg').innerHTML = (d.uses || []).map((x, i) => `<article class="use u${i % 4}"><img src="${esc(x.img)}" alt="" loading="lazy"><div><h3>${esc(L(x.t))}</h3><p>${esc(L(x.d))}</p></div></article>`).join('');
    $('#callouts').innerHTML = T('callouts').map(([a, b]) => `<li><b>${esc(a)}</b>${esc(b)}</li>`).join('');

    /* workflow tabs */
    const tabs = $('#flowTabs');
    tabs.innerHTML = d.workflow.map((w, i) => `<button role="tab" aria-selected="${i === 0}" data-i="${i}"><span>${i + 1}</span>${esc(L(w.t))}</button>`).join('');
    const showFlow = (i) => {
      const w = d.workflow[i];
      tabs.querySelectorAll('button').forEach((b) => b.setAttribute('aria-selected', b.dataset.i == i));
      $('#flowBody').innerHTML = `<div><span class="chip">${i + 1} / ${d.workflow.length}</span><h3 style="margin-top:12px">${esc(L(w.t))}</h3><p class="lead">${esc(L(w.d))}</p></div><img src="${esc(w.img)}" alt="${esc(L(w.t))} — PCB Studio" loading="lazy">`;
    };
    tabs.onclick = (e) => { const b = e.target.closest('button'); if (b) showFlow(+b.dataset.i); };
    showFlow(0);

    $('#feats').innerHTML = d.features.map((f) => `<article class="feat t-${esc(f.c)}">${ICONS[f.c] || ICONS.cyan}<h3>${esc(L(f.t))}</h3><p>${esc(L(f.d))}</p></article>`).join('');

    $('#showT').textContent = T('showT');
    if (d.showImg) $('#showImg').src = d.showImg;
    $('#softT').textContent = L(d.software.title);
    $('#softP').textContent = L(d.software.sub);
    $('#softPts').innerHTML = d.software.points.map((p) => `<li>${esc(L(p))}</li>`).join('');
    $('#shots').innerHTML = d.software.shots.map((src) => `<figure><img src="${esc(src)}" alt="PCB Studio"></figure>`).join('');
    const dl = d.download;
    $('#dl').innerHTML = `<svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#7fe3ef" stroke-width="2" stroke-linecap="round"><path d="M12 3v12m-5-5 5 5 5-5"/><path d="M4 19h16"/></svg>
      <div style="flex:1;min-width:220px"><b style="font:600 20px var(--fh)">PCB Studio ${esc(dl.version)}</b><p>${esc(dl.os)} · ${esc(dl.size)}</p><p>${esc(L(dl.notes))}</p></div>
      ${dl.url ? `<a class="btn b-sun" href="${esc(dl.url)}" target="_blank" rel="noopener">${esc(T('dlBtn'))}</a>` : `<a class="btn b-sun" href="#contact" data-req="software">${esc(T('dlSoon'))}</a>`}`;

    $('#lay').innerHTML = d.layers.map((x, i) => {
      const stk = i === 0 ? '<i class="cu"></i><i class="fr"></i>' : i === 1 ? '<i class="cu"></i><i class="fr"></i><i class="cu"></i>' : '<i class="cu"></i><i class="pp"></i><i class="in"></i><i class="fr"></i><i class="in"></i><i class="pp"></i><i class="cu"></i>';
      return `<article><div class="stack" aria-hidden="true">${stk}</div><h3><b><bdi dir="ltr">${esc(x.n)}</bdi></b>${esc(L(x.t))}</h3><p>${esc(L(x.d))}</p></article>`;
    }).join('');

    const max = Math.max(...d.times.map((t) => +t.a || 0), 1);
    $('#times').innerHTML = d.times.map((t) => `<div class="trow"><div><b><bdi dir="ltr">${esc(t.s)}</bdi></b><br><small style="color:var(--ink2)">${esc(t.h)} ${esc(T('holes'))}</small></div>
      <div class="bars"><div class="bar a" style="width:${Math.max(18, (t.a / max) * 100)}%"><bdi dir="ltr">${esc(t.a)} min</bdi></div><div class="bar b" style="width:${Math.max(18, (t.b / max) * 100)}%"><bdi dir="ltr">${esc(t.b)} min</bdi></div></div></div>`).join('');


    $('#gal').innerHTML = d.gallery.map((g, i) => `<button data-i="${i}"><img src="${esc(g.img)}" alt="${esc(L(g.t))}" loading="lazy"><span>${esc(L(g.t))}</span></button>`).join('');

    $('#box').innerHTML = d.box.map((b) => `<li>${esc(L(b))}</li>`).join('');
    $('#heroTitle').textContent = L(d.hero.title);
    $('#heroSub').textContent = L(d.hero.sub);
    if (window.AXShop) AXShop.render(d, lang, T, L, esc);

    $('#faqList').innerHTML = d.faq.map((f) => `<details><summary>${esc(L(f.q))}</summary><p>${esc(L(f.a))}</p></details>`).join('');

    const ci = [];
    if (s.email) ci.push(`<div><b>Email</b><a href="mailto:${esc(s.email)}">${esc(s.email)}</a></div>`);
    if (s.phone) ci.push(`<div><b>${lang === 'ar' ? 'الهاتف' : lang === 'fr' ? 'Téléphone' : 'Phone'}</b><a href="tel:${esc(s.phone.replace(/\s/g, ''))}" dir="ltr">${esc(s.phone)}</a></div>`);
    if (s.whatsapp) ci.push(`<div><b>WhatsApp</b><a href="https://wa.me/${esc(s.whatsapp.replace(/\D/g, ''))}" target="_blank" rel="noopener" dir="ltr">${esc(s.whatsapp)}</a></div>`);
    if (L(s.address)) ci.push(`<div><b>${lang === 'ar' ? 'العنوان' : lang === 'fr' ? 'Adresse' : 'Address'}</b>${esc(L(s.address))}</div>`);
    $('#ci').innerHTML = ci.join('');
    $('#fEmail').innerHTML = s.email ? `<a href="mailto:${esc(s.email)}">${esc(s.email)}</a>` : '';
    $('#fPhone').innerHTML = s.phone ? `<a href="tel:${esc(s.phone.replace(/\s/g, ''))}" dir="ltr">${esc(s.phone)}</a>` : '';
    $('#fWa').innerHTML = s.whatsapp ? `<a href="https://wa.me/${esc(s.whatsapp.replace(/\D/g, ''))}" target="_blank" rel="noopener">WhatsApp <bdi dir="ltr">${esc(s.whatsapp)}</bdi></a>` : '';
    $('#yr').textContent = new Date().getFullYear();
    showItems();
  }

  function showItems() {
    const box = $('#fItems');
    const names = window.AXShop ? AXShop.cartNames() : [];
    if (!names.length) { box.classList.add('hidden'); return; }
    box.classList.remove('hidden');
    box.textContent = T('items') + ' ' + names.join(' · ');
  }

  /* 360 viewer */
  function spin() {
    const N = 36, frames = [], img = $('#spinImg'), v = $('#viewer');
    let idx = 0, loaded = 0, playing = false, timer = null;
    for (let i = 0; i < N; i++) {
      const im = new Image();
      im.onload = im.onerror = () => { loaded++; $('#spinLoad').textContent = loaded < N ? Math.round((loaded / N) * 100) + '%' : ''; };
      im.src = `img/turn/t${String(i).padStart(2, '0')}.webp`;
      frames.push(im);
    }
    const show = (i) => { idx = ((i % N) + N) % N; img.src = frames[idx].src; };
    let x0 = null, i0 = 0;
    v.addEventListener('pointerdown', (e) => { x0 = e.clientX; i0 = idx; v.setPointerCapture(e.pointerId); stop(); });
    v.addEventListener('pointermove', (e) => { if (x0 == null) return; const dx = e.clientX - x0; show(i0 - Math.round(dx / 14)); });
    const up = () => { x0 = null; };
    v.addEventListener('pointerup', up); v.addEventListener('pointercancel', up);
    v.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') { show(idx + 1); e.preventDefault(); } if (e.key === 'ArrowRight') { show(idx - 1); e.preventDefault(); } });
    $('#spinPrev').onclick = () => { stop(); show(idx + 1); };
    $('#spinNext').onclick = () => { stop(); show(idx - 1); };
    const btn = $('#spinPlay');
    function stop() { playing = false; clearInterval(timer); btn.textContent = T('play'); }
    btn.onclick = () => {
      if (playing) return stop();
      playing = true; btn.textContent = T('pause');
      timer = setInterval(() => show(idx - 1), 110);
    };
  }

  function wire() {
    $('#langs').onclick = (e) => {
      const b = e.target.closest('button'); if (!b) return;
      lang = b.dataset.l; try { localStorage.setItem('ax_lang', lang); } catch (er) {}
      render();
    };

    $('#gal').onclick = (e) => {
      const b = e.target.closest('button'); if (!b) return;
      const g = C.gallery[+b.dataset.i]; $('#lbImg').src = g.img; $('#lbImg').alt = L(g.t);
      $('#lb').classList.remove('hidden'); $('#lbClose').focus();
    };
    const closeLb = () => $('#lb').classList.add('hidden');
    $('#lbClose').onclick = closeLb;
    $('#lb').onclick = (e) => { if (e.target.id === 'lb') closeLb(); };
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLb(); });
    const sh = $('#shots');
    const step = (dir) => sh.scrollBy({ left: dir * sh.clientWidth * 0.8 * (document.dir === 'rtl' ? -1 : 1), behavior: 'smooth' });
    $('#shPrev').onclick = () => step(-1); $('#shNext').onclick = () => step(1);
    document.addEventListener('click', (e) => {
      const a = e.target.closest('[data-req]'); if (!a) return;
      $('#fType').value = a.dataset.req === 'software' ? 'other' : 'quote';
      $('#fMsg').value = a.dataset.req === 'software' ? 'PCB Studio installer' : $('#fMsg').value;
    });

    $('#form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const note = $('#fNote'), btn = e.submitter || $('#form button[type=submit]');
      const m = { name: $('#fName').value.trim(), contact: $('#fMail').value.trim(), type: $('#fType').value, org: $('#fOrg').value.trim(), message: $('#fMsg').value.trim(), items: window.AXShop ? AXShop.cartNames() : [], lang };
      note.classList.remove('hidden', 'err');
      if (!m.name || !m.contact) { note.classList.add('err'); note.textContent = T('need'); return; }
      btn.disabled = true; btn.textContent = T('sending');
      try {
        await AXStore.sendMessage(m);
        note.textContent = T('sent'); e.target.reset(); if (window.AXShop) AXShop.clearCart(); render();
      } catch (er) {
        const body = `${m.name}\n${m.contact}\n${m.org}\n${m.type}\n\n${m.message}\n\n${m.items.join(', ')}`;
        const href = `mailto:${C.settings.email}?subject=${encodeURIComponent('AXION X1 — ' + m.type)}&body=${encodeURIComponent(body)}`;
        note.classList.add('err');
        if (er && er.server) { note.textContent = er.message; btn.disabled = false; btn.textContent = T('send'); return; }
        note.innerHTML = `${esc(T('offline'))} <b dir="ltr">${esc(C.settings.email)}</b> · <a href="${esc(href)}" style="font-weight:700">${esc(T('mailIt'))}</a>`;
      }
      btn.disabled = false; btn.textContent = T('send');
    });
  }

  /* route: #admin-panel shows the dashboard */
  function route() {
    const isAdmin = location.hash === '#admin-panel';
    $('#site').classList.toggle('hidden', isAdmin);
    $('#admin').classList.toggle('hidden', !isAdmin);
    if (isAdmin && window.AXAdmin) window.AXAdmin.open();
  }

  window.AXSite = {
    showItems: () => showItems(),
    prefill(name, contact) { if (name && !$('#fName').value) $('#fName').value = name; if (contact && !$('#fMail').value) $('#fMail').value = contact; },
    get content() { return C; },
    get defaults() { return window.AX_DEFAULTS; },
    merge,
    apply(c) { C = merge(window.AX_DEFAULTS, c); render(); },
    get lang() { return lang; }
  };

  async function start() {
    C = merge(window.AX_DEFAULTS, null);
    render(); wire(); spin();
    window.addEventListener('hashchange', route);
    route();
    try {
      await AXStore.detect();
      const saved = await AXStore.loadContent();
      if (saved) { C = merge(window.AX_DEFAULTS, saved); render(); }
    } catch (e) { /* defaults stay */ }
    if (window.AXShop) AXShop.initAuth();
    if (window.AXAdmin) window.AXAdmin.ready();
  }
  start();
})();
