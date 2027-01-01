/* AXION X1 — default website content (EN / AR / FR).
   The admin dashboard edits a copy of this object and stores it (api/ on a PHP host,
   or the artifact database in the preview). Anything missing falls back to these values. */
window.AX_DEFAULTS = {
  version: 1,
  settings: {
    brand: 'AXION X1',
    email: 'abderrahmanesoud4@gmail.com',
    phone: '+213 669 45 04 75',
    whatsapp: '+213 669 45 04 75',
    address: { en: 'Algeria', ar: 'الجزائر', fr: 'Algérie' },
    currency: 'DZD',
    priceMachine: '',
    priceNote: { en: 'Price on request', ar: 'السعر عند الطلب', fr: 'Prix sur demande' },
    announce: {
      on: true,
      text: { en: '', ar: '', fr: '' },
      list: [
        { en: 'Multi-layer boards: 1, 2 and 4 layers with registration pins', ar: 'لوحات متعددة الطبقات: 1 و 2 و 4 طبقات مع مسامير التسجيل', fr: 'Cartes multicouches : 1, 2 et 4 couches avec pions de centrage' },
        { en: 'Rigid 15 mm aluminium frame, HGR15 rails and SFU1605 ball screw', ar: 'هيكل ألمنيوم صلب 15 مم، سكك HGR15 ولولب كروي SFU1605', fr: 'Bâti aluminium 15 mm, rails HGR15 et vis à billes SFU1605' },
        { en: 'PCB Studio software included: Gerber to finished board', ar: 'برنامج PCB Studio مرفق: من ملف Gerber إلى اللوحة الجاهزة', fr: 'Logiciel PCB Studio inclus : du Gerber à la carte finie' },
        { en: 'Safety first: 40 mm emergency stop, limit switches, probe test', ar: 'الأمان أولًا: زر طوارئ 40 مم، حساسات نهاية الشوط، اختبار المجس', fr: 'Sécurité : arrêt d’urgence 40 mm, fins de course, test de sonde' },
        { en: 'Optional 500 W brushless spindle for faster milling', ar: 'خيار مغزل بدون فرش 500W لحفر أسرع', fr: 'Option broche sans balais 500 W pour graver plus vite' }
      ]
    },
    social: { youtube: '', facebook: '', instagram: '', linkedin: '' }
  },
  download: {
    version: '1.0.0',
    url: '',
    size: '116 MB',
    os: 'Windows 10 / 11 (64-bit)',
    notes: {
      en: 'Installer with desktop shortcut. Includes the AXION X1 simulator and example boards.',
      ar: 'مثبّت مع اختصار على سطح المكتب. يتضمن محاكي AXION X1 وأمثلة لوحات جاهزة.',
      fr: "Installeur avec raccourci sur le bureau. Simulateur AXION X1 et cartes d'exemple inclus."
    }
  },
  hero: {
    title: {
      en: 'Your PCB lab, on your desk.',
      ar: 'مختبر الدارات المطبوعة على مكتبك.',
      fr: 'Votre labo PCB, sur votre bureau.'
    },
    sub: {
      en: 'AXION X1 mills, drills and cuts circuit boards from your Gerber files in under an hour, guided step by step by PCB Studio.',
      ar: 'تفرز AXION X1 الدارات المطبوعة وتثقبها وتقصّها من ملفات Gerber في أقل من ساعة، وبرنامج PCB Studio يرشدك خطوة بخطوة.',
      fr: 'AXION X1 grave, perce et détoure vos circuits à partir de vos fichiers Gerber en moins d’une heure, guidée pas à pas par PCB Studio.'
    }
  },
  slides: [
    { a: 'img/hero_light.webp', b: 'img/detail_pcb.webp', t: null, s: null },
    { a: 'img/detail_spindle.webp', b: 'img/app/cam.webp',
      t: { en: 'From Gerber to copper in one program', ar: 'من ملف Gerber إلى النحاس في برنامج واحد', fr: 'Du Gerber au cuivre dans un seul logiciel' },
      s: { en: 'PCB Studio plans engraving, drilling and cutting, then drives the machine step by step.', ar: 'يخطط PCB Studio للحفر والثقب والقص، ثم يقود الماشينة خطوة بخطوة.', fr: 'PCB Studio prépare gravure, perçage et détourage, puis pilote la machine pas à pas.' } },
    { a: 'img/back.webp', b: 'img/top.webp',
      t: { en: 'Built like a machine tool', ar: 'مبنية مثل آلة تشغيل صناعية', fr: 'Construite comme une machine-outil' },
      s: { en: '6061-T6 aluminium base, side walls and table; three NEMA 23 motors.', ar: 'قاعدة وجدران وطاولة من ألمنيوم 6061-T6، وثلاثة محركات NEMA 23.', fr: 'Base, flancs et table en aluminium 6061-T6 ; trois moteurs NEMA 23.' } },
    { a: 'img/hero_color.webp', b: 'img/app/sim3d.webp',
      t: { en: 'See the job before you cut', ar: 'شاهد المهمة قبل أن تقص', fr: 'Voyez le travail avant de couper' },
      s: { en: '3D simulation of every tool path, with time estimate and pre-flight checklist.', ar: 'محاكاة ثلاثية الأبعاد لكل مسار أداة، مع تقدير الوقت وقائمة فحص قبل التشغيل.', fr: 'Simulation 3D de chaque trajectoire, estimation du temps et check-list avant départ.' } }
  ],
  stats: [
    { v: '220 × 301', u: 'mm', l: { en: 'Working area', ar: 'مساحة العمل', fr: 'Zone de travail' } },
    { v: '53', u: 'min', l: { en: '100 × 80 mm board, set-up included', ar: 'لوحة 100×80 مم مع التجهيز', fr: 'Carte 100 × 80 mm, réglage compris' } },
    { v: '1 → N', u: '', l: { en: 'Copper layers', ar: 'طبقات النحاس', fr: 'Couches de cuivre' } },
    { v: '3', u: 'langs', l: { en: 'Arabic, English, French', ar: 'العربية والإنجليزية والفرنسية', fr: 'Arabe, anglais, français' } }
  ],
  features: [
    { c: 'cyan', t: { en: 'Auto-leveling', ar: 'تسوية تلقائية', fr: 'Nivellement auto' },
      d: { en: 'The probe maps the copper surface and every engraving follows it, so a 0.1 mm cut stays 0.1 mm across the whole board.', ar: 'يقيس المجس سطح النحاس وتتبعه كل عمليات الحفر، فيبقى عمق 0.1 مم ثابتًا على كامل اللوحة.', fr: 'La sonde cartographie le cuivre et chaque gravure le suit : 0,1 mm reste 0,1 mm sur toute la carte.' } },
    { c: 'coral', t: { en: 'Probe circuit test', ar: 'اختبار دارة المجس', fr: 'Test du circuit de sonde' },
      d: { en: 'Nothing moves down until the probe proves it works: a forgotten clip can never drive the bit into the board.', ar: 'لا ينزل شيء قبل أن يثبت المجس أنه يعمل، فلا يمكن لمشبك منسيّ أن يُدخل اللقمة في اللوحة.', fr: 'Rien ne descend tant que la sonde n’a pas prouvé qu’elle fonctionne : une pince oubliée ne plante jamais l’outil.' } },
    { c: 'sun', t: { en: 'Multi-layer ready', ar: 'جاهزة لتعدد الطبقات', fr: 'Prête pour le multicouche' },
      d: { en: 'Double-sided boards flip on two registration pins; 4-layer stacks are built core by core with a registration check after each flip.', ar: 'اللوحات ثنائية الوجه تُقلب على مسماري تسجيل، ولوحات 4 طبقات تُبنى نواة بنواة مع فحص تطابق بعد كل قلب.', fr: 'Le double face se retourne sur deux pions ; les 4 couches se construisent noyau par noyau, avec contrôle après chaque retournement.' } },
    { c: 'ink', t: { en: 'Rigid aluminium frame', ar: 'هيكل ألمنيوم صلب', fr: 'Bâti aluminium rigide' },
      d: { en: '15 mm 6061-T6 base, fly-cut 15 mm tooling plate and HGR15 rails: stiffness where a 0.1 mm V-bit needs it.', ar: 'قاعدة 6061-T6 بسماكة 15 مم، لوح عمل مسوّى 15 مم، وسكك HGR15: صلابة حيث تحتاجها ريشة V بدقة 0.1 مم.', fr: 'Base 6061-T6 de 15 mm, plateau surfacé de 15 mm et rails HGR15 : de la rigidité là où une fraise V de 0,1 mm en a besoin.' } },
    { c: 'cyan', t: { en: 'Native-USB controller', ar: 'لوحة تحكم USB مباشرة', fr: 'Contrôleur USB natif' },
      d: { en: 'STM32F407 board running grblHAL: no reset when you plug in, restarts detected, motion queue kept short for safety.', ar: 'لوحة STM32F407 تعمل بـ grblHAL: لا إعادة تشغيل عند التوصيل، وكشف إعادة التشغيل، وطابور حركة قصير للأمان.', fr: 'Carte STM32F407 sous grblHAL : pas de reset au branchement, redémarrages détectés, file de mouvements courte par sécurité.' } },
    { c: 'coral', t: { en: 'Safety first', ar: 'الأمان أولًا', fr: 'La sécurité d’abord' },
      d: { en: '40 mm emergency stop, lit start/stop buttons, limit switches and homing, and a pre-flight checklist before every job.', ar: 'زر طوارئ 40 مم، زرا تشغيل وإيقاف مضيئان، حسّاسات نهاية الشوط والعودة للأصل، وقائمة فحص قبل كل مهمة.', fr: 'Arrêt d’urgence 40 mm, boutons lumineux, fins de course et prise d’origine, check-list avant chaque travail.' } }
  ],
  workflow: [
    { img: 'img/app/projects.webp', t: { en: 'Import', ar: 'الاستيراد', fr: 'Importer' }, d: { en: 'Drop the Gerber and drill files from KiCad, Altium or EasyEDA. Layers and stack-up are recognised automatically.', ar: 'أسقط ملفات Gerber والثقوب من KiCad أو Altium أو EasyEDA، فتُعرف الطبقات ورزمتها تلقائيًا.', fr: 'Déposez les fichiers Gerber et de perçage de KiCad, Altium ou EasyEDA : couches et empilage reconnus automatiquement.' } },
    { img: 'img/app/analysis.webp', t: { en: 'Check', ar: 'الفحص', fr: 'Vérifier' }, d: { en: 'Clearances, track widths, holes, annular rings and fit on the machine, before a single cut.', ar: 'المسافات وعرض المسارات والثقوب والحلقات النحاسية وملاءمة الماشينة، قبل أي قص.', fr: 'Isolements, largeurs de pistes, trous, couronnes et encombrement, avant la première coupe.' } },
    { img: 'img/app/sim3d.webp', t: { en: 'Simulate', ar: 'المحاكاة', fr: 'Simuler' }, d: { en: 'Watch the real G-code run in 3D, tool changes included, then approve the plan.', ar: 'شاهد برنامج G-code الحقيقي في ثلاثية الأبعاد مع تغيير الأدوات، ثم اعتمد الخطة.', fr: 'Regardez le vrai G-code en 3D, changements d’outil compris, puis validez le plan.' } },
    { img: 'img/app/manufacturing.webp', t: { en: 'Make', ar: 'التصنيع', fr: 'Fabriquer' }, d: { en: 'Leveling, engraving, mask, drilling and outline run in order. The software tells you exactly when to act.', ar: 'التسوية ثم الحفر والقناع والثقب والقص بالترتيب، والبرنامج يخبرك متى تتدخل بالضبط.', fr: 'Nivellement, gravure, vernis, perçage et détourage s’enchaînent ; le logiciel vous dit quand intervenir.' } }
  ],
  software: {
    title: { en: 'PCB Studio, made for this machine', ar: 'PCB Studio، صُمّم لهذه الماشينة', fr: 'PCB Studio, conçu pour cette machine' },
    sub: { en: 'One program from the Gerber file to the finished board: CAM, simulation, leveling and machine control in one window.', ar: 'برنامج واحد من ملف Gerber إلى اللوحة الجاهزة: CAM والمحاكاة والتسوية والتحكم في الماشينة في نافذة واحدة.', fr: 'Un seul programme du fichier Gerber à la carte finie : FAO, simulation, nivellement et pilotage dans une fenêtre.' },
    points: [
      { en: 'Gerber RS-274X, X2 attributes and Excellon drill files', ar: 'ملفات Gerber RS-274X مع خصائص X2 وملفات Excellon', fr: 'Gerber RS-274X, attributs X2 et perçage Excellon' },
      { en: 'Isolation, solder-mask opening, drilling and outline with tabs', ar: 'عزل المسارات، فتح القناع العازل، الثقب والقص مع نقاط التثبيت', fr: 'Isolation, ouverture du vernis, perçage et détourage avec pontets' },
      { en: 'Validated G-code, 3D simulation of the real program', ar: 'برنامج G-code مُتحقَّق منه ومحاكاة ثلاثية الأبعاد للبرنامج الحقيقي', fr: 'G-code validé, simulation 3D du programme réel' },
      { en: 'Guided job with tool changes and safe recovery', ar: 'مهمة موجّهة مع تغيير الأدوات واستئناف آمن', fr: 'Travail guidé avec changements d’outil et reprise sûre' },
      { en: 'Built-in machine simulator to learn without risk', ar: 'محاكي مدمج للماشينة للتعلّم دون مخاطرة', fr: 'Simulateur intégré pour apprendre sans risque' },
      { en: 'Arabic (right-to-left), English and French', ar: 'العربية (من اليمين لليسار) والإنجليزية والفرنسية', fr: 'Arabe (de droite à gauche), anglais et français' }
    ],
    shots: ['img/app/cam.webp', 'img/app/sim3d.webp', 'img/app/preview2d.webp', 'img/app/machine.webp', 'img/app/projects_ar.webp']
  },
  layers: [
    { n: '1', t: { en: 'Single layer', ar: 'طبقة واحدة', fr: 'Simple face' }, d: { en: 'One setup: level, engrave, drill, cut.', ar: 'مرحلة واحدة: تسوية، حفر، ثقب، قص.', fr: 'Une étape : niveler, graver, percer, détourer.' } },
    { n: '2', t: { en: 'Double-sided', ar: 'ثنائية الوجه', fr: 'Double face' }, d: { en: 'Top side and every hole, flip on the pins, registration check, bottom side and outline.', ar: 'الوجه العلوي وكل الثقوب، القلب على المسمارين، فحص التطابق، ثم الوجه السفلي والقص.', fr: 'Dessus et tous les trous, retournement sur les pions, contrôle, dessous et détourage.' } },
    { n: '4+', t: { en: 'Multi-layer', ar: 'متعددة الطبقات', fr: 'Multicouche' }, d: { en: 'Inner cores milled on the pins, laminated, then finished on the machine. Through-hole plating is done outside the machine.', ar: 'تُفرز النوى الداخلية على المسامير، ثم تُكبس، ثم تُكمَّل على الماشينة. طلاء الثقوب يتم خارج الماشينة.', fr: 'Noyaux internes fraisés sur les pions, laminés, puis finis sur la machine. La métallisation se fait hors machine.' } }
  ],
  times: [
    { s: '55 × 40 mm', a: 24, b: 19, h: 28 },
    { s: '100 × 80 mm', a: 53, b: 38, h: 102 },
    { s: '160 × 100 mm', a: 91, b: 61, h: 204 },
    { s: '200 × 150 mm', a: 154, b: 101, h: 382 }
  ],
  specs: [
    { g: { en: 'Machine', ar: 'الماشينة', fr: 'Machine' }, rows: [
      [{ en: 'Working area (X × Y × Z)', ar: 'مساحة العمل (X × Y × Z)', fr: 'Course (X × Y × Z)' }, '220 × 301 × 30 mm'],
      [{ en: 'Largest copper-clad board', ar: 'أكبر لوح نحاسي', fr: 'Plus grande plaque cuivrée' }, '200 × 300 mm'],
      [{ en: 'Footprint (W × D × H)', ar: 'الأبعاد الخارجية (ع × ع × ا)', fr: 'Encombrement (L × P × H)' }, '444 × 547 × 361 mm'],
      [{ en: 'Frame', ar: 'الهيكل', fr: 'Bâti' }, { en: 'Aluminium 6061-T6, 15 mm base, 15 mm fly-cut tooling plate', ar: 'ألمنيوم 6061-T6، قاعدة 15 مم، لوح عمل 15 مم مسوّى', fr: 'Aluminium 6061-T6, base 15 mm, plateau surfacé 15 mm' }],
      [{ en: 'Target accuracy', ar: 'الدقة المستهدفة', fr: 'Précision visée' }, '0.05 mm']
    ] },
    { g: { en: 'Motion', ar: 'الحركة', fr: 'Mouvement' }, rows: [
      [{ en: 'Y axis (table)', ar: 'المحور Y (الطاولة)', fr: 'Axe Y (table)' }, { en: 'HGR15 rails, SFU1605 ball screw', ar: 'سكك HGR15، لولب كروي SFU1605', fr: 'Rails HGR15, vis à billes SFU1605' }],
      [{ en: 'X and Z axes', ar: 'المحوران X و Z', fr: 'Axes X et Z' }, { en: 'MGN12 rails, T8 screws with anti-backlash brass nuts', ar: 'سكك MGN12، لوالب T8 بصواميل نحاسية مانعة للارتداد', fr: 'Rails MGN12, vis T8 à écrous laiton anti-jeu' }],
      [{ en: 'Motors', ar: 'المحركات', fr: 'Moteurs' }, { en: '3 × NEMA 23, TMC drivers', ar: '3 × NEMA 23 مع مشغّلات TMC', fr: '3 × NEMA 23, pilotes TMC' }],
      [{ en: 'Feed rate', ar: 'سرعة التغذية', fr: 'Avance' }, { en: 'up to 720 mm/min; engraving 150, drilling 40', ar: 'حتى 720 مم/د؛ الحفر 150، الثقب 40', fr: 'jusqu’à 720 mm/min ; gravure 150, perçage 40' }],
      [{ en: 'Manual control', ar: 'تحكم يدوي', fr: 'Commande manuelle' }, { en: 'Handwheels on X, Y and Z', ar: 'مقابض يدوية على X و Y و Z', fr: 'Manivelles X, Y et Z' }]
    ] },
    { g: { en: 'Spindle and tools', ar: 'المغزل والأدوات', fr: 'Broche et outils' }, rows: [
      [{ en: 'Spindle', ar: 'المغزل', fr: 'Broche' }, { en: 'RS-775 24 V, ER11 collet, up to 20,000 rpm (no load)', ar: 'RS-775 ‏24V، ماسك ER11، حتى 20,000 د/د بلا حمل', fr: 'RS-775 24 V, pince ER11, jusqu’à 20 000 tr/min à vide' }],
      [{ en: 'Option', ar: 'ترقية اختيارية', fr: 'Option' }, { en: '500 W brushless 48 V spindle', ar: 'مغزل بدون فرش 500W ‏48V', fr: 'Broche sans balais 500 W 48 V' }],
      [{ en: 'Probing', ar: 'المجس', fr: 'Palpage' }, { en: 'Auto-level jack, binding post, 2 mm copper touch plate', ar: 'مقبس التسوية، طرف توصيل، لوح لمس نحاسي 2 مم', fr: 'Prise de nivellement, borne, plaque cuivre 2 mm' }]
    ] },
    { g: { en: 'Electronics', ar: 'الإلكترونيات', fr: 'Électronique' }, rows: [
      [{ en: 'Controller', ar: 'لوحة التحكم', fr: 'Contrôleur' }, 'BTT SKR PRO V1.2 · STM32F407 168 MHz · grblHAL'],
      [{ en: 'Connection', ar: 'الاتصال', fr: 'Connexion' }, { en: 'USB-B (native USB)', ar: 'USB-B (USB مباشر)', fr: 'USB-B (USB natif)' }],
      [{ en: 'Power', ar: 'الطاقة', fr: 'Alimentation' }, { en: '24 V DC, fused', ar: '24 فولت مستمر مع فيوز', fr: '24 V DC, avec fusible' }],
      [{ en: 'Safety', ar: 'الأمان', fr: 'Sécurité' }, { en: '40 mm E-stop, lit start/stop buttons, limit switches', ar: 'زر طوارئ 40 مم، زرا تشغيل/إيقاف مضيئان، حسّاسات نهاية الشوط', fr: 'Arrêt d’urgence 40 mm, boutons lumineux, fins de course' }],
      [{ en: 'Cooling', ar: 'التبريد', fr: 'Refroidissement' }, { en: '80 mm exhaust fan + 40 mm fan', ar: 'مروحة شفط 80 مم + مروحة 40 مم', fr: 'Extracteur 80 mm + ventilateur 40 mm' }]
    ] }
  ],
  box: [
    { en: 'AXION X1, assembled and tested', ar: 'AXION X1 مجمّعة ومختبرة', fr: 'AXION X1 montée et testée' },
    { en: 'PCB Studio for Windows', ar: 'برنامج PCB Studio لنظام Windows', fr: 'PCB Studio pour Windows' },
    { en: 'Probe cable, clip and copper touch plate', ar: 'كابل المجس والمشبك ولوح اللمس النحاسي', fr: 'Câble de sonde, pince et plaque de contact' },
    { en: 'USB cable and power supply', ar: 'كابل USB ومزوّد الطاقة', fr: 'Câble USB et alimentation' },
    { en: 'Starter tools: V-bit, drills, 2 mm end mill', ar: 'أدوات البداية: ريشة V، بنط، فريزة 2 مم', fr: 'Outils de départ : fraise V, forets, fraise 2 mm' },
    { en: 'Low clamps and wrenches', ar: 'قامطات منخفضة ومفاتيح', fr: 'Brides basses et clés' }
  ],
  categories: [
    { id: 'machine', n: { en: 'CNC machine', ar: 'الماشينة', fr: 'Machine CNC' } },
    { id: 'tools', n: { en: 'Mills and drills', ar: 'الريش والبنط', fr: 'Fraises et forets' } },
    { id: 'material', n: { en: 'Board material', ar: 'ألواح الدارات', fr: 'Plaques' } },
    { id: 'accessories', n: { en: 'Accessories', ar: 'الإكسسوارات', fr: 'Accessoires' } },
    { id: 'parts', n: { en: 'Spare parts', ar: 'قطع الغيار', fr: 'Pièces détachées' } },
    { id: 'software', n: { en: 'Software', ar: 'البرنامج', fr: 'Logiciel' } }
  ],
  products: [
    { id: 'axion', cat: 'machine', img: 'img/hero_light.webp', name: { en: 'AXION X1 desktop PCB CNC', ar: 'ماشينة AXION X1 للدارات المطبوعة', fr: 'CNC de bureau AXION X1' }, price: '', tag: { en: 'Machine', ar: 'ماشينة', fr: 'Machine' } },
    { id: 'spindle', cat: 'machine', img: '', name: { en: '500 W brushless spindle upgrade', ar: 'ترقية مغزل بدون فرش 500W', fr: 'Broche sans balais 500 W' }, price: '', tag: { en: 'Upgrade', ar: 'ترقية', fr: 'Évolution' } },
    { id: 'vbit', cat: 'tools', img: '', name: { en: 'V-bit 30° · 0.1 mm', ar: 'ريشة V ‏30° · 0.1 مم', fr: 'Fraise V 30° · 0,1 mm' }, price: '', tag: { en: 'Engraving', ar: 'حفر', fr: 'Gravure' } },
    { id: 'drills', cat: 'tools', img: '', name: { en: 'Drill set 0.6 – 1.2 mm', ar: 'طقم بنط 0.6 – 1.2 مم', fr: 'Jeu de forets 0,6 – 1,2 mm' }, price: '', tag: { en: 'Drilling', ar: 'ثقب', fr: 'Perçage' } },
    { id: 'endmill', cat: 'tools', img: '', name: { en: 'End mill 2 mm', ar: 'فريزة 2 مم', fr: 'Fraise 2 mm' }, price: '', tag: { en: 'Outline', ar: 'قص', fr: 'Détourage' } },
    { id: 'fr4', cat: 'material', img: '', name: { en: 'FR-4 copper-clad board, single-sided', ar: 'لوح FR-4 نحاسي وجه واحد', fr: 'Plaque FR-4 cuivrée simple face' }, price: '', tag: { en: '1 layer', ar: 'طبقة واحدة', fr: '1 couche' } },
    { id: 'fr4d', cat: 'material', img: '', name: { en: 'FR-4 copper-clad board, double-sided', ar: 'لوح FR-4 نحاسي وجهان', fr: 'Plaque FR-4 cuivrée double face' }, price: '', tag: { en: '2 layers', ar: 'طبقتان', fr: '2 couches' } },
    { id: 'pins', cat: 'accessories', img: '', name: { en: 'Registration pin kit Ø3', ar: 'طقم مسامير تسجيل Ø3', fr: 'Kit de pions Ø3' }, price: '', tag: { en: 'Double-sided', ar: 'ثنائي الوجه', fr: 'Double face' } },
    { id: 'plate', cat: 'accessories', img: '', name: { en: 'Copper touch plate and probe cable', ar: 'لوح لمس نحاسي وكابل المجس', fr: 'Plaque de palpage cuivre et câble' }, price: '', tag: { en: 'Probe', ar: 'المجس', fr: 'Sonde' } },
    { id: 'spoil', cat: 'parts', img: '', name: { en: 'Spoilboard HPL 3.5 mm', ar: 'لوح تضحية HPL ‏3.5 مم', fr: 'Martyr HPL 3,5 mm' }, price: '', tag: { en: 'Table', ar: 'الطاولة', fr: 'Table' } },
    { id: 'collet', cat: 'parts', img: '', name: { en: 'ER11 collet 3.175 mm', ar: 'ماسك ER11 ‏3.175 مم', fr: 'Pince ER11 3,175 mm' }, price: '', tag: { en: 'Spindle', ar: 'المغزل', fr: 'Broche' } },
    { id: 'nut', cat: 'parts', img: '', name: { en: 'T8 anti-backlash brass nut', ar: 'صامولة نحاسية T8 مانعة للارتداد', fr: 'Écrou laiton T8 anti-jeu' }, price: '', tag: { en: 'X / Z axis', ar: 'المحور X / Z', fr: 'Axe X / Z' } },
    { id: 'block', cat: 'parts', img: '', name: { en: 'MGN12H carriage block', ar: 'عربة انزلاق MGN12H', fr: 'Patin MGN12H' }, price: '', tag: { en: 'Linear guide', ar: 'دليل خطي', fr: 'Guidage' } },
    { id: 'fuse', cat: 'parts', img: '', name: { en: 'Fuse T6.3 A (pack)', ar: 'فيوز T6.3A (علبة)', fr: 'Fusible T6,3 A (lot)' }, price: '', tag: { en: 'Electronics', ar: 'إلكترونيات', fr: 'Électronique' } },
    { id: 'studio', cat: 'software', img: 'img/app/cam.webp', name: { en: 'PCB Studio (Windows)', ar: 'برنامج PCB Studio (ويندوز)', fr: 'PCB Studio (Windows)' }, price: '', tag: { en: 'Included with the machine', ar: 'مرفق مع الماشينة', fr: 'Inclus avec la machine' } }
  ],
  gallery: [
    { img: 'img/detail_spindle.webp', t: { en: 'ER11 spindle over a milled panel', ar: 'مغزل ER11 فوق لوحة مفروزة', fr: 'Broche ER11 au-dessus d’un panneau gravé' } },
    { img: 'img/detail_pcb.webp', t: { en: 'Isolation milling, real NE555 board', ar: 'عزل المسارات، لوحة NE555 حقيقية', fr: 'Gravure à l’anglaise, vraie carte NE555' } },
    { img: 'img/back.webp', t: { en: 'Rear panel, exhaust fan, USB-B', ar: 'اللوح الخلفي، مروحة الشفط، USB-B', fr: 'Face arrière, extracteur, USB-B' } },
    { img: 'img/side.webp', t: { en: 'Side view', ar: 'منظر جانبي', fr: 'Vue de côté' } },
    { img: 'img/front.webp', t: { en: 'Front view', ar: 'منظر أمامي', fr: 'Vue de face' } },
    { img: 'img/top.webp', t: { en: 'Top view', ar: 'منظر علوي', fr: 'Vue de dessus' } }
  ],
  pages: {
    shipping: {
      t: { en: 'Shipping and payment', ar: 'الشحن والدفع', fr: 'Livraison et paiement' },
      b: { en: 'We deliver in Algeria. The delivery cost, time and the payment methods are confirmed in writing with your quote, before you pay anything.', ar: 'نوصل داخل الجزائر. تُؤكَّد تكلفة التوصيل ومدته وطرق الدفع كتابيًا مع عرض السعر، قبل أن تدفع أي شيء.', fr: 'Nous livrons en Algérie. Le coût, le délai et les moyens de paiement sont confirmés par écrit avec votre devis, avant tout paiement.' } },
    dealers: {
      t: { en: 'Dealers', ar: 'الموزّعون', fr: 'Revendeurs' },
      b: { en: 'Schools, fab labs and electronics shops can become AXION X1 dealers. Send us a request with the type “Dealer” and tell us about your shop or lab.', ar: 'يمكن للمدارس ومخابر التصنيع ومحلات الإلكترونيات أن تصبح موزّعًا لـ AXION X1. أرسل طلبًا من نوع «موزّع» وعرّفنا بمحلك أو مخبرك.', fr: 'Écoles, fab labs et boutiques d’électronique peuvent devenir revendeurs AXION X1. Envoyez une demande de type « Revendeur » en présentant votre activité.' } },
    terms: {
      t: { en: 'Terms and conditions', ar: 'الشروط والأحكام', fr: 'Conditions générales' },
      b: { en: 'Prices on this site are given on request. An order is final once we have confirmed the price, delivery and payment in writing. Use the machine as described in its manual: keep the emergency stop reachable and never leave it running unattended.', ar: 'الأسعار في هذا الموقع تُعطى عند الطلب. يصبح الطلب نهائيًا بعد أن نؤكد السعر والتوصيل والدفع كتابيًا. استعمل الماشينة كما يصف دليلها: اترك زر الطوارئ في متناول يدك ولا تتركها تعمل دون مراقبة.', fr: 'Les prix sont communiqués sur demande. Une commande est ferme après confirmation écrite du prix, de la livraison et du paiement. Utilisez la machine selon son manuel : arrêt d’urgence à portée de main, jamais sans surveillance.' } },
    privacy: {
      t: { en: 'Privacy policy', ar: 'سياسة الخصوصية', fr: 'Politique de confidentialité' },
      b: { en: 'We keep only what you send us: your name, contact details and message, and your email and password if you create an account. We use them to answer you and handle your order, and never sell them. Your language and cart are kept in your own browser. Ask us by email to see or delete your data.', ar: 'لا نحتفظ إلا بما ترسله لنا: اسمك ووسيلة التواصل ورسالتك، وبريدك وكلمة مرورك إذا أنشأت حسابًا. نستعملها للرد عليك ومعالجة طلبك، ولا نبيعها أبدًا. لغتك وسلتك تُحفظان في متصفحك فقط. راسلنا بالبريد لرؤية بياناتك أو حذفها.', fr: 'Nous conservons seulement ce que vous nous envoyez : nom, coordonnées, message, et e-mail et mot de passe si vous créez un compte. Ils servent à vous répondre et traiter votre commande, jamais à être vendus. Langue et panier restent dans votre navigateur. Écrivez-nous pour consulter ou supprimer vos données.' } }
  },
  promises: [
    { i: 'soft', t: { en: 'PCB Studio included', ar: 'برنامج PCB Studio مرفق', fr: 'PCB Studio inclus' } },
    { i: 'lang', t: { en: 'Support in Arabic, French, English', ar: 'دعم بالعربية والفرنسية والإنجليزية', fr: 'Assistance en arabe, français, anglais' } },
    { i: 'price', t: { en: 'Price confirmed before you pay', ar: 'السعر يُؤكَّد قبل الدفع', fr: 'Prix confirmé avant paiement' } },
    { i: 'alu', t: { en: 'Aluminium 6061-T6 frame', ar: 'هيكل ألمنيوم 6061-T6', fr: 'Bâti aluminium 6061-T6' } }
  ],
  inside: [
    { img: 'img/detail_controls.webp', t: { en: 'Control panel', ar: 'لوحة التحكم', fr: 'Panneau de commande' }, d: { en: '40 mm emergency stop, lit start and stop buttons and the probe jack, grouped within reach.', ar: 'زر طوارئ 40 مم، زرّا تشغيل وإيقاف مضيئان، ومقبس المجس، مجمّعة في متناول يدك.', fr: 'Arrêt d’urgence 40 mm, boutons marche/arrêt lumineux et prise de sonde, à portée de main.' } },
    { img: 'img/detail_wheel.webp', t: { en: 'Handwheels', ar: 'المقابض اليدوية', fr: 'Manivelles' }, d: { en: 'Move X, Y and Z by hand to set the origin, with the motors off.', ar: 'حرّك X و Y و Z يدويًا لضبط نقطة البداية والمحركات متوقفة.', fr: 'Déplacez X, Y et Z à la main pour régler l’origine, moteurs coupés.' } },
    { img: 'img/detail_spindle.webp', t: { en: 'ER11 spindle', ar: 'مغزل ER11', fr: 'Broche ER11' }, d: { en: 'RS-775 24 V spindle up to 20,000 rpm with an ER11 collet for 3.175 mm tools.', ar: 'مغزل RS-775 بجهد 24V حتى 20,000 د/د مع ماسك ER11 لأدوات 3.175 مم.', fr: 'Broche RS-775 24 V jusqu’à 20 000 tr/min, pince ER11 pour outils 3,175 mm.' } },
    { img: 'img/back.webp', t: { en: 'Rear panel', ar: 'اللوح الخلفي', fr: 'Face arrière' }, d: { en: 'USB-B to the computer, 24 V input with fuse, and an 80 mm exhaust fan for the electronics.', ar: 'منفذ USB-B للحاسوب، مدخل 24V مع فيوز، ومروحة شفط 80 مم للإلكترونيات.', fr: 'USB-B vers l’ordinateur, entrée 24 V avec fusible et extracteur 80 mm.' } }
  ],
  uses: [
    { img: 'img/board_ne555.webp', t: { en: 'Prototypes in an afternoon', ar: 'نماذج أولية في ظهيرة واحدة', fr: 'Prototypes en un après-midi' }, d: { en: 'A 55 × 40 mm NE555 board takes about 24 minutes, drilling included.', ar: 'لوحة NE555 بمقاس 55 × 40 مم تستغرق حوالي 24 دقيقة مع الثقب.', fr: 'Une carte NE555 de 55 × 40 mm prend environ 24 minutes, perçage compris.' } },
    { img: 'img/panel.webp', t: { en: 'Small batches on one panel', ar: 'دفعات صغيرة على لوح واحد', fr: 'Petites séries sur un panneau' }, d: { en: 'Place several boards on one copper sheet up to 200 × 300 mm and cut them out at the end.', ar: 'ضع عدة لوحات على لوح نحاسي واحد حتى 200 × 300 مم واقطعها في النهاية.', fr: 'Plusieurs cartes sur une plaque jusqu’à 200 × 300 mm, détourées à la fin.' } },
    { img: 'img/app/projects_ar.webp', t: { en: 'Schools and fab labs', ar: 'المدارس ومخابر التصنيع', fr: 'Écoles et fab labs' }, d: { en: 'PCB Studio speaks Arabic, French and English and guides students step by step.', ar: 'يتحدث PCB Studio العربية والفرنسية والإنجليزية ويرشد الطلبة خطوة بخطوة.', fr: 'PCB Studio parle arabe, français et anglais et guide les élèves pas à pas.' } },
    { img: 'img/app/analysis.webp', t: { en: 'Repairs and custom parts', ar: 'الإصلاح والقطع الخاصة', fr: 'Réparations et pièces sur mesure' }, d: { en: 'Import Gerber files from KiCad, EasyEDA or Altium and check them before cutting.', ar: 'استورد ملفات Gerber من KiCad أو EasyEDA أو Altium وافحصها قبل القص.', fr: 'Importez des Gerber de KiCad, EasyEDA ou Altium et vérifiez-les avant usinage.' } }
  ],
  faq: [
    { q: { en: 'Which design software can I use?', ar: 'ما برامج التصميم التي يمكنني استعمالها؟', fr: 'Quels logiciels de conception utiliser ?' },
      a: { en: 'Any program that exports Gerber RS-274X and Excellon drill files: KiCad, Altium, EasyEDA, Eagle, Proteus and others.', ar: 'أي برنامج يصدّر ملفات Gerber RS-274X وملفات ثقوب Excellon: ‏KiCad وAltium وEasyEDA وEagle وProteus وغيرها.', fr: 'Tout logiciel qui exporte du Gerber RS-274X et du perçage Excellon : KiCad, Altium, EasyEDA, Eagle, Proteus…' } },
    { q: { en: 'How thin can the tracks be?', ar: 'ما أدق مسار يمكن فرزه؟', fr: 'Quelle finesse de piste ?' },
      a: { en: 'With a 30° V-bit the cut is about 0.15 mm wide at 0.1 mm depth. PCB Studio warns you about every gap narrower than the tool before milling.', ar: 'بريشة V ‏30° يكون عرض القص حوالي 0.15 مم عند عمق 0.1 مم، ويحذّرك PCB Studio من كل فراغ أضيق من الأداة قبل الفرز.', fr: 'Avec une fraise V 30°, la coupe fait environ 0,15 mm à 0,1 mm de profondeur. PCB Studio signale chaque écart trop étroit avant l’usinage.' } },
    { q: { en: 'Can it make double-sided and 4-layer boards?', ar: 'هل تصنع لوحات ثنائية الوجه و4 طبقات؟', fr: 'Fait-elle du double face et du 4 couches ?' },
      a: { en: 'Double-sided boards are made entirely on the machine with two registration pins. Boards with inner layers are milled core by core and finished on the machine; lamination and hole plating are done outside the machine.', ar: 'اللوحات ثنائية الوجه تُصنع كاملة على الماشينة بمسماري تسجيل. أما اللوحات ذات الطبقات الداخلية فتُفرز نواة بنواة وتُكمَّل على الماشينة، بينما يتم الكبس وطلاء الثقوب خارجها.', fr: 'Le double face se fait entièrement sur la machine avec deux pions. Les cartes à couches internes sont fraisées noyau par noyau et finies sur la machine ; laminage et métallisation se font hors machine.' } },
    { q: { en: 'Does it need special drivers?', ar: 'هل تحتاج تعريفات خاصة؟', fr: 'Faut-il des pilotes ?' },
      a: { en: 'No. The controller uses the USB serial driver built into Windows 10 and 11.', ar: 'لا. لوحة التحكم تستعمل تعريف USB التسلسلي المدمج في Windows 10 و11.', fr: 'Non. Le contrôleur utilise le pilote série USB intégré à Windows 10 et 11.' } },
    { q: { en: 'What about safety?', ar: 'ماذا عن الأمان؟', fr: 'Et la sécurité ?' },
      a: { en: 'A physical emergency stop is fitted and checked before every job. PCB Studio keeps the controller’s motion queue short, so a pulled cable stops the machine quickly, and it refuses to probe until the probe circuit is proven.', ar: 'الماشينة مزوّدة بزر طوارئ فيزيائي يُفحص قبل كل مهمة. ويُبقي PCB Studio طابور الحركة قصيرًا فتتوقف الماشينة بسرعة إذا انسحب الكابل، ويرفض القياس حتى يثبت أن دارة المجس تعمل.', fr: 'Un arrêt d’urgence physique est monté et vérifié avant chaque travail. PCB Studio garde la file de mouvements courte et refuse de palper tant que le circuit de sonde n’est pas validé.' } },
    { q: { en: 'Can I try the software before buying?', ar: 'هل يمكنني تجربة البرنامج قبل الشراء؟', fr: 'Puis-je essayer le logiciel avant d’acheter ?' },
      a: { en: 'Yes. PCB Studio includes a full machine simulator and example boards, so you can run a complete job on your PC.', ar: 'نعم. يتضمن PCB Studio محاكيًا كاملًا للماشينة وأمثلة لوحات، فيمكنك تشغيل مهمة كاملة على حاسوبك.', fr: 'Oui. PCB Studio inclut un simulateur complet et des cartes d’exemple : lancez un travail complet sur votre PC.' } }
  ]
};
