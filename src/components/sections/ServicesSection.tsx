import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { scrollReveal } from '@/lib/animations';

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
    titleEn: 'Code review & architecture',
    titleAr: 'مراجعة الكود والمعمارية',
    descEn:
      'Unsure how to scale your Flutter codebase or fix state-management mess? I can review your project structure (Riverpod, GoRouter, Clean Architecture) and map out practical next steps.',
    descAr:
      'غير متأكد من كيفية توسيع قاعدة كود فلاتر أو ترتيب إدارة الحالة؟ أراجع بنية مشروعك (Riverpod و GoRouter و Clean Architecture) وأضع خطوات عملية واضحة للتطوير.',
  },
  {
    titleEn: 'Developer mentorship',
    titleAr: 'توجيه وإرشاد المطورين',
    descEn:
      'Focused Flutter guidance—from building your first production app and handling store releases to organizing clean, maintainable code.',
    descAr:
      'توجيه عملي ومكثف في فلاتر — من بناء أول تطبيق إنتاجي وإدارة النشر على المتاجر إلى كتابة كود منظم يسهل صيانته.',
  },
];

export const ServicesSection: React.FC = () => {
  const { i18n } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const isRtl = i18n.language === 'ar';

  return (
    <section id="services" className="scroll-mt-20 py-14 md:py-20 border-b border-border-subtle">
      <div className="container max-w-site mx-auto px-5 sm:px-7 lg:px-10">
        <motion.div
          variants={scrollReveal}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="text-start"
        >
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

          {/* Bottom Divider & CTA */}
          <div className="mt-12 md:mt-14 pt-8 border-t border-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-semibold text-xl sm:text-2xl text-ink tracking-tight">
                {isRtl ? 'لنتحدث عمّا تحتاجه.' : "Let's talk about what you need."}
              </h3>
              <p className="mt-1.5 text-sm text-ink-secondary leading-relaxed">
                {isRtl
                  ? 'لديك نطاق تطبيق أو منتج جاهز للتنفيذ؟ لنناقش خطوتك القادمة.'
                  : "Have an app scope or product ready to build? Let's discuss your next step."}
              </p>
            </div>

            <a
              href="#contact"
              className="btn-tactile touch-target inline-flex items-center gap-2.5 px-6 py-3 text-xs sm:text-sm font-semibold rounded-full bg-accent text-accent-fg hover:bg-accent-hover transition-colors self-start sm:self-auto shrink-0"
            >
              <span>{isRtl ? 'لنتحدث' : "Let's talk"}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
