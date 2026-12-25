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
    titleEn: 'Flutter Mobile Application Development',
    titleAr: 'تطوير تطبيقات الموبايل بـ Flutter',
    descEn:
      'Turn an idea into an iOS and Android app with clean architecture, offline-first caching, Arabic RTL support, and App Store / Google Play submission.',
    descAr:
      'حوّل فكرتك إلى تطبيق iOS و Android بمعمارية نظيفة، ودعم العمل دون إنترنت، ودعم العربية (RTL)، وحتى النشر على المتاجر.',
  },
  {
    titleEn: 'Application Maintenance & Improvement',
    titleAr: 'صيانة وتطوير التطبيقات الحالية',
    descEn:
      'Refactor legacy Flutter codebases, fix performance bottlenecks, upgrade dependencies, and ship new features cleanly.',
    descAr:
      'إعادة هيكلة مشاريع فلاتر الحالية، وحل مشكلات الأداء، وتحديث الحزم، وإضافة مزايا جديدة بكود منظم.',
  },
  {
    titleEn: 'API & Backend Integration',
    titleAr: 'ربط الخوادم وواجهات البرمجة',
    descEn:
      'Connect your mobile app to Firebase, Supabase, or REST APIs for authentication, real-time sync, push notifications, and cloud storage.',
    descAr:
      'ربط تطبيقك بـ Firebase أو Supabase أو واجهات REST APIs للمصادقة، والمزامنة اللحظية للبيانات، والإشعارات الفورية.',
  },
  {
    titleEn: 'AI Integration & On-Device Inference',
    titleAr: 'دمج الذكاء الاصطناعي والتشغيل المحلي',
    descEn:
      'Integrate cloud AI APIs or on-device ONNX models directly into mobile apps for fast, privacy-focused offline capabilities.',
    descAr:
      'دمج واجهات الذكاء الاصطناعي أو نماذج ONNX محلياً داخل التطبيقات لتجربة سريعة تحافظ على خصوصية المستخدم دون إنترنت.',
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
