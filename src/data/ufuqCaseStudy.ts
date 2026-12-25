import {
  Bell,
  BookOpen,
  Calendar,
  Compass,
  Database,
  Heart,
  Radio,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import type { NavSectionItem } from '@/components/case-study/CaseStudyHeader';
import { getAssetUrl } from '@/lib/utils';

export const UFUQ_APP_STORE_URL = 'https://apps.apple.com/id/app/ufuq/id6821979552';
export const UFUQ_PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.ziad.ufuq';

export const UFUQ_SECTIONS: NavSectionItem[] = [
  { id: 'story', labelEn: 'Overview', labelAr: 'النظرة العامة' },
  { id: 'features', labelEn: 'Experience', labelAr: 'التجربة' },
  { id: 'worship', labelEn: 'Tasbeeh & Athkar', labelAr: 'التسبيح والأذكار' },
  { id: 'engineering', labelEn: 'Engineering', labelAr: 'البنية التقنية' },
  { id: 'download', labelEn: 'Download', labelAr: 'التحميل' },
];

export const UFUQ_DHIKR_PHRASES = [
  { ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ', en: 'SubhanAllahi wa bihamdihi' },
  { ar: 'الْحَمْدُ لِلَّهِ', en: 'Alhamdulillah' },
  { ar: 'اللَّهُ أَكْبَرُ', en: 'Allahu Akbar' },
];

export const UFUQ_EXTRA_FEATURES = [
  {
    titleEn: '24/7 Cairo Quran Radio',
    titleAr: 'إذاعة القرآن الكريم من القاهرة',
    descEn: 'Live continuous recitation stream managed with background audio playback support.',
    descAr: 'بث إذاعي مستمر للتلاوات على مدار الساعة مع دعم التشغيل المستقر في الخلفية.',
    icon: Radio,
  },
  {
    titleEn: 'Hijri Calendar',
    titleAr: 'التقويم الهجري',
    descEn: 'Clear Islamic date tracking and monthly milestones directly alongside prayer times.',
    descAr: 'متابعة دقيقة للتاريخ الهجري والمناسبات الإسلامية مباشرة مع جدول الصلوات.',
    icon: Calendar,
  },
  {
    titleEn: 'Home Screen Widgets',
    titleAr: 'ودجات الشاشة الرئيسية',
    descEn: 'Native iOS and Android home widgets surface the next prayer countdown at a glance.',
    descAr: 'ودجات مدمجة لنظامي iOS و Android تعرض العد التنازلي للصلاة القادمة فوراً.',
    icon: Smartphone,
  },
  {
    titleEn: 'Prayer & Sunnah Alerts',
    titleAr: 'تنبيهات الصلاة والأيام المباركة',
    descEn: 'Gentle local notifications for daily prayers, Monday/Thursday fasts, and White Days.',
    descAr: 'تنبيهات محلية هادئة لمواقيت الصلاة وصيام الإثنين والخميس والأيام البيض.',
    icon: Bell,
  },
  {
    titleEn: 'The 99 Names of Allah',
    titleAr: 'أسماء الله الحسنى',
    descEn: 'Reflect upon the 99 Names with clear meanings in a distraction-free reading layout.',
    descAr: 'استعراض أسماء الله الحسنى ومعانيها في تصميم قرائي هادئ خالٍ من المشتتات.',
    icon: Heart,
  },
  {
    titleEn: 'Zero Ads or Accounts',
    titleAr: 'دون إعلانات أو حسابات',
    descEn: 'No tracking SDKs, forced sign-ins, or ad banners breaking focus during worship.',
    descAr: 'خالٍ تماماً من الإعلانات أو أدوات التتبع أو إجبار المستخدم على تسجيل الدخول.',
    icon: Sparkles,
  },
];

export const UFUQ_ENGINEERING_PILLARS = [
  {
    icon: Database,
    titleEn: 'Indexed 604-Page Uthmani SQLite',
    titleAr: 'فهرسة المصحف في SQLite',
    descEn: 'Structured local SQLite tables with indexed page, Surah, and Juz lookups for instant 604-page Mushaf rendering without network calls.',
    descAr: 'هيكلة جداول SQLite محلية ومفهرسة لـ ٦٠٤ صفحات بالرسم العثماني للاستجابة الفورية والتنقل بين السور دون إنترنت.',
  },
  {
    icon: Compass,
    titleEn: 'Local Solar Math & Magnetometer Qibla',
    titleAr: 'حساب فلكي محلي واتجاه القبلة',
    descEn: 'Computes daily prayer windows astronomically on-device and calibrates device compass sensors toward the Kaaba without sending GPS coordinates.',
    descAr: 'حساب مواقيت الصلاة فلكياً على الجهاز مع قراءة حساسات البوصلة لتحديد اتجاه الكعبة دون إرسال الموقع لأي خادم.',
  },
  {
    icon: Smartphone,
    titleEn: 'Native Widget Timeline Synchronization',
    titleAr: 'مزامنة ودجات الشاشة الرئيسية',
    descEn: 'Syncs calculated prayer schedules and daily verse state from Flutter to native iOS WidgetKit and Android home widgets.',
    descAr: 'مزامنة مواقيت الصلاة والآية اليومية من فلاتر مباشرة إلى ودجات الشاشة الرئيسية في iOS و Android.',
  },
  {
    icon: BookOpen,
    titleEn: 'Resilient Background Audio Session',
    titleAr: 'بث صوتي مستقر في الخلفية',
    descEn: 'Manages audio focus and system media controls cleanly so Cairo Quran Radio streams smoothly alongside background reading.',
    descAr: 'إدارة جلسات الصوت والتحكم عبر شاشة القفل لاستمرار بث إذاعة القرآن الكريم بسلاسة أثناء استخدام الهاتف.',
  },
];

export const getUfuqModalSlides = (isRtl: boolean) => [
  {
    src: getAssetUrl('assets/images/projects/ufuq/ufuq-screen-home.webp'),
    caption: isRtl ? 'الشاشة الرئيسية لتطبيق أُفُق' : 'Ufuq Home Dashboard',
  },
  {
    src: getAssetUrl('assets/images/projects/ufuq/ufuq-screen-quran.webp'),
    caption: isRtl ? 'القرآن الكريم بالرسم العثماني' : 'Offline Uthmani Quran Reader',
  },
  {
    src: getAssetUrl('assets/images/projects/ufuq/ufuq-screen-prayer.webp'),
    caption: isRtl ? 'مواقيت الصلاة والعد التنازلي' : 'Astronomical Prayer Times',
  },
  {
    src: getAssetUrl('assets/images/projects/ufuq/ufuq-screen-qibla.webp'),
    caption: isRtl ? 'اتجاه القبلة بالبوصلة الرقمية' : 'Digital Qibla Compass',
  },
  {
    src: getAssetUrl('assets/images/projects/ufuq/ufuq-screen-tasbeeh.webp'),
    caption: isRtl ? 'المسبحة الإلكترونية' : 'Tactile Digital Tasbeeh',
  },
  {
    src: getAssetUrl('assets/images/projects/ufuq/ufuq-screen-athkar.webp'),
    caption: isRtl ? 'الأذكار اليومية من حصن المسلم' : 'Daily Athkar & Supplications',
  },
];
