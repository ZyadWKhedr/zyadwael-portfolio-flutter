export interface SoloProjectItem {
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
    outcomeEn: string;
    outcomeAr: string;
  };
  technologies: string[];
  icon?: string;
  screenshots: string[];
  mockType?: 'call-it';
  links: {
    appStore?: string;
    playStore?: string;
    productPage?: string;
  };
}

export const SOLO_PROJECTS_LIST: SoloProjectItem[] = [
  {
    id: 'grandmaster-chess',
    number: '01',
    title: 'Grandmaster Chess',
    arabicTitle: 'شطرنج الجراند ماستر',
    categoryEn: 'Chess & strategy · iOS & Android',
    categoryAr: 'لعبة شطرنج واستراتيجية · iOS و Android',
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
      outcomeEn:
        'Shipped solo to both the Apple App Store and Google Play.',
      outcomeAr:
        'تم تطويره ونشره بشكل فردي على متجري App Store و Google Play.',
    },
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
    id: 'call-it',
    number: '02',
    title: 'Call It: Coin Flip & Toss',
    arabicTitle: 'قرعة: رمي العملة',
    categoryEn: 'Decision utility · Flutter',
    categoryAr: 'أداة اتخاذ القرار · Flutter',
    descEn:
      'A minimalist coin-toss and quick decision app built for instant, tactile heads-or-tails calls with smooth spring physics, haptic feedback, and session flip history.',
    descAr:
      'تطبيق بسيط لرمي العملة وحسم القرارات السريعة بفيزياء حركة سلسة، ونبضات لمسية دقيقة، وسجل لنتائج الجلسة.',
    caseStudy: {
      problemEn:
        'Most coin-flip apps are cluttered with intrusive ads and sluggish UI when all you want is an instant, fair toss.',
      problemAr:
        'معظم تطبيقات رمي العملة مزدحمة بالإعلانات والواجهات البطيئة عندما تحتاج فقط إلى قرعة فورية وعادلة.',
      builtEn:
        'Built a lightweight Flutter decision utility with custom 3D flip curves, tactile haptic cues, streak tracking, and clean light/dark themes.',
      builtAr:
        'طوّرت أداة فلاتر خفيفة بحركات دوران ثلاثية الأبعاد مخصصة، وتنبيهات لمسية، وتتبع النتائج، ودعم الوضعين الفاتح والداكن.',
      outcomeEn:
        'Designed, built, and shipped solo as a fast, zero-clutter everyday utility.',
      outcomeAr:
        'تم تصميمه وبناؤه بشكل فردي كأداة سريعة وخالية من التعقيد للاستخدام اليومي.',
    },
    technologies: ['Flutter', 'Dart', 'Custom Animations', 'Haptics'],
    screenshots: [],
    mockType: 'call-it',
    links: {},
  },
  {
    id: 'tashkeel',
    number: '03',
    title: 'Tashkeel',
    arabicTitle: 'تَشْكِيل',
    categoryEn: 'Arabic diacritization · iOS & iPadOS',
    categoryAr: 'تشكيل النصوص العربية · iOS و iPadOS',
    descEn:
      'An iOS app that adds Arabic diacritics (Harakat) to unvocalized text completely offline. Runs the pretrained Shakkala v3 model locally via ONNX Runtime so your text never leaves your device.',
    descAr:
      'تطبيق iOS لتشكيل النصوص العربية تلقائياً دون اتصال بالإنترنت. يعتمد على نموذج Shakkala v3 عبر ONNX Runtime محلياً على جهازك دون رفع أي نصوص إلى خوادم خارجية.',
    caseStudy: {
      problemEn:
        'Writers, students, and educators needed accurate Arabic diacritization without sending private drafts to remote cloud servers.',
      problemAr:
        'احتاج الكتّاب والطلاب إلى تشكيل دقيق للنصوص العربية دون إرسال مسوداتهم الخاصة إلى خوادم سحابية خارجية.',
      builtEn:
        'Integrated the pretrained Shakkala v3 ONNX model via ONNX Runtime on-device with .txt file import/export, local history, and zero accounts.',
      builtAr:
        'دمجت نموذج Shakkala v3 ONNX محلياً عبر ONNX Runtime على الجهاز مع استيراد وتصدير ملفات .txt وسجل محفوظات محلي دون حسابات.',
      outcomeEn:
        'Published solo on the Apple App Store for iOS and iPadOS with 100% offline execution.',
      outcomeAr:
        'منشور بشكل فردي على متجر App Store لنظامي iOS و iPadOS بمعالجة محلية كاملة.',
    },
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
  {
    id: 'ufuq',
    number: '04',
    title: 'Ufuq',
    arabicTitle: 'أُفُق',
    categoryEn: 'Islamic companion · iOS & Android',
    categoryAr: 'رفيق المسلم اليومي · iOS و Android',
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
      outcomeEn:
        'Published solo on both the Apple App Store and Google Play.',
      outcomeAr:
        'منشور بشكل فردي على متجري App Store و Google Play.',
    },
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
];
