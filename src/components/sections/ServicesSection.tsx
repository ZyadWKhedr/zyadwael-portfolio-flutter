import React from 'react';
import { useTranslation } from 'react-i18next';
import { RevealSection } from '@/components/ui/RevealSection';

interface ServiceItem {
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
}

const SERVICES: ServiceItem[] = [
  {
    titleEn: 'App development',
    titleAr: 'تطوير تطبيقات الموبايل',
    descEn:
      'Turn an idea into an iOS and Android app, or improve an existing product. I build cross-platform Flutter apps with clean architecture, offline-first support, and store submission.',
    descAr:
      'حوّل فكرتك إلى تطبيق iOS و Android أو طوّر منتجك الحالي. أبني تطبيقات فلاتر متعددة المنصات بمعمارية نظيفة، ودعم العمل دون إنترنت، وحتى النشر على المتاجر.',
  },
  {
    titleEn: 'Backend & API integration',
    titleAr: 'ربط الخوادم وواجهات البرمجة',
    descEn:
      'Connect your mobile app to Supabase, Firebase, or REST APIs for authentication, real-time data sync, push notifications, and cloud storage.',
    descAr:
      'ربط تطبيقك بـ Supabase أو Firebase أو واجهات REST APIs للمصادقة، والمزامنة اللحظية للبيانات، والإشعارات الفورية، والتخزين السحابي.',
  },
  {
    titleEn: 'UI Implementation from Figma',
    titleAr: 'تحويل تصاميم Figma إلى واجهات',
    descEn:
      'Turning Figma designs into clean, responsive Flutter screens with dark and light themes, smooth animations, and Arabic RTL support.',
    descAr:
      'تحويل تصاميم Figma إلى شاشات فلاتر نظيفة ومتجاوبة مع دعم الوضعين الفاتح والداكن، والأنيميشن السلس، ودعم اللغة العربية (RTL).',
  },
  {
    titleEn: 'Store Releases & Updates',
    titleAr: 'النشر والتحديثات على المتاجر',
    descEn:
      'Preparing builds for the Apple App Store and Google Play, from store metadata, screenshots, and localization to handling submissions, reviews, and updates.',
    descAr:
      'تجهيز الإصدارات لمتجري Apple App Store و Google Play، بدءاً من بيانات المتجر ولقطات الشاشة والترجمة وصولاً إلى إدارة المراجعات والتحديثات.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    titleEn: 'Understand',
    titleAr: 'الفهم',
    descEn: 'Discuss the problem, requirements, and goals.',
    descAr: 'مناقشة المشكلة والمتطلبات والأهداف بوضوح.',
  },
  {
    step: '02',
    titleEn: 'Plan',
    titleAr: 'التخطيط',
    descEn: 'Define features, architecture, and implementation.',
    descAr: 'تحديد المزايا والمعمارية وخطة التنفيذ.',
  },
  {
    step: '03',
    titleEn: 'Build',
    titleAr: 'البناء',
    descEn: 'Develop, test, and iterate.',
    descAr: 'التطوير والاختبار والتحسين المستمر.',
  },
  {
    step: '04',
    titleEn: 'Deliver',
    titleAr: 'التسليم',
    descEn: 'Deploy, publish, and provide support.',
    descAr: 'النشر على المتاجر وتقديم الدعم بعد الإطلاق.',
  },
];

export const ServicesSection: React.FC = () => {
  const { i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  return (
    <section id="services" className="scroll-mt-20 py-14 md:py-20 border-b border-border-subtle">
      <div className="container max-w-site mx-auto px-5 sm:px-7 lg:px-10">
        <RevealSection className="text-start space-y-14">
          <div>
            {/* Header */}
            <div className="max-w-reading mb-12 md:mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold font-display text-ink mb-3 tracking-tight">
                {isRtl ? 'كيف يمكنني مساعدتك' : 'How I can help you'}
              </h2>
              <p className="type-body text-ink-secondary leading-relaxed">
                {isRtl
                  ? 'هندسة تطبيقات فلاتر عملية لمنتجك أو إصدارك القادم.'
                  : 'Practical Flutter engineering for your product or next release.'}
              </p>
            </div>

            {/* 2x2 Borderless Editorial Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-10 md:gap-y-12">
              {SERVICES.map((service) => (
                <div key={service.titleEn} className="pt-6 border-t border-border-subtle">
                  <h3 className="font-display font-semibold text-lg sm:text-xl text-ink underline underline-offset-[6px] decoration-border-strong">
                    {isRtl ? service.titleAr : service.titleEn}
                  </h3>
                  <p className="mt-3.5 text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
                    {isRtl ? service.descAr : service.descEn}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 4-Step Development Process */}
          <div className="pt-10 border-t border-border-subtle">
            <div className="type-overline text-ink-muted font-mono mb-6">
              {isRtl ? 'آلية العمل' : 'DEVELOPMENT PROCESS'}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {PROCESS_STEPS.map((item) => (
                <div key={item.step} className="space-y-1.5">
                  <div className="text-xs font-mono text-ink-muted">{item.step}</div>
                  <h3 className="font-display font-semibold text-base text-ink">
                    {isRtl ? item.titleAr : item.titleEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    {isRtl ? item.descAr : item.descEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
};

export default ServicesSection;
