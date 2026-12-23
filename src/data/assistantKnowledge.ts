export interface KnowledgeEntry {
  keywords: string[];
  answerEn: string;
  answerAr: string;
  action?: 'open_contact';
}

export const PORTFOLIO_KNOWLEDGE: KnowledgeEntry[] = [
  {
    keywords: ['ufuq', 'quran', 'islamic', 'prayer', 'radio', 'athkar', 'أفق', 'أُفُق', 'قرآن', 'صلاة', 'أذكار', 'إذاعة'],
    answerEn:
      'Ufuq is a focused Islamic mobile companion built by Zyad for iOS and Android. It includes offline Uthmani Quran reading, live 24/7 Cairo Quran Radio background streaming, GPS prayer times, home screen widgets, and a tactile Subha.',
    answerAr:
      'أُفُق تطبيق إسلامي هادئ بدون مشتتات طوّره زياد لنظامي iOS و Android. يضم قراءة القرآن الكريم بالرسم العثماني دون إنترنت، وبث إذاعة القرآن الكريم من القاهرة على مدار الساعة، ومواقيت الصلاة بدقة GPS، وودجات الشاشة الرئيسية، ومسبحة لمسية.',
  },
  {
    keywords: ['tashkeel', 'diacritization', 'arabic', 'shakkala', 'تشكيل', 'حركات'],
    answerEn:
      'Tashkeel is an iOS and iPadOS app built by Zyad for Arabic text diacritization. It runs completely offline on device using the Shakkala v3 ONNX model, supporting quick text vocalization and .txt file import and export with local history.',
    answerAr:
      'تشكيل تطبيق لنظامي iOS و iPadOS طوّره زياد لتشكيل النصوص العربية تلقائياً. يعمل محلياً بنسبة 100% عبر نموذج Shakkala v3 ONNX، ويدعم تشكيل النصوص واستيراد وتصدير ملفات .txt مع سجل محفوظات محلي.',
  },
  {
    keywords: ['alex metro', 'metro', 'transit', 'openStreetMap', 'openstreetmap', 'مترو', 'الاسكندرية'],
    answerEn:
      'Alex Metro is an offline commuter guide built by Zyad for Alexandria Metro Phase 1, covering 20 stations along 21.7 km with schematic and OpenStreetMap views, route planning, and bilingual RTL support. It is live on the App Store with Android coming soon.',
    answerAr:
      'تطبيق مترو الإسكندرية دليل تنقل يعمل دون إنترنت للمرحلة الأولى من مترو الإسكندرية (٢٠ محطة بطول ٢١.٧ كم)، مع خرائط تخطيطية وخرائط شوارع ومخطط رحلات ودعم ثنائي اللغة، وهو متاح على App Store.',
  },
  {
    keywords: ['call it', 'coin', 'toss', 'قرعة', 'عملة'],
    answerEn:
      'Call It: Coin Flip & Toss is live on the Apple App Store (https://apps.apple.com/us/app/call-it-coin-flip-toss/id6838740640), with Google Play coming soon. It is an offline first coin flip app featuring 3D physics, haptics, CSPRNG fairness, Best of 3 and 5 modes, home screen widgets, and custom coin uploads.',
    answerAr:
      'تطبيق قرعة: رمي العملة (Call It: Coin Flip & Toss) متاح الآن على متجر Apple App Store عبر الرابط https://apps.apple.com/us/app/call-it-coin-flip-toss/id6838740640 مع نسخة Android قريباً. يعمل بالكامل دون إنترنت مع فيزياء ثلاثية الأبعاد، واستجابة لمسية، وعشوائية آمنة تشفيرياً، وودجات الشاشة الرئيسية.',
  },
  {
    keywords: ['chess', 'grandmaster', 'waqoudi', 'amoomy', 'raval', 'rentix', 'mazadat', 'hedaya', 'cheeteh', 'servu', 'flouka', 'شطرنج', 'وقودي', 'عمومي', 'رافال', 'تأجير', 'مزادات', 'هداية', 'شيتا', 'سرفيو', 'فلوكا'],
    answerEn:
      'Zyad has built and shipped mobile apps including Grandmaster Chess, Call It: Coin Flip & Toss (https://apps.apple.com/us/app/call-it-coin-flip-toss/id6838740640), Tashkeel, Ufuq, and Alex Metro, as well as client apps such as Rentix, Mazadat, Amoomy, Hedaya, Cheeteh, Servu, Flouka, Raval, and Waqoudi.',
    answerAr:
      'طوّر زياد ونشر تطبيقات موبايل تشمل شطرنج الجراند ماستر، وقرعة: رمي العملة (https://apps.apple.com/us/app/call-it-coin-flip-toss/id6838740640)، وتشكيل، وأُفُق، ومترو الإسكندرية، إلى جانب تطبيقات للعملاء مثل تأجير (Rentix)، ومزادات، وعمومي، وهداية، وشيتا، وسرفيو، وفلوكا، ورافال، ووقودي.',
  },
  {
    keywords: ['liquid', 'navbar', 'package', 'pub.dev', 'حزمة'],
    answerEn:
      'Liquid Navbar is an open source Flutter package built by Zyad and published on pub.dev. It renders a floating navigation bar with fluid Bezier wave transitions using pure CustomPainter and zero external animation dependencies.',
    answerAr:
      'حزمة Liquid Navbar هي مكتبة فلاتر مفتوحة المصدر طوّرها زياد ونشرها على pub.dev. تقدم شريط تنقل عائماً بحركة موجية سلسة مبنية بـ CustomPainter ومنحنيات Bezier دون مكتبات خارجية.',
  },
  {
    keywords: ['boa', 'go', 'compression', 'terminal', 'cli', 'ضغط', 'طرفية'],
    answerEn:
      'Boa is an open source Go CLI compression toolkit and archive explorer. It supports concurrent Zstandard and DEFLATE streaming, archive inspection without extraction, and path traversal protection.',
    answerAr:
      'أداة Boa هي أداة سطر أوامر مفتوحة المصدر بلغة Go لضغط واستعراض الملفات. تدعم الضغط المتدفق متعدد الخيوط بخوارزميات Zstandard و DEFLATE، وفحص الأرشيف دون فك الضغط، والحماية من ثغرات اختراق المسارات.',
  },
  {
    keywords: ['clean architecture', 'architecture', 'bloc', 'provider', 'riverpod', 'patterns', 'gorouter', 'معمارية', 'هندسة', 'أنماط'],
    answerEn:
      'Zyad separates concerns across Domain, Data, and Presentation layers. He designs repository abstractions, decouples business logic from UI rendering, and builds modular state containers using BLoC, Provider, and Riverpod with offline caching.',
    answerAr:
      'يطبق زياد مبادئ Clean Architecture بفصل واضح بين طبقات العرض والنطاق والبيانات. يصمم تجريدات المستودعات، ويفصل منطق الأعمال عن الواجهة، ويبني إدارة حالة منظمة عبر BLoC و Provider و Riverpod مع تخزين محلي مؤقت.',
  },
  {
    keywords: ['ai', 'machine learning', 'onnx', 'model', 'shakkal', 'edge', 'ذكاء اصطناعي', 'تعلّم الآلة', 'الذكاء الاصطناعي'],
    answerEn:
      'Zyad integrates ML directly on device. In Tashkeel, he integrated the pretrained Shakkala v3 ONNX model via ONNX Runtime for 100% offline Arabic diacritization with zero server uploads. He also built a live ASL webcam detector using MediaPipe.',
    answerAr:
      'يدمج زياد نماذج الذكاء الاصطناعي مباشرة على الأجهزة. في تطبيق تشكيل (Tashkeel) دمج نموذج Shakkala v3 ONNX عبر ONNX Runtime للتشكيل الآلي الكامل دون اتصال أو رفع بيانات لخوادم خارجية، كما طوّر نظاماً للتعرف الفوري على لغة الإشارة عبر MediaPipe.',
  },
  {
    keywords: ['stack', 'tech', 'skills', 'flutter', 'dart', 'supabase', 'firebase', 'sqlite', 'tools', 'languages', 'تقنيات', 'مهارات', 'أدوات', 'فلاتر'],
    answerEn:
      'Zyad primarily builds with Flutter, Dart, Supabase, Firebase, REST APIs, and SQLite. He also works with Python (OpenCV, MediaPipe, TensorFlow), Go CLI tools, ONNX Runtime, and Git based CI workflows.',
    answerAr:
      'يعمل زياد بشكل أساسي بتقنيات Flutter و Dart و Supabase و Firebase و REST APIs و SQLite، إلى جانب بايثون (OpenCV و MediaPipe و TensorFlow) وأدوات Go و ONNX Runtime.',
  },
  {
    keywords: ['available', 'hire', 'freelance', 'contract', 'job', 'work together', 'pricing', 'quote', 'availability', 'توظيف', 'عقد', 'متاح', 'عمل', 'جاهز', 'المشاريع المستقلة'],
    answerEn:
      'Zyad is available for Flutter product builds, contract roles, and mobile architecture consulting. Typical delivery timelines are 2 to 6 weeks. You can message him via the contact form below or email ziad.w.khedr@gmail.com.',
    answerAr:
      'زياد متاح لبناء تطبيقات فلاتر، وعقود العمل الهندسية، والاستشارات المعمارية (عادةً خلال ٢ إلى ٦ أسابيع). يمكنك مراسلته مباشرة عبر نموذج التواصل أدناه أو البريد ziad.w.khedr@gmail.com.',
    action: 'open_contact',
  },
  {
    keywords: ['contact', 'email', 'reach', 'cv', 'resume', 'alexandria', 'egypt', 'location', 'github', 'linkedin', 'تواصل', 'إيميل', 'بريد', 'سيرة', 'الإسكندرية', 'مصر'],
    answerEn:
      'Zyad is based in Alexandria, Egypt. You can reach him directly at ziad.w.khedr@gmail.com, use the contact form at the bottom of the page, or check his CV, GitHub, and LinkedIn links in the hero section.',
    answerAr:
      'يقيم زياد في الإسكندرية بمصر. يمكنك التواصل معه مباشرة عبر البريد ziad.w.khedr@gmail.com أو نموذج التواصل أسفل الصفحة، أو الاطلاع على سيرته الذاتية وحساباته في GitHub و LinkedIn.',
    action: 'open_contact',
  },
  {
    keywords: ['apps', 'projects', 'shipped', 'built', 'portfolio', 'work', 'experience', 'specialize', 'speciality', 'what does', 'who is', 'background', 'about', 'تطبيق', 'تطبيقات', 'مشاريع', 'أعمال', 'تخصص', 'من هو', 'نبذة', 'خبرة'],
    answerEn:
      'Zyad Wael is a mobile software engineer specializing in Flutter and Dart for iOS and Android. He has shipped apps including Grandmaster Chess, Call It: Coin Flip & Toss (https://apps.apple.com/us/app/call-it-coin-flip-toss/id6838740640), Tashkeel, Ufuq, and Alex Metro alongside client work and open source tools like Liquid Navbar and Boa.',
    answerAr:
      'زياد وائل مهندس برمجيات موبايل متخصص في Flutter و Dart لنظامي iOS و Android. نشر تطبيقات شطرنج الجراند ماستر وقرعة: رمي العملة (https://apps.apple.com/us/app/call-it-coin-flip-toss/id6838740640) وتشكيل وأُفُق ومترو الإسكندرية إلى جانب مشاريع العملاء وأدوات مفتوحة المصدر مثل Liquid Navbar و Boa.',
  },
];

