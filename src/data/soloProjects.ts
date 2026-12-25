export interface FeaturedProjectItem {
  id: string;
  number: string;
  title: string;
  arabicTitle: string;
  categoryEn: string;
  categoryAr: string;
  descEn: string;
  descAr: string;
  caseStudy: {
    problemEn: string;
    problemAr: string;
    builtEn: string;
    builtAr: string;
    challengesEn: string;
    challengesAr: string;
    outcomeEn: string;
    outcomeAr: string;
  };
  technologies: string[];
  icon?: string;
  screenshots: string[];
  links: {
    appStore?: string;
    playStore?: string;
    playStoreComingSoon?: boolean;
    productPage?: string;
  };
}

export const FEATURED_PROJECTS_LIST: FeaturedProjectItem[] = [
  {
    id: 'tashkeel',
    number: '01',
    title: 'Tashkeel',
    arabicTitle: 'تَشْكِيل',
    categoryEn: 'Arabic diacritization · On-device AI · iOS & iPadOS',
    categoryAr: 'تشكيل النصوص العربية · ذكاء اصطناعي محلي · iOS و iPadOS',
    descEn:
      'An iOS app that adds Arabic diacritics (Harakat) to unvocalized text completely offline. Runs the pretrained Shakkala v3 model locally via ONNX Runtime so your text never leaves your device.',
    descAr:
      'تطبيق iOS لتشكيل النصوص العربية تلقائياً دون اتصال بالإنترنت. يعتمد على نموذج Shakkala v3 عبر ONNX Runtime محلياً على جهازك دون رفع أي نصوص إلى خوادم خارجية.',
    caseStudy: {
      problemEn:
        'Writers, students, and educators needed accurate Arabic diacritization without sending private drafts to remote cloud APIs or requiring an internet connection.',
      problemAr:
        'احتاج الكتّاب والطلاب إلى تشكيل دقيق للنصوص العربية دون إرسال مسوداتهم الخاصة إلى خوادم سحابية خارجية أو الاعتماد على الإنترنت.',
      builtEn:
        'Integrated the pretrained Shakkala v3 ONNX model via ONNX Runtime on-device, with .txt file import/export, local history, and zero accounts.',
      builtAr:
        'دمجت نموذج Shakkala v3 ONNX محلياً عبر ONNX Runtime على الجهاز مع استيراد وتصدير ملفات .txt وسجل محفوظات محلي دون حسابات.',
      challengesEn:
        'Chose ONNX Runtime over a cloud API for zero latency and complete user privacy; handled Arabic character/diacritic sequence preprocessing in Dart and kept iOS memory overhead low during inference.',
      challengesAr:
        'اخترت ONNX Runtime بدلاً من واجهات السحابة لضمان خصوصية كاملة واستجابة فورية دون شبكة، مع معالجة تسلسلات الحروف والحركات العربية في Dart وتقليل استهلاك الذاكرة على iOS.',
      outcomeEn:
        'Published on the Apple App Store for iOS and iPadOS with 100% offline execution.',
      outcomeAr:
        'منشور على متجر App Store لنظامي iOS و iPadOS مع تشغيل محلي كامل دون إنترنت.',
    },
    technologies: ['Flutter', 'Dart', 'ONNX Runtime', 'Shakkala v3', 'iOS'],
    icon: 'assets/images/projects/tashkeel/tashkeel-icon.webp',
    screenshots: [
      'assets/images/projects/tashkeel/tashkeel-screen-result.webp',
      'assets/images/projects/tashkeel/tashkeel-screen-history.webp',
      'assets/images/projects/tashkeel/tashkeel-screen-settings.webp',
      'assets/images/projects/tashkeel/tashkeel-screen-editor.webp',
    ],
    links: {
      appStore: 'https://apps.apple.com/us/app/tashkeel-%D8%AA-%D8%B4-%D9%83-%D9%8A%D9%84/id6827159466',
      productPage: '/tashkeel/',
    },
  },
  {
    id: 'grandmaster-chess',
    number: '02',
    title: 'Grandmaster Chess',
    arabicTitle: 'شطرنج الجراند ماستر',
    categoryEn: 'Chess & strategy · Multiplayer & AI · iOS & Android',
    categoryAr: 'لعبة شطرنج واستراتيجية · لعب جماعي وذكاء اصطناعي · iOS و Android',
    descEn:
      'A cross-platform chess app featuring online multiplayer via Firebase Realtime Database, offline Hotspot/Wi-Fi local multiplayer, 12 adaptive AI opponents (200 to 2800 ELO), daily tactical puzzles, and 20 interactive opening studies.',
    descAr:
      'تطبيق شطرنج متكامل يدعم اللعب الجماعي عبر الإنترنت باستخدام Firebase Realtime Database، واللعب المحلي عبر Wi-Fi أو نقطة الاتصال، و12 مستوى للذكاء الاصطناعي (من 200 إلى 2800 ELO)، وألغازاً تكتيكية يومية، و20 دراسة تفاعلية للافتتاحيات.',
    caseStudy: {
      problemEn:
        'Players wanted a distraction-free chess app that works equally well offline over local Hotspot/Wi-Fi, against scaled AI levels, and online without bloated ads.',
      problemAr:
        'احتاج اللاعبون إلى تطبيق شطرنج خالٍ من المشتتات يعمل بكفاءة دون إنترنت عبر نقطة الاتصال أو Wi-Fi، وأمام مستويات ذكاء اصطناعي متدرجة، وعبر الإنترنت.',
      builtEn:
        'Engineered full chess rules, 12 adaptive AI tiers (200–2800 ELO), Firebase Realtime DB online matchmaking, mDNS/QR local multiplayer, daily puzzles, and 14 languages with RTL.',
      builtAr:
        'بنيت محرك القواعد الكامل، و12 مستوى للذكاء الاصطناعي (200–2800 ELO)، واللعب عبر Firebase، واللعب المحلي عبر QR و mDNS، والألغاز اليومية، ودعم 14 لغة مع العربية.',
      challengesEn:
        'Synchronized low-latency move state across both Firebase Realtime Database and offline peer-to-peer Wi-Fi/Hotspot sockets while keeping AI search responsive on mobile CPUs.',
      challengesAr:
        'مزامنة حالة النقلات لحظياً سواء عبر Firebase Realtime Database أو عبر اتصالات الشبكة المحلية دون إنترنت، مع الحفاظ على سرعة استجابة محرك الشطرنج على معالجات الهواتف.',
      outcomeEn:
        'Published on both the Apple App Store and Google Play.',
      outcomeAr:
        'منشور على متجري App Store و Google Play.',
    },
    technologies: ['Flutter', 'Dart', 'Firebase Realtime DB', 'Hotspot / mDNS', 'Chess AI', 'SVG'],
    icon: 'assets/images/projects/chess/chess-play-icon.webp',
    screenshots: [
      'assets/images/projects/chess/chess-play-2.webp',
      'assets/images/projects/chess/chess-play-3.webp',
      'assets/images/projects/chess/chess-play-4.webp',
      'assets/images/projects/chess/chess-play-5.webp',
      'assets/images/projects/chess/chess-play-6.webp',
      'assets/images/projects/chess/chess-play-7.webp',
      'assets/images/projects/chess/chess-play-1.webp',
      'assets/images/projects/chess/chess-play-8.webp',
    ],
    links: {
      appStore: 'https://apps.apple.com/us/app/grandmaster-chess/id6774163012',
      playStore: 'https://play.google.com/store/apps/details?id=com.zyadkhidr.grandmaster_chess',
    },
  },
  {
    id: 'ufuq',
    number: '03',
    title: 'Ufuq',
    arabicTitle: 'أُفُق',
    categoryEn: 'Islamic companion · Offline-first · iOS & Android',
    categoryAr: 'رفيق المسلم اليومي · عمل دون إنترنت · iOS و Android',
    descEn:
      'An Arabic-first Islamic companion featuring offline Uthmani Quran reading, GPS solar prayer times, Hijri calendar, daily Athkar with tactile Subha, home screen widgets, and live Cairo Quran Radio.',
    descAr:
      'رفيق إسلامي هادئ يجمع قراءة القرآن الكريم بالرسم العثماني دون إنترنت، ومواقيت الصلاة الفلكية، والتقويم الهجري، والأذكار اليومية بمسبحة لمسية، وودجات الشاشة الرئيسية، وبث إذاعة القرآن الكريم من القاهرة.',
    caseStudy: {
      problemEn:
        'Many Islamic utility apps bundle intrusive ads and scattered tools, breaking focus during daily Quran reading and Athkar.',
      problemAr:
        'تعاني العديد من التطبيقات الإسلامية من الإعلانات المزعجة وتشتت الأدوات أثناء قراءة القرآن والأذكار اليومية.',
      builtEn:
        'Designed and built an offline Uthmani Quran reader in SQLite, astronomical GPS prayer calculations, home screen widgets, tactile Subha, and 24/7 Cairo Radio streaming.',
      builtAr:
        'صممت وبنيت قارئ مصحف بالرسم العثماني دون إنترنت عبر SQLite، وحسابات مواقيت الصلاة الفلكية، وودجات الشاشة، ومسبحة لمسية، وبث إذاعة القاهرة.',
      challengesEn:
        'Structured indexed SQLite queries for instant 604-page Uthmani Mushaf navigation, synchronized native iOS/Android home screen widgets, and kept background audio streaming stable.',
      challengesAr:
        'هيكلة استعلامات SQLite مفهرسة للتنقل الفوري بين ٦٠٤ صفحات بالرسم العثماني، ومزامنة ودجات الشاشة الرئيسية على iOS وAndroid، وضمان استقرار البث الصوتي في الخلفية.',
      outcomeEn:
        'Published on both the Apple App Store and Google Play.',
      outcomeAr:
        'منشور على متجري App Store و Google Play.',
    },
    technologies: ['Flutter', 'Dart', 'SQLite', 'Home Widgets', 'Background Audio', 'GPS'],
    icon: 'assets/images/projects/ufuq/ufuq-icon.png',
    screenshots: [
      'assets/images/projects/ufuq/ufuq-appstore-2.webp',
      'assets/images/projects/ufuq/ufuq-appstore-3.webp',
      'assets/images/projects/ufuq/ufuq-appstore-4.webp',
      'assets/images/projects/ufuq/ufuq-appstore-5.webp',
      'assets/images/projects/ufuq/ufuq-appstore-6.webp',
      'assets/images/projects/ufuq/ufuq-appstore-7.webp',
      'assets/images/projects/ufuq/ufuq-appstore-8.webp',
      'assets/images/projects/ufuq/ufuq-appstore-9.webp',
      'assets/images/projects/ufuq/ufuq-appstore-10.webp',
      'assets/images/projects/ufuq/ufuq-appstore-1.webp',
    ],
    links: {
      appStore: 'https://apps.apple.com/id/app/ufuq/id6821979552',
      playStore: 'https://play.google.com/store/apps/details?id=com.ziad.ufuq',
      productPage: '/ufuq/',
    },
  },
  {
    id: 'alex-metro',
    number: '04',
    title: 'Alex Metro',
    arabicTitle: 'مترو الإسكندرية',
    categoryEn: 'Transit & maps · iOS (Android coming soon)',
    categoryAr: 'النقل والخرائط · iOS (Android قريباً)',
    descEn:
      'An offline-first commuter guide for Alexandria Metro Phase 1, covering 20 stations along the 21.7 km Abu Qir to Misr Station line with interactive schematic and street maps, route planning, station guides, and emergency transit contacts.',
    descAr:
      'دليل تنقل يعمل دون اتصال بالإنترنت للمرحلة الأولى من مترو الإسكندرية، يغطي ٢٠ محطة على امتداد ٢١.٧ كم من أبو قير إلى محطة مصر مع خرائط تخطيطية وخرائط شوارع تفاعلية ومخطط رحلات وأرقام طوارئ النقل.',
    caseStudy: {
      problemEn:
        'Commuters needed a fast, bilingual transit companion for the upcoming Alexandria Metro line that works completely offline without accounts or clutter.',
      problemAr:
        'احتاج الركاب إلى رفيق تنقل سريع وثنائي اللغة لمشروع مترو الإسكندرية يعمل بالكامل دون إنترنت ودون حسابات أو مشتتات.',
      builtEn:
        'Engineered dual interactive schematic and OpenStreetMap street views, offline station-to-station route planning, static JSON config for future fare updates, bilingual English/Arabic RTL support, and light/dark themes.',
      builtAr:
        'طوّرت عرضين تفاعليين للمخطط التخطيطي وخريطة الشوارع عبر OpenStreetMap، وحساب المسار بين المحطات دون إنترنت، وإعدادات JSON ثابتة لتحديثات الأسعار المستقبلية، مع دعم العربية والإنجليزية والوضعين الفاتح والداكن.',
      challengesEn:
        'Combined a custom interactive schematic diagram with OpenStreetMap street tiles and built a deterministic offline graph/route calculator with clean RTL/LTR parity.',
      challengesAr:
        'دمج مخطط تفاعلي مخصص للمحطات مع خرائط الشوارع OpenStreetMap، وبناء حساب مسارات يعمل دون إنترنت مع تناسق كامل بين العربية والإنجليزية.',
      outcomeEn:
        'Accepted and live on the Apple App Store (com.alexmetro.app); Google Play release coming soon.',
      outcomeAr:
        'معتمد ومنشور على متجر App Store (com.alexmetro.app)، وإصدار Google Play قادم قريباً.',
    },
    technologies: ['Flutter', 'Dart', 'OpenStreetMap', 'Offline-First', 'Bilingual RTL', 'JSON Config'],
    icon: 'assets/images/projects/alex-metro/alex-metro-icon.jpg',
    screenshots: [
      'assets/images/projects/alex-metro/alex-metro-screen-2.jpg',
      'assets/images/projects/alex-metro/alex-metro-screen-4.jpg',
      'assets/images/projects/alex-metro/alex-metro-screen-3.jpg',
      'assets/images/projects/alex-metro/alex-metro-screen-5.jpg',
      'assets/images/projects/alex-metro/alex-metro-screen-1.jpg',
    ],
    links: {
      appStore: 'https://apps.apple.com/eg/app/alex-metro/id6842909421',
      playStoreComingSoon: true,
    },
  },
  {
    id: 'call-it',
    number: '05',
    title: 'Call It: Coin Flip & Toss',
    arabicTitle: 'قرعة: رمي العملة',
    categoryEn: 'Utility & decision making · iOS (Android coming soon)',
    categoryAr: 'الأدوات واتخاذ القرار · iOS (Android قريباً)',
    descEn:
      'An offline-first, instant-launch coin flip app built for dead zones and quick decisions. Features physics-driven flips, haptic feedback, CSPRNG fairness, Best-of-3/5 modes, home screen widgets, custom coin uploads, and zero sign-in walls.',
    descAr:
      'تطبيق رمي عملة يعمل دون اتصال بالإنترنت وبانطلاق فوري لاتخاذ القرارات السريعة. يضم فيزياء ثلاثية الأبعاد واقعية، واهتزازات لمسية، وعشوائية آمنة تشفيرياً (CSPRNG)، وأنماط الأفضل من ٣ أو ٥، وودجات الشاشة الرئيسية، ورفع عملات مخصصة دون تسجيل دخول.',
    caseStudy: {
      problemEn:
        'People needed a fast, realistic coin toss app that works completely offline in gyms, flights, and low-signal areas without forced accounts or cluttered menus.',
      problemAr:
        'احتاج المستخدمون إلى تطبيق رمي عملة سريع وواقعي يعمل بالكامل دون إنترنت في السفر والأماكن ضعيفة الشبكة دون إجبارهم على إنشاء حسابات أو قوائم معقدة.',
      builtEn:
        'Engineered realistic 3D coin physics with haptics, cryptographically secure randomness (CSPRNG), Best-of-N modes, iOS home screen widgets, custom coin image uploads unlocked via rewarded ads, and multi-language localization.',
      builtAr:
        'طوّرت فيزياء ثلاثية الأبعاد واقعية للعملة مع استجابة لمسية، وعشوائية آمنة تشفيرياً (CSPRNG)، وأنماط جولات متعددة، وودجات iOS للشاشة الرئيسية، وإمكانية رفع صور عملات مخصصة، مع دعم متعدد اللغات.',
      challengesEn:
        'Paired 3D rotation physics and haptic timing with Random.secure() (CSPRNG) so every toss feels physical while remaining cryptographically unbiased.',
      challengesAr:
        'مزامنة فيزياء الدوران ثلاثي الأبعاد والنبضات اللمسية مع العشوائية الآمنة تشفيرياً Random.secure() لتبدو كل رمية طبيعية دون أي تحيز.',
      outcomeEn:
        'Approved and live on the Apple App Store (com.ziad.toss) with zero authentication required.',
      outcomeAr:
        'معتمد ومنشور على متجر App Store (com.ziad.toss) دون الحاجة لأي تسجيل دخول.',
    },
    technologies: ['Flutter', 'Dart', 'Offline-First', 'CSPRNG', 'Widgets', 'AdMob'],
    icon: 'assets/images/projects/call-it/call-it-icon.jpg',
    screenshots: [
      'assets/images/projects/call-it/call-it-screen-1.jpg',
      'assets/images/projects/call-it/call-it-screen-2.jpg',
      'assets/images/projects/call-it/call-it-screen-3.jpg',
      'assets/images/projects/call-it/call-it-screen-4.jpg',
    ],
    links: {
      appStore: 'https://apps.apple.com/us/app/call-it-coin-flip-toss/id6838740640',
      playStoreComingSoon: true,
    },
  },
];
