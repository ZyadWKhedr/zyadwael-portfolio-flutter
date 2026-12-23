export interface CommercialProjectItem {
  id: string;
  number: string;
  title: string;
  arabicTitle: string;
  categoryEn: string;
  categoryAr: string;
  descEn: string;
  descAr: string;
  contributionEn: string[];
  contributionAr: string[];
  scopeEn: string;
  scopeAr: string;
  caseStudy?: {
    problemEn: string;
    problemAr: string;
    solutionEn: string;
    solutionAr: string;
    outcomeEn: string;
    outcomeAr: string;
  };
  technologies: string[];
  icon: string;
  screenshots: string[];
  links: {
    appStore?: string;
    playStore?: string;
    productPage?: string;
  };
}

export const COMMERCIAL_PROJECTS_LIST: CommercialProjectItem[] = [
  {
    id: 'wofoodi',
    number: '01',
    title: 'Wofoodi',
    arabicTitle: 'وفودي',
    categoryEn: 'Fuel station discovery · GCC',
    categoryAr: 'استكشاف محطات الوقود · دول الخليج',
    descEn:
      'A mobile application that helps drivers discover fuel stations, compare regional prices, and explore nearby highway locations across Saudi Arabia and the GCC.',
    descAr:
      'تطبيق موبايل يساعد السائقين على اكتشاف محطات الوقود، ومقارنة الأسعار الإقليمية، واستكشاف مواقع المحطات المجاورة على الطرق السريعة.',
    contributionEn: [
      'Flutter application development across iOS and Android',
      'Interactive geospatial maps with station clustering',
      'Location-based fuel grade filtering (91, 95, Diesel)',
      'Local SQLite caching for low-connectivity desert highways',
      'REST API integration with live pricing endpoints',
    ],
    contributionAr: [
      'تطوير تطبيق فلاتر لمنصتي iOS و Android',
      'خرائط تفاعلية جغرافية مع تجميع المحطات',
      'تصفية أنواع الوقود بحسب الموقع الجغرافي (٩١، ٩٥، ديزل)',
      'تخزين محلي عبر SQLite للمناطق ضعيفة الاتصال',
      'ربط برمجيات REST API مع خوادم الأسعار اللحظية',
    ],
    scopeEn: 'Role: Sole mobile developer — Flutter UI, Google Maps clustering, SQLite offline cache, and store release.',
    scopeAr: 'الدور: مطوّر التطبيق بالكامل — واجهات فلاتر، تجميع الخرائط، التخزين المحلي، والنشر على المتاجر.',
    caseStudy: {
      problemEn:
        'Drivers on long Saudi highway stretches needed a fast way to locate nearby fuel stations and compare 91, 95, and Diesel prices even when mobile coverage drops.',
      problemAr:
        'احتاج السائقون على الطرق السريعة في السعودية إلى طريقة سريعة للعثور على أقرب محطة وقود ومقارنة أسعار بنزين ٩١ و٩٥ والديزل حتى مع ضعف الشبكة.',
      solutionEn:
        'Built the cross-platform Flutter client with clustered Google Maps markers, fuel-grade filters, and local SQLite station caching that falls back smoothly offline.',
      solutionAr:
        'طوّرت التطبيق بـ Flutter مع تجميع نقاط الخرائط عبر Google Maps، وتصفية أنواع الوقود، وتخزين بيانات المحطات محلياً عبر SQLite للعمل عند ضعف الاتصال.',
      outcomeEn:
        'Published and live on both the Apple App Store and Google Play with full Arabic RTL and English support.',
      outcomeAr:
        'منشور ويعمل حالياً على متجري App Store وGoogle Play مع دعم كامل للعربية (RTL) والإنجليزية.',
    },
    technologies: ['Flutter', 'Dart', 'Google Maps SDK', 'SQLite', 'REST APIs'],
    icon: 'assets/images/projects/wofoodi/wofoodi-icon.png',
    screenshots: [
      'assets/images/projects/wofoodi/wofoodi-screen-1.webp',
      'assets/images/projects/wofoodi/wofoodi-screen-2.webp',
    ],
    links: {
      appStore: 'https://apps.apple.com/us/app/%D9%88%D9%81%D9%88%D8%AF%D9%8A/id6751444551',
      playStore: 'https://play.google.com/store/apps/details?id=com.wofoodi.app.sa',
    },
  },
  {
    id: 'amoomy',
    number: '02',
    title: 'Amoomy',
    arabicTitle: 'عمومي - النقل الثقيل',
    categoryEn: 'Heavy transport and logistics · Saudi Arabia',
    categoryAr: 'منصة النقل الثقيل والمعدات · السعودية',
    descEn:
      'A mobile platform connecting shippers and heavy equipment haulers through multi-role booking, quotation negotiations, and fleet dispatch workflows.',
    descAr:
      'منصة موبايل تربط بين أصحاب البضائع وناقلي المعدات الثقيلة عبر طلبات الحجز المتعددة، والتفاوض على عروض الأسعار، وجدولة الشاحنات.',
    contributionEn: [
      'Multi-role application flows for clients and truck operators',
      'Service discovery across 100+ vehicle and hauling categories',
      'Real-time quotation negotiation and offer comparison',
      'Offline-safe state handling for remote transit corridors',
      'Clean Architecture with Provider state management',
    ],
    contributionAr: [
      'تدفقات مستخدم متعددة الأدوار للعملاء وأصحاب الشاحنات',
      'استعراض الخدمات عبر أكثر من 100 فئة للمعدات والنقل',
      'التفاوض اللحظي على عروض الأسعار ومقارنتها',
      'معالجة حالات انقطاع الاتصال في الطرق البرية البعيدة',
      'تطبيق Clean Architecture مع إدارة الحالة عبر Provider',
    ],
    scopeEn: 'Role: Flutter engineer — multi-role booking flows, quotation negotiation, and Firebase Auth integration.',
    scopeAr: 'الدور: مطوّر فلاتر — مسارات الحجز متعددة الأدوار، التفاوض على الأسعار، وربط Firebase Auth.',
    technologies: ['Flutter', 'Dart', 'Clean Architecture', 'Provider', 'Firebase Auth'],
    icon: 'assets/images/projects/amoomy/amoomy-icon.png',
    screenshots: [
      'assets/images/projects/amoomy/amoomy-screen-1.webp',
      'assets/images/projects/amoomy/amoomy-screen-2.webp',
      'assets/images/projects/amoomy/amoomy-screen-3.webp',
      'assets/images/projects/amoomy/amoomy-screen-4.webp',
    ],
    links: {
      appStore:
        'https://apps.apple.com/us/app/amoomy-%D8%B9%D9%85%D9%88%D9%85%D9%8A-%D8%A7%D9%84%D9%86%D9%82%D9%84-%D8%A7%D9%84%D8%AB%D9%82%D9%8A%D9%84/id6753125564',
      playStore: 'https://play.google.com/store/apps/details?id=com.zeroonez.amoomy&hl=en_GB',
    },
  },
  {
    id: 'raval',
    number: '03',
    title: 'Raval',
    arabicTitle: 'رافال',
    categoryEn: 'Fashion e-commerce',
    categoryAr: 'تطبيق تجارة إلكترونية للأزياء',
    descEn:
      'A mobile retail shopping experience engineered for rapid product exploration, reactive shopping carts, step-by-step order tracking, and friction-free checkout.',
    descAr:
      'تجربة تسوق إلكتروني متكاملة صُممت لتصفح سريع للمنتجات، وحساب تفاعلي لسلة المشتريات، وتتبع دقيق لمراحل الشحن والتوصيل.',
    contributionEn: [
      'Product catalog exploration with responsive category filtering',
      'Optimistic reactive shopping cart calculation with zero latency',
      'Granular step-by-step order dispatch timeline tracker',
      'Multi-step checkout validation and address management',
      'Progressive image disk caching maintaining <80MB heap footprint',
    ],
    contributionAr: [
      'تصفح كتالوج المنتجات وتصفية الأقسام بمرونة وسرعة',
      'حساب تفاعلي فوري لأسعار سلة التسوق دون تأخير',
      'متتبع تفصيلي لمراحل معالجة الطلب والشحن والتسليم',
      'التحقق من بيانات الدفع وإدارة العناوين بدقة',
      'تخزين ذكي للصور في الذاكرة المؤقتة لتقليل استهلاك الموارد',
    ],
    scopeEn: 'Role: Flutter engineer — product catalog, reactive cart state, checkout validation, and order tracking.',
    scopeAr: 'الدور: مطوّر فلاتر — كتالوج المنتجات، سلة المشتريات التفاعلية، التحقق من الدفع، وتتبع الطلبات.',
    technologies: ['Flutter', 'Dart', 'Clean Architecture', 'Provider', 'REST APIs'],
    icon: 'assets/images/projects/raval/raval-icon.png',
    screenshots: [
      'assets/images/projects/raval/raval-screen-1.webp',
      'assets/images/projects/raval/raval-screen-2.webp',
      'assets/images/projects/raval/raval-screen-3.webp',
    ],
    links: {
      appStore: 'https://apps.apple.com/us/app/raval/id6756228964',
      playStore: 'https://play.google.com/store/apps/details?id=com.zeroonez.raval',
    },
  },
  {
    id: 'payss',
    number: '04',
    title: 'Payss',
    arabicTitle: 'بيس',
    categoryEn: 'Merchant and loyalty platform',
    categoryAr: 'منصة الولاء والمدفوعات للتجار',
    descEn:
      'A merchant-focused mobile application supporting instant QR-based customer verification, loyalty point redemptions, and store transaction ledgers.',
    descAr:
      'تطبيق موجه للتجار وأصحاب المتاجر يدعم التحقق الفوري من العملاء عبر مسح رمز QR، وإدارة برامج الولاء ونقاط المكافآت وسجل العمليات.',
    contributionEn: [
      'Hardware-accelerated camera QR code scanner for fast customer checkout',
      'Merchant loyalty program balance management and reward redemptions',
      'Clean daily transaction ledger and counter workflow summaries',
      'Local caching for offline verification when register signals drop',
    ],
    contributionAr: [
      'مسح ضوئي فوري لرموز QR عبر الكاميرا لسرعة إتمام العمليات',
      'إدارة برامج ولاء العملاء واستبدال النقاط والمكافآت',
      'سجل مالي منظم لعمليات اليوم وملخص مبيعات الكاونتر',
      'تخزين محلي آمن للعمل على مدار اليوم دون انقطاع',
    ],
    scopeEn: 'Role: Flutter engineer — camera QR verification, loyalty points redemption, and merchant ledger UI.',
    scopeAr: 'الدور: مطوّر فلاتر — مسح رموز QR بالكاميرا، استبدال نقاط الولاء، وواجهة سجل التاجر.',
    technologies: ['Flutter', 'Dart', 'Camera / QR', 'REST APIs', 'Local Cache'],
    icon: 'assets/images/projects/payss/payss-icon.png',
    screenshots: [
      'assets/images/projects/payss/payss-screen-1.webp',
      'assets/images/projects/payss/payss-screen-2.webp',
    ],
    links: {
      appStore: 'https://apps.apple.com/eg/app/payss/id6767013931',
      playStore: 'https://play.google.com/store/apps/details?id=com.payss.app',
    },
  },
  {
    id: 'grandmaster-chess',
    number: '05',
    title: 'Grandmaster Chess',
    arabicTitle: 'شطرنج الجراند ماستر',
    categoryEn: 'Chess & strategy game · iOS & Android',
    categoryAr: 'لعبة شطرنج واستراتيجية · iOS و Android',
    descEn:
      'A cross-platform chess app featuring online multiplayer via Firebase Realtime Database, offline Hotspot/Wi-Fi local multiplayer, 12 adaptive AI opponents (200 to 2800 ELO), daily tactical puzzles, and 20 interactive opening studies.',
    descAr:
      'تطبيق شطرنج متكامل يدعم اللعب الجماعي عبر الإنترنت باستخدام Firebase Realtime Database، واللعب المحلي عبر شبكة Wi-Fi أو نقطة الاتصال، و12 مستوى للذكاء الاصطناعي (من 200 إلى 2800 ELO)، وألغازاً تكتيكية يومية، و20 دراسة تفاعلية للافتتاحيات.',
    contributionEn: [
      'Online multiplayer matchmaking and real-time move sync via Firebase Realtime Database',
      'Offline Hotspot / Wi-Fi local multiplayer with QR scanning, mDNS discovery, and Pass & Play',
      '12 adaptive AI bot tiers (200–2800 ELO) with optional localized move commentary',
      'Daily tactical puzzles, streak tracker, tactical drills, and post-game mistake review',
      '20 interactive opening walkthroughs, custom board themes, SVG piece sets, and 14 languages with RTL support',
    ],
    contributionAr: [
      'مباريات جماعية عبر الإنترنت ومزامنة لحظية للنقلات عبر Firebase Realtime Database',
      'لعب محلي دون إنترنت عبر نقطة الاتصال أو Wi-Fi باستخدام مسح QR والاكتشاف التلقائي، ووضع Pass & Play',
      '12 مستوى متدرجاً لخصوم الذكاء الاصطناعي (200–2800 ELO) مع تعليقات اختيارية على النقلات',
      'ألغاز تكتيكية يومية، ومتتبع للسلاسل، وتمارين تكتيكية، ومراجعة الأخطاء بعد المباريات',
      '20 شرحاً تفاعلياً للافتتاحيات، وثيمات مخصصة للرقعة والقطع، ودعم 14 لغة من بينها العربية بالكامل',
    ],
    scopeEn: 'Role: Creator & sole developer — game rules, AI tiers, Firebase online multiplayer, local hotspot sync, and store releases.',
    scopeAr: 'الدور: المؤسس والمطوّر بالكامل — محرك القواعد، مستويات الذكاء الاصطناعي، اللعب عبر Firebase والشبكة المحلية، والنشر.',
    technologies: ['Flutter', 'Dart', 'Firebase Realtime DB', 'Hotspot / mDNS', 'Chess AI', 'SVG'],
    icon: 'assets/images/projects/chess/chess-play-icon.webp',
    screenshots: [
      'assets/images/projects/chess/chess-play-1.webp',
      'assets/images/projects/chess/chess-play-2.webp',
      'assets/images/projects/chess/chess-play-3.webp',
      'assets/images/projects/chess/chess-play-4.webp',
      'assets/images/projects/chess/chess-play-5.webp',
      'assets/images/projects/chess/chess-play-6.webp',
      'assets/images/projects/chess/chess-play-7.webp',
      'assets/images/projects/chess/chess-play-8.webp',
    ],
    links: {
      appStore: 'https://apps.apple.com/us/app/grandmaster-chess/id6774163012',
      playStore: 'https://play.google.com/store/apps/details?id=com.zyadkhidr.grandmaster_chess',
    },
  },
  {
    id: 'ufuq',
    number: '06',
    title: 'Ufuq',
    arabicTitle: 'أُفُق',
    categoryEn: 'Islamic companion · iOS & Android',
    categoryAr: 'رفيق المسلم اليومي · iOS و Android',
    descEn:
      'An Arabic-first Islamic companion featuring offline Uthmani Quran reading, GPS solar prayer times, Hijri calendar, daily Athkar with tactile Subha, home screen widgets, and live Cairo Quran Radio.',
    descAr:
      'رفيق إسلامي هادئ يجمع قراءة القرآن الكريم بالرسم العثماني دون إنترنت، ومواقيت الصلاة الفلكية، والتقويم الهجري، والأذكار اليومية بمسبحة لمسية، وودجات الشاشة الرئيسية، وبث إذاعة القرآن الكريم من القاهرة.',
    contributionEn: [
      'Full offline Uthmani Quran reading with surah navigation and bookmarking',
      'Astronomical GPS prayer times, Hijri calendar, and fasting reminders',
      'Home screen widgets for upcoming prayer times and daily Athkar',
      'Live 24/7 background audio streaming for Cairo Quran Radio',
      'Tactile Subha counter with haptic feedback and Names of Allah',
    ],
    contributionAr: [
      'قراءة القرآن الكريم كاملاً بالرسم العثماني دون اتصال بالإنترنت',
      'مواقيت الصلاة الفلكية بدقة GPS والتقويم الهجري وتنبيهات صيام الأيام البيض',
      'ودجات الشاشة الرئيسية لمواقيت الصلاة والأذكار اليومية',
      'بث صوتي مباشر في الخلفية لإذاعة القرآن الكريم من القاهرة على مدار الساعة',
      'مسبحة رقمية بنبضات لمسية وقسم لأسماء الله الحسنى',
    ],
    scopeEn: 'Role: Creator & sole developer — Flutter UI, offline Quran database, home widgets, audio streaming, and store releases.',
    scopeAr: 'الدور: المؤسس والمطوّر بالكامل — واجهات فلاتر، قاعدة بيانات المصحف، الودجات، البث الصوتي، والنشر على المتاجر.',
    technologies: ['Flutter', 'Dart', 'SQLite', 'Home Widgets', 'Background Audio', 'GPS'],
    icon: 'assets/images/projects/ufuq/ufuq-icon.png',
    screenshots: [
      'assets/images/projects/ufuq/ufuq-appstore-1.webp',
      'assets/images/projects/ufuq/ufuq-appstore-2.webp',
      'assets/images/projects/ufuq/ufuq-appstore-3.webp',
      'assets/images/projects/ufuq/ufuq-appstore-4.webp',
      'assets/images/projects/ufuq/ufuq-appstore-5.webp',
      'assets/images/projects/ufuq/ufuq-appstore-6.webp',
      'assets/images/projects/ufuq/ufuq-appstore-7.webp',
      'assets/images/projects/ufuq/ufuq-appstore-8.webp',
      'assets/images/projects/ufuq/ufuq-appstore-9.webp',
      'assets/images/projects/ufuq/ufuq-appstore-10.webp',
    ],
    links: {
      appStore: 'https://apps.apple.com/id/app/ufuq/id6821979552',
      playStore: 'https://play.google.com/store/apps/details?id=com.ziad.ufuq',
      productPage: '/ufuq/',
    },
  },
  {
    id: 'tashkeel',
    number: '07',
    title: 'Tashkeel',
    arabicTitle: 'تَشْكِيل',
    categoryEn: 'Arabic diacritization · iOS & iPadOS',
    categoryAr: 'تشكيل النصوص العربية · iOS و iPadOS',
    descEn:
      'An iOS app that adds Arabic diacritics (Harakat) to unvocalized text completely offline. Runs the pretrained Shakkala v3 model locally via ONNX Runtime so your text never leaves your device.',
    descAr:
      'تطبيق iOS لتشكيل النصوص العربية تلقائياً دون اتصال بالإنترنت. يعتمد على نموذج Shakkala v3 عبر ONNX Runtime محلياً على جهازك دون رفع أي نصوص إلى خوادم خارجية.',
    contributionEn: [
      'On-device Arabic diacritization powered by the pretrained Shakkala v3 ONNX model',
      '100% offline processing with zero user accounts or server uploads',
      'Local history archive to revisit past vocalized passages anytime',
      'Import .txt files and copy or share vocalized text with one tap',
    ],
    contributionAr: [
      'تشكيل تلقائي للنصوص العربية محلياً على الجهاز عبر نموذج Shakkala v3 ONNX',
      'معالجة كاملة دون إنترنت ودون حسابات أو رفع بيانات للخوادم',
      'سجل محفوظات محلي لاسترجاع النصوص المشكولة السابقة في أي وقت',
      'استيراد ملفات نصية (.txt) ونسخ أو مشاركة النتيجة بضغطة واحدة',
    ],
    scopeEn: 'Role: Creator & sole developer — Flutter UI, on-device ONNX Runtime integration, .txt export, and App Store release.',
    scopeAr: 'الدور: المؤسس والمطوّر بالكامل — واجهات فلاتر، دمج ONNX Runtime محلياً، التصدير، والنشر على App Store.',
    technologies: ['Flutter', 'Dart', 'ONNX Runtime', 'Shakkala v3', 'iOS'],
    icon: 'assets/images/projects/tashkeel/tashkeel-icon.webp',
    screenshots: [
      'assets/images/projects/tashkeel/tashkeel-screen-editor.webp',
      'assets/images/projects/tashkeel/tashkeel-screen-result.webp',
      'assets/images/projects/tashkeel/tashkeel-screen-history.webp',
      'assets/images/projects/tashkeel/tashkeel-screen-settings.webp',
    ],
    links: {
      appStore: 'https://apps.apple.com/us/app/tashkeel-%D8%AA-%D8%B4-%D9%83-%D9%8A%D9%84/id6827159466',
      productPage: '/tashkeel/',
    },
  },
];