function matchesKeyword(query: string, keyword: string): boolean {
  if (/^[a-z0-9\s]+$/i.test(keyword)) {
    const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`\\b${escaped}\\b`, 'i').test(query);
  }
  return query.toLowerCase().includes(keyword.toLowerCase());
}

export function matchInstantKnowledge(
  query: string,
  isArabic: boolean
): { reply: string; action?: 'open_contact' } | null {
  const matched = PORTFOLIO_KNOWLEDGE.find((item) =>
    item.keywords.some((k) => matchesKeyword(query, k))
  );

  if (!matched) return null;
  return {
    reply: isArabic ? matched.answerAr : matched.answerEn,
    action: matched.action,
  };
}

export function getTimeoutOrFallbackReply(
  query: string,
  isArabic: boolean,
  timedOut: boolean
): { reply: string; action?: 'open_contact' } {
  const instant = matchInstantKnowledge(query, isArabic);
  if (instant) return instant;

  return {
    reply: timedOut
      ? isArabic
        ? 'استغرق الرد وقتاً أطول من المعتاد. يمكنك سؤالي عن تطبيقات زياد أو المعمارية أو التوفر للعمل، أو مراسلته مباشرة عبر ziad.w.khedr@gmail.com.'
        : 'The live response took too long to arrive. Ask me about Zyad apps, Flutter architecture, or availability, or reach him directly at ziad.w.khedr@gmail.com.'
      : isArabic
        ? 'يبني زياد تطبيقات موبايل باستخدام فلاتر و Dart مع Clean Architecture والتخزين المحلي عبر SQLite. اسألني عن تطبيقاته مثل أُفُق أو تشكيل أو الشطرنج أو عن توفره للعمل.'
        : 'Zyad builds mobile apps with Flutter and Dart, focusing on Clean Architecture, SQLite persistence, and on device AI. Ask about Grandmaster Chess, Call It, Tashkeel, Ufuq, or availability.',
  };
}
