export interface KnowledgeEntry {
  keywords: string[];
  answerEn: string;
  answerAr: string;
  action?: 'open_contact';
}

export const PORTFOLIO_KNOWLEDGE: KnowledgeEntry[] = [
  {
    keywords: ['specialize', 'speciality', 'what does', 'who is', 'background', 'about', 'role', 'تخصص', 'من هو', 'نبذة', 'خبرة'],
    answerEn:
      'Zyad Wael is a software engineer specializing in cross-platform mobile development with Flutter and Dart for iOS and Android. He focuses on Clean Architecture, offline-first SQLite persistence, on-device AI integration (ONNX), and reactive state management.',
    answerAr:
      'زياد وائل مطور برمجيات متخصص في تطوير تطبيقات الموبايل عابرة المنصات باستخدام فلاتر و Dart لنظامي iOS و Android. يركز على معمارية Clean Architecture، والتخزين المحلي عبر SQLite للعمل دون اتصال، ودمج نماذج الذكاء الاصطناعي على الأجهزة (ONNX)، وإدارة الحالة.',
  },
  {
    keywords: ['clean architecture', 'architecture', 'bloc', 'provider', 'riverpod', 'patterns', 'معمارية', 'هندسة', 'أنماط'],
    answerEn:
      'Zyad separates concerns across Domain, Data, and Presentation layers. He designs repository abstractions, decouples business logic from UI rendering, and builds modular state containers using BLoC, Provider, and Riverpod with offline-resilient caching.',
    answerAr:
      'يطبق زياد مبادئ Clean Architecture بفصل واضح بين طبقات العرض والنطاق والبيانات. يصمم تجريدات المستودعات، ويفصل منطق الأعمال عن الواجهة، ويبني إدارة حالة منظمة عبر BLoC و Provider و Riverpod مع تخزين محلي مؤقت.',
  },
  {
    keywords: ['ai', 'machine learning', 'onnx', 'model', 'shakkal', 'tashkeel', 'edge', 'ذكاء اصطناعي', 'تعلّم الآلة', 'تشكيل'],
    answerEn:
      'Zyad integrates ML directly on-device. In Tashkeel, he integrated the pretrained Shakkala v3 ONNX model via ONNX Runtime for 100% offline Arabic diacritization with zero server uploads. He also built a real-time ASL webcam detector using MediaPipe.',
    answerAr:
      'يدمج زياد نماذج الذكاء الاصطناعي مباشرة على الأجهزة. في تطبيق تشكيل (Tashkeel) دمج نموذج Shakkala v3 ONNX عبر ONNX Runtime للتشكيل الآلي الكامل دون اتصال أو رفع بيانات لخوادم خارجية، كما طوّر نظاماً للتعرف الفوري على لغة الإشارة عبر MediaPipe.',
  },
  {
    keywords: ['ufuq', 'quran', 'islamic', 'prayer', 'radio', 'athkar', 'أفق', 'قرآن', 'صلاة', 'أذكار', 'إذاعة'],
    answerEn:
      'Ufuq is a distraction-free Islamic mobile companion built by Zyad for iOS and Android. It includes offline Uthmani Quran reading, live 24/7 Cairo Quran Radio background streaming, GPS prayer times, home screen widgets, and a tactile Subha.',
    answerAr:
      'أُفُق تطبيق إسلامي هادئ بدون مشتتات طوّره زياد لنظامي iOS و Android. يضم قراءة القرآن الكريم بالرسم العثماني دون إنترنت، وبث إذاعة القرآن الكريم من القاهرة على مدار الساعة، ومواقيت الصلاة بدقة GPS، وودجات الشاشة الرئيسية، ومسبحة لمسية.',
  },
  {
    keywords: ['tashkeel', 'diacritization', 'arabic', 'shakkala', 'تشكيل', 'حركات'],
    answerEn:
      'Tashkeel is an iOS and iPadOS app built by Zyad for Arabic text diacritization. It runs completely offline on-device using the Shakkala v3 ONNX model, supporting single-tap text vocalization and .txt file import/export with local history.',
    answerAr:
      'تشكيل تطبيق لنظامي iOS و iPadOS طوّره زياد لتشكيل النصوص العربية تلقائياً. يعمل محلياً بنسبة 100% عبر نموذج Shakkala v3 ONNX، ويدعم تشكيل النصوص واستيراد وتصدير ملفات .txt مع سجل محفوظات محلي.',
  },
  {
    keywords: ['chess', 'grandmaster', 'call it', 'coin', 'waqoudi', 'amoomy', 'raval', 'rentix', 'mazadat', 'hedaya', 'cheeteh', 'servu', 'flouka', 'zeroonez', 'شطرنج', 'وقودي', 'عمومي', 'رافال', 'قرعة', 'تأجير', 'مزادات', 'هداية', 'شيتا', 'سرفيو', 'فلوكا'],
    answerEn:
      'Zyad built solo apps including Grandmaster Chess, Call It: Coin Flip & Toss, Tashkeel, and Ufuq. With the zeroOneZ engineering team, he contributed to Rentix, Mazadat, Amoomy, Hedaya, Cheeteh, Servu, Flouka, Raval, and Waqoudi.',
    answerAr:
      'طوّر زياد بشكل فردي تطبيقات مثل شطرنج الجراند ماستر، وقرعة: رمي العملة، وتشكيل، وأُفُق. كما ساهم ضمن فريق zeroOneZ في تطوير تطبيقات تأجير (Rentix)، ومزادات، وعمومي، وهداية، وشيتا، وسرفيو، وفلوكا، ورافال، ووقودي.',
  },
  {
    keywords: ['liquid', 'navbar', 'package', 'pub.dev', 'حزمة'],
    answerEn:
      'Liquid Navbar is an open-source Flutter package built by Zyad and published on pub.dev. It renders a floating navigation bar with fluid Bezier wave transitions using pure CustomPainter and zero external animation dependencies.',
    answerAr:
      'حزمة Liquid Navbar هي مكتبة فلاتر مفتوحة المصدر طوّرها زياد ونشرها على pub.dev. تقدم شريط تنقل عائماً بحركة موجية سلسة مبنية بـ CustomPainter ومنحنيات Bezier دون مكتبات خارجية.',
  },
  {
    keywords: ['boa', 'go', 'compression', 'terminal', 'cli', 'ضغط', 'طرفية'],
    answerEn:
      'Boa is an open-source Go CLI compression toolkit and archive explorer. It supports multi-threaded Zstandard and DEFLATE streaming, archive inspection without extraction, and Zip-Slip path traversal protection.',
    answerAr:
      'أداة Boa هي أداة سطر أوامر مفتوحة المصدر بلغة Go لضغط واستعراض الملفات. تدعم الضغط المتدفق متعدد الخيوط بخوارزميات Zstandard و DEFLATE، وفحص الأرشيف دون فك الضغط، والحماية من ثغرات Zip-Slip.',
  },
  {
    keywords: ['available', 'hire', 'freelance', 'contract', 'job', 'work together', 'pricing', 'quote', 'توظيف', 'عقد', 'متاح', 'عمل'],
    answerEn:
      'Zyad is available for Flutter product builds, contract roles, and mobile architecture consulting. Typical delivery timelines are 2–6 weeks. You can message him via the contact form below or email ziad.w.khedr@gmail.com.',
    answerAr:
      'زياد متاح لبناء تطبيقات فلاتر، وعقود العمل الهندسية، والاستشارات المعمارية (عادةً خلال ٢ إلى ٦ أسابيع). يمكنك مراسلته مباشرة عبر نموذج التواصل أدناه أو البريد ziad.w.khedr@gmail.com.',
    action: 'open_contact',
  },
];

export function matchPortfolioKnowledge(
  query: string,
  isArabic: boolean
): { reply: string; action?: 'open_contact' } {
  const lower = query.toLowerCase();
  const matched = PORTFOLIO_KNOWLEDGE.find((item) =>
    item.keywords.some((k) => lower.includes(k))
  );

  if (matched) {
    return {
      reply: isArabic ? matched.answerAr : matched.answerEn,
      action: matched.action,
    };
  }

  return {
    reply: isArabic
      ? 'يبني زياد تطبيقات موبايل باستخدام فلاتر و Dart مع التركيز على Clean Architecture، والتخزين المحلي بالـ SQLite، ودمج الذكاء الاصطناعي على الأجهزة (ONNX). يمكنك سؤالي عن تطبيق محدد مثل أُفُق أو تشكيل أو وقودي، أو عن توفره للعمل.'
      : 'Zyad builds cross-platform mobile apps with Flutter and Dart, focusing on Clean Architecture, offline SQLite persistence, and on-device ONNX models. Ask me about specific apps like Ufuq, Tashkeel, or Waqoudi, or about his availability.',
  };
}
