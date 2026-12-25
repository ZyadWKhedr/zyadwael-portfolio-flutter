import type { NavSectionItem } from '@/components/case-study/CaseStudyHeader';
import { getAssetUrl } from '@/lib/utils';

export const TASHKEEL_APP_STORE_URL =
  'https://apps.apple.com/us/app/tashkeel-%D8%AA-%D8%B4-%D9%83-%D9%8A%D9%84/id6827159466';

export const TASHKEEL_SECTIONS: NavSectionItem[] = [
  { id: 'story', labelEn: 'Overview', labelAr: 'النظرة العامة' },
  { id: 'demo', labelEn: 'Interactive Demo', labelAr: 'التجربة الحية' },
  { id: 'pipeline', labelEn: 'On-Device AI', labelAr: 'النموذج المحلي' },
  { id: 'showcase', labelEn: 'Interface', labelAr: 'الواجهات' },
  { id: 'faq', labelEn: 'FAQ', labelAr: 'الأسئلة' },
];

export const TASHKEEL_DEMO_EXAMPLES = [
  {
    titleAr: 'حكمة في العلم',
    titleEn: 'Wisdom on Knowledge',
    raw: 'العلم نور والجهل ظلام، وبه ترتقي الأمم وتنهض الحضارات عبر الزمان.',
    diacritized:
      'الْعِلْمُ نُورٌ وَالْجَهْلُ ظَلَامٌ، وَبِهِ تَرْتَقِي الْأُمَمُ وَتَنْهَضُ الْحَضَارَاتُ عَبْرَ الزَّمَانِ.',
  },
  {
    titleAr: 'بلاغة وفصاحة',
    titleEn: 'Classical Eloquence',
    raw: 'إن من البيان لسحرا وإن من الشعر لحكمة.',
    diacritized: 'إِنَّ مِنَ الْبَيَانِ لَسِحْرًا وَإِنَّ مِنَ الشِّعْرِ لَحِكْمَةً.',
  },
  {
    titleAr: 'نثر حديث',
    titleEn: 'Modern Prose',
    raw: 'تطبيق تشكيل يضبط أواخر الكلمات وسياق الجملة بدقة واحترافية عالية.',
    diacritized:
      'تَطْبِيقُ تَشْكِيلٍ يَضْبِطُ أَوَاخِرَ الْكَلِمَاتِ وَسِيَاقَ الْجُمْلَةِ بِدِقَّةٍ وَاحْتِرَافِيَّةٍ عَالِيَةٍ.',
  },
];

export const TASHKEEL_PIPELINE_STAGES = [
  {
    step: '01',
    titleEn: 'Input Arabic Text',
    titleAr: 'النص العربي الأصلي',
    descEn: 'Plain Arabic pasted into the editor or imported directly from local .txt files.',
    descAr: 'نص غير مشكول يكتبه المستخدم أو يلصقه أو يستورده من ملفات .txt.',
  },
  {
    step: '02',
    titleEn: 'Dart Sequence Preprocessing',
    titleAr: 'المعالجة الأولية في Dart',
    descEn: 'Normalizes Arabic characters and maps sequences cleanly into model input tensors.',
    descAr: 'تنقية الحروف العربية وتجهيز تسلسلات المحارف قبل تمريرها للنموذج.',
  },
  {
    step: '03',
    titleEn: 'Shakkala v3 · ONNX Runtime',
    titleAr: 'نموذج Shakkala v3 عبر ONNX',
    descEn: 'Bundled neural model (~68.7MB) evaluates context locally with low iOS memory overhead.',
    descAr: 'نموذج عصبي مدمج (~68.7 ميجابايت) يعالج سياق الجملة محلياً على الجهاز.',
  },
  {
    step: '04',
    titleEn: 'Diacritized Output & Archive',
    titleAr: 'النص المشكول والسجل المحلي',
    descEn: 'Maps predicted Harakat back onto text for copying, .txt export, and sandbox history.',
    descAr: 'دمج الحركات المستنتجة مع النص الأصلي للنسخ أو التصدير أو الحفظ محلياً.',
  },
];

export const TASHKEEL_ARCHITECTURE_DECISIONS = [
  {
    titleEn: 'Embedded ~68.7MB ONNX Binary',
    titleAr: 'نموذج مدمج (~68.7MB)',
    descEn: 'Chose ONNX Runtime over remote cloud endpoints so diacritization runs with zero latency and zero server costs.',
    descAr: 'اختيار ONNX Runtime بدلاً من واجهات السحابة يمنح استجابة فورية دون شبكة أو تكاليف خوادم.',
  },
  {
    titleEn: 'Dart Tokenizer & Post-Processing',
    titleAr: 'معالجة التسلسلات في Dart',
    descEn: 'Built character-level tokenization and diacritic re-alignment directly in Dart to preserve punctuation and layout.',
    descAr: 'بناء منطق تقسيم المحارف وإعادة تركيب الحركات في Dart للحفاظ على علامات الترقيم وتنسيق الفقرات.',
  },
  {
    titleEn: 'Controlled iOS Memory Footprint',
    titleAr: 'إدارة ذاكرة iOS بكفاءة',
    descEn: 'Reuses the ONNX inference session responsibly and chunks long inputs so iPhone & iPad RAM stays bounded.',
    descAr: 'إدارة جلسة الاستدلال وتقسيم النصوص الطويلة للحفاظ على استهلاك ذاكرة مستقر على iPhone و iPad.',
  },
  {
    titleEn: 'Strict Device-Only Storage',
    titleAr: 'تخزين محلي داخل الصندوق الآمن',
    descEn: 'Zero outbound HTTP requests, zero analytics telemetry, and local archive storage strictly inside the app sandbox.',
    descAr: 'لا توجد طلبات شبكة خارجية أو تتبع، مع حفظ سجل النصوص حصراً في الذاكرة المحلية للتطبيق.',
  },
];

