export interface TeamProjectItem {
  id: string;
  title: string;
  arabicTitle: string;
  categoryEn: string;
  categoryAr: string;
  descEn: string;
  descAr: string;
  contributionsEn: string[];
  contributionsAr: string[];
  technologies: string[];
  posterImage?: string;
  icon?: string;
  screenshots?: string[];
  links: {
    caseStudy?: string;
    appStore?: string;
    playStore?: string;
  };
}

export const TEAM_PROJECTS_LIST: TeamProjectItem[] = [
  {
    id: 'amoomy',
    title: 'Amoomy',
    arabicTitle: 'عمومي - النقل الثقيل',
    categoryEn: 'Heavy transport & logistics · Saudi Arabia',
    categoryAr: 'منصة النقل الثقيل والمعدات · السعودية',
    descEn:
      'A multi-role logistics platform connecting shippers and heavy haulers across 100+ vehicle categories with quotation negotiation and dispatch tracking.',
    descAr:
      'منصة نقل ثقيل تربط أصحاب الشحنات بالناقلين عبر أكثر من 100 فئة شاحنات ومعدات مع التفاوض على العروض ومتابعة النقل.',
    contributionsEn: [
      'Built multi-role client and hauler flows with Clean Architecture and Provider',
      'Implemented quotation negotiation and offline-safe state handling on transit routes',
    ],
    contributionsAr: [
      'بناء مسارات العملاء والناقلين متعددة الأدوار بـ Clean Architecture و Provider',
      'تنفيذ نظام التفاوض على عروض الأسعار ومعالجة ضعف الشبكة على الطرق السريعة',
    ],
    technologies: ['Flutter', 'Dart', 'Clean Architecture', 'Provider', 'Firebase Auth'],
    icon: 'assets/images/projects/amoomy/amoomy-icon.png',
    screenshots: [
      'assets/images/projects/amoomy/amoomy-screen-2.webp',
      'assets/images/projects/amoomy/amoomy-screen-3.webp',
      'assets/images/projects/amoomy/amoomy-screen-4.webp',
      'assets/images/projects/amoomy/amoomy-screen-1.webp',
    ],
    links: {
      appStore:
        'https://apps.apple.com/us/app/amoomy-%D8%B9%D9%85%D9%88%D9%85%D9%8A-%D8%A7%D9%84%D9%86%D9%82%D9%84-%D8%A7%D9%84%D8%AB%D9%82%D9%8A%D9%84/id6753125564',
      playStore: 'https://play.google.com/store/apps/details?id=com.zeroonez.amoomy&hl=en_GB',
      caseStudy: 'https://www.zeroonez.com/works/amoomy',
    },
  },
  {
    id: 'waqoudi',
    title: 'Waqoudi',
    arabicTitle: 'وقودي',
    categoryEn: 'Fuel station discovery · GCC',
    categoryAr: 'استكشاف محطات الوقود · دول الخليج',
    descEn:
      'A real-time fuel station discovery and regional pricing app helping drivers across Saudi Arabia and the GCC locate nearby stations.',
    descAr:
      'تطبيق لحظي لاكتشاف محطات الوقود ومقارنة الأسعار الإقليمية لمساعدة السائقين في السعودية ودول الخليج.',
    contributionsEn: [
      'Built clustered Google Maps station discovery and fuel-grade filtering (91, 95, Diesel)',
      'Implemented SQLite local caching for low-connectivity highway corridors',
    ],
    contributionsAr: [
      'تطوير خرائط Google Maps بتجميع المحطات وتصفية أنواع الوقود (٩١، ٩٥، ديزل)',
      'تنفيذ التخزين المحلي عبر SQLite للعمل في الطرق السريعة ضعيفة التغطية',
    ],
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
    id: 'raval',
    title: 'Raval',
    arabicTitle: 'رافال',
    categoryEn: 'Fashion e-commerce',
    categoryAr: 'تطبيق تجارة إلكترونية للأزياء',
    descEn:
      'A retail fashion app built for fast catalog exploration, reactive cart pricing, and step-by-step order dispatch tracking.',
    descAr:
      'تطبيق تسوق أزياء مصمم للتصفح السريع وحساب السلة التفاعلي وتتبع مراحل تجهيز وشحن الطلبات.',
    contributionsEn: [
      'Built reactive shopping cart calculations, multi-step checkout, and order timeline UI',
      'Optimized disk image caching and Clean Architecture modules with Provider',
    ],
    contributionsAr: [
      'تطوير حسابات سلة التسوق التفاعلية والدفع متعدد الخطوات وتتبع الطلب',
      'تحسين التخزين المؤقت للصور وتنظيم الكود بـ Clean Architecture و Provider',
    ],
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
      caseStudy: 'https://www.zeroonez.com/works/raval',
    },
  },
  {
    id: 'flouka',
    title: 'Flouka',
    arabicTitle: 'فلوكا',
    categoryEn: 'Multi-vendor marketplace',
    categoryAr: 'سوق إلكتروني متعدد التجار',
    descEn:
      'A multi-vendor marketplace app bringing varied sellers and product categories together with structured discovery and search.',
    descAr:
      'تطبيق سوق متعدد التجار يجمع بائعين ومنتجات متنوعة في تجربة تسوق منظمة مع بحث وتصفية سريعة.',
    contributionsEn: [
      'Developed multi-vendor category browsing, product filtering, and storefront screens',
      'Integrated multi-seller cart handling and checkout API workflows',
    ],
    contributionsAr: [
      'تطوير تصفح الأقسام وتصفية المنتجات وصفحات المتاجر متعددة البائعين',
      'ربط سلة المشتريات متعددة التجار ومسارات الدفع مع الواجهة الخلفية',
    ],
    technologies: ['Flutter', 'Dart', 'Multi-Vendor E-Commerce', 'REST APIs'],
    posterImage: 'assets/images/projects/zeroonez/flouka.webp',
    links: {
      appStore: 'https://apps.apple.com/us/app/flouka/id6792240850',
      playStore: 'https://play.google.com/store/apps/details?id=com.zeroonez.floukastore.user',
      caseStudy: 'https://www.zeroonez.com/works/flouka',
    },
  },
  {
    id: 'rentix',
    title: 'Rentix',
    arabicTitle: 'تأجير',
    categoryEn: 'Equipment & scooter rentals',
    categoryAr: 'تطبيق تأجير المعدات والسكوتر',
    descEn:
      'A rental marketplace enabling users to browse and book scooters, tools, and equipment with flexible durations and transparent pricing.',
    descAr:
      'تطبيق لتأجير المعدات والسكوتر والأدوات المختلفة بمرونة في مدة الإيجار وأسعار واضحة وتجربة حجز سهلة.',
    contributionsEn: [
      'Built Flutter rental catalog, availability windows, and booking summary screens',
      'Integrated REST APIs for order status updates and rental duration pricing',
    ],
    contributionsAr: [
      'تطوير واجهات استعراض المعدات ونوافذ التوافر وملخص الحجز بـ Flutter',
      'ربط واجهات REST APIs لحالات الطلب وحساب تسعير مدة الإيجار',
    ],
    technologies: ['Flutter', 'Dart', 'REST APIs', 'Clean Architecture'],
    posterImage: 'assets/images/projects/zeroonez/rentix.webp',
    links: {
      caseStudy: 'https://www.zeroonez.com/works/rentix',
    },
  },
  {
    id: 'mazadat',
    title: 'Mazadat',
    arabicTitle: 'مزادات',
    categoryEn: 'Online bidding & auctions',
    categoryAr: 'تطبيق المزادات الإلكترونية',
    descEn:
      'An online auction app for buying and selling pre-owned items where sellers set a starting price and buyers compete with live bids.',
    descAr:
      'تطبيق مزادات أونلاين يتيح عرض المنتجات المستعملة بسعر ابتدائي والتنافس بالمزايدة حتى الفوز بأعلى عرض.',
    contributionsEn: [
      'Implemented product listing flows, bid increments, and auction countdown states',
      'Connected mobile client to backend auction updates and user bidding history',
    ],
    contributionsAr: [
      'تنفيذ مسارات عرض المنتجات، وزيادات المزايدة، ومؤقتات انتهاء المزاد',
      'ربط التطبيق بتحديثات المزادات وسجل المزايدات للمستخدم',
    ],
    technologies: ['Flutter', 'Dart', 'Real-Time Bidding', 'REST APIs'],
    posterImage: 'assets/images/projects/zeroonez/mazadat.webp',
    links: {
      caseStudy: 'https://www.zeroonez.com/works/mazadat',
    },
  },
  {
    id: 'servu',
    title: 'Servu',
    arabicTitle: 'سرفيو',
    categoryEn: 'Home maintenance & field services',
    categoryAr: 'تطبيق صيانة المنازل والخدمات',
    descEn:
      'A home maintenance app connecting residents with vetted technicians for plumbing, electrical, and AC repair bookings.',
    descAr:
      'تطبيق صيانة منازل يربط المستخدمين بفنيين موثوقين لحجز خدمات السباكة والكهرباء والتكييف بسهولة.',
    contributionsEn: [
      'Built service category selection, booking scheduling, and technician status flows',
      'Handled request state transitions and localized Arabic/English UI components',
    ],
    contributionsAr: [
      'بناء شاشات اختيار خدمات الصيانة وجدولة الزيارات وحالة الفني',
      'إدارة حالات الطلبات ودعم واجهات العربية والإنجليزية بشكل متكامل',
    ],
    technologies: ['Flutter', 'Dart', 'Booking Flows', 'RTL / LTR'],
    posterImage: 'assets/images/projects/zeroonez/servu.webp',
    links: {
      caseStudy: 'https://www.zeroonez.com/works/servu',
    },
  },
  {
    id: 'cheeteh',
    title: 'Cheeteh',
    arabicTitle: 'شيتا',
    categoryEn: 'Restaurant digital menu & ordering',
    categoryAr: 'منيو المطاعم والطلبات السريعة',
    descEn:
      'A smart food menu and delivery application helping restaurants present dishes clearly and streamline customer ordering.',
    descAr:
      'تطبيق منيو رقمي وطلب طعام يساعد المطاعم على عرض وجباتها بشكل احترافي وتسهيل الطلب والتوصيل.',
    contributionsEn: [
      'Implemented interactive restaurant menu browsing, item modifiers, and fast carting',
      'Integrated backend endpoints for order submission and live status updates',
    ],
    contributionsAr: [
      'تطوير تصفح المنيو التفاعلي وإضافات الوجبات وسلة الطلبات السريعة',
      'ربط واجهات إرسال الطلبات ومتابعة حالتها لحظياً مع الخادم',
    ],
    technologies: ['Flutter', 'Dart', 'REST APIs', 'State Management'],
    posterImage: 'assets/images/projects/zeroonez/cheeteh.webp',
    links: {
      caseStudy: 'https://www.zeroonez.com/works/cheeteh',
    },
  },
  {
    id: 'hedaya',
    title: 'Hedaya',
    arabicTitle: 'هداية',
    categoryEn: 'Gifting & celebrations marketplace',
    categoryAr: 'تطبيق الهدايا والمناسبات',
    descEn:
      'A gifting platform for ordering cakes, flowers, balloons, and personalized gifts with scheduled occasion delivery.',
    descAr:
      'تطبيق للهدايا والمناسبات يتيح طلب الكعك والزهور والبالونات والهدايا المخصصة مع جدولة التوصيل.',
    contributionsEn: [
      'Developed customizable gift product pages, cart customization, and checkout flows',
      'Built order tracking views and scheduled delivery date/time selection',
    ],
    contributionsAr: [
      'تطوير صفحات تخصيص الهدايا وسلة المشتريات وخطوات إتمام الطلب',
      'بناء واجهات تتبع التوصيل واختيار مواعيد التسليم المجدولة',
    ],
    technologies: ['Flutter', 'Dart', 'REST APIs', 'Order Tracking'],
    posterImage: 'assets/images/projects/zeroonez/hedaya.webp',
    links: {
      caseStudy: 'https://www.zeroonez.com/works/hedaya',
    },
  },
];