export const TASHKEEL_SHOWCASE_SLIDES = [
  {
    id: 'vocalized',
    tabTitleAr: 'النتيجة المشكولة',
    tabTitleEn: 'Vocalized Output',
    headlineAr: 'تشكيل كامل بالسياق وقواعد الإعراب',
    headlineEn: 'Full contextual diacritics with clean copy & export controls',
    descAr:
      'يعرض المحرر النص المشكول بعد إضافة الفتحة والضمة والكسرة والتنوين والشدة بوضوح لوني، مع نسخ فوري وحفظ ومشاركة.',
    descEn:
      'Displays fully vocalized Arabic prose with clear contrast, copy feedback, .txt sharing, and local bookmarking.',
    image: getAssetUrl('assets/images/projects/tashkeel/tashkeel-screen-history.webp'),
  },
  {
    id: 'editor',
    tabTitleAr: 'مساحة الإدخال',
    tabTitleEn: 'Clean Input Canvas',
    headlineAr: 'محرر هادئ يضع تركيزك على الكلمات فقط',
    headlineEn: 'Distraction-free editor with clipboard paste & .txt import',
    descAr:
      'اكتب أو الصق النص أو استورد ملف .txt مباشرة مع عداد لحظي للأحرف والكلمات وزر تشكيل رئيسي واضح.',
    descEn:
      'Paste from clipboard, type freely, or import up to 1MB .txt documents alongside live word and character counts.',
    image: getAssetUrl('assets/images/projects/tashkeel/tashkeel-screen-result.webp'),
  },
  {
    id: 'history',
    tabTitleAr: 'سجل المحفوظات',
    tabTitleEn: 'Local Archive',
    headlineAr: 'استرجاع فوري للنصوص السابقة على جهازك فقط',
    headlineEn: 'Browse past vocalizations stored strictly on your device',
    descAr:
      'سجل محلي يعرض طول النص وتاريخ التشكيل لتعود إلى مسوداتك في أي وقت دون إعادة معالجة.',
    descEn:
      'Timestamped local archive lets writers and students reopen earlier passages immediately without re-running inference.',
    image: getAssetUrl('assets/images/projects/tashkeel/tashkeel-screen-settings.webp'),
  },
  {
    id: 'settings',
    tabTitleAr: 'شاشة البداية',
    tabTitleEn: 'Instant Launch',
    headlineAr: 'بداية سريعة دون أي قوائم تسجيل أو تعقيد',
    headlineEn: 'Instant launch straight into diacritization with zero sign-in walls',
    descAr:
      'تصميم هادئ يدعم الوضعين الفاتح والداكن وتجربة موحدة بين iPhone و iPad بواجهة عربية أصيلة.',
    descEn:
      'Designed around focused iOS ergonomics supporting adaptive Light/Dark themes and Arabic/English layout parity.',
    image: getAssetUrl('assets/images/projects/tashkeel/tashkeel-screen-editor.webp'),
  },
];

export const TASHKEEL_FAQS = [
  {
    questionAr: 'هل يحتاج تطبيق تَشْكِيل إلى اتصال بالإنترنت؟',
    questionEn: 'Does Tashkeel require an internet connection?',
    answerAr:
      'لا، يعمل تطبيق تَشْكِيل محلياً بنسبة 100% دون الحاجة إلى شبكة الإنترنت أو باقة البيانات، حتى في وضع الطيران.',
    answerEn:
      'No. Tashkeel runs 100% offline on your device and works reliably in airplane mode or low-signal environments.',
  },
  {
    questionAr: 'ما هو نموذج الذكاء الاصطناعي المستخدم؟',
    questionEn: 'What AI model powers the diacritization?',
    answerAr:
      'يعتمد على نموذج Shakkala v3 المدرّب مسبقاً والمُشغَّل محلياً عبر ONNX Runtime لتحليل سياق الجملة نحويّاً.',
    answerEn:
      'It runs the pretrained Shakkala v3 neural model locally using ONNX Runtime inside Flutter for contextual Harakat prediction.',
  },
  {
    questionAr: 'هل يتم رفع النصوص إلى خوادم خارجية؟',
    questionEn: 'Is any text uploaded to external servers?',
    answerAr:
      'أبداً. لا يرسل التطبيق أي حرف خارج جهازك وتبقى نصوصك محفوظة في مساحة التطبيق المحلية فقط.',
    answerEn:
      'Never. There are no processing APIs or outbound text uploads—every character remains inside your iPhone or iPad sandbox.',
  },
  {
    questionAr: 'ما الأجهزة المدعومة؟',
    questionEn: 'Which devices are supported?',
    answerAr: 'يدعم أجهزة iPhone و iPad العاملة بنظام iOS 15.0 أو أحدث، دون اشتراكات أو حسابات.',
    answerEn: 'Supports iPhone and iPad running iOS 15.0 or later with zero accounts or subscriptions.',
  },
];
