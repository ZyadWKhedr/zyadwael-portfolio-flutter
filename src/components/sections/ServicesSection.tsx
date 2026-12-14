import React from 'react';
import { Smartphone, Server, Cpu, Clock, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { scrollReveal } from '@/lib/animations';

export const ServicesSection: React.FC = () => {
  const { i18n } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const isRtl = i18n.language === 'ar';

  const services = [
    {
      icon: Smartphone,
      title: isRtl ? 'تطبيقات موبايل كاملة (iOS و Android)' : 'End-to-End Flutter Apps (iOS & Android)',
      desc: isRtl
        ? 'تحويل التصميمات إلى تطبيق فلاتر متكامل يدعم العربية والإنجليزية (RTL/LTR)، والعمل دون إنترنت، وحتى النشر على App Store وGoogle Play.'
        : 'Taking your product from UI design to a production Flutter app with clean RTL Arabic/English support, offline caching, and store submission.',
    },
    {
      icon: Server,
      title: isRtl ? 'الربط الخلفي وقواعد البيانات اللحظية' : 'Backend & Real-Time Integration',
      desc: isRtl
        ? 'بناء وربط الخدمات الخلفية باستخدام Firebase وSupabase وREST APIs للمصادقة، والمزامنة الفورية، والإشعارات، وإدارة البيانات.'
        : 'Connecting your app to Firebase, Supabase, and REST APIs for authentication, live data sync, push notifications, and cloud storage.',
    },
    {
      icon: Cpu,
      title: isRtl ? 'ميزات متقدمة وذكاء اصطناعي محلي' : 'On-Device AI & Native Capabilities',
      desc: isRtl
        ? 'دمج نماذج الذكاء الاصطناعي على الجهاز (ONNX)، والخرائط التفاعلية، ومسح QR، والاتصال المحلي عبر Wi-Fi أو Hotspot.'
        : 'Integrating offline ONNX models, interactive Google Maps clustering, camera/QR workflows, and local Wi-Fi or hotspot multiplayer.',
    },
  ];

  return (
    <section id="services" className="scroll-mt-20 py-14 md:py-20 border-b border-border-subtle">
      <div className="container max-w-site mx-auto px-5 sm:px-7 lg:px-10">
        <motion.div
          variants={scrollReveal}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="space-y-10 text-start"
        >
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-reading">
              <div className="type-overline text-accent font-mono mb-2.5">
                {isRtl ? 'الخدمات والتعاون' : 'SERVICES'}
              </div>
              <h2 className="type-h2 font-display text-ink mb-3 tracking-tight">
                {isRtl
                  ? 'أبني تطبيقات فلاتر من التصميم حتى النشر على المتاجر'
                  : 'I build Flutter apps from design to store release'}
              </h2>
              <p className="type-body text-ink-secondary leading-relaxed">
                {isRtl
                  ? 'متاح لمشاريع العمل الحر والعقود التقنية، مع تسليم نسخ تجريبية أسبوعية وكود منظم يسهل صيانته وتطويره.'
                  : 'Available for freelance builds and product contracts with weekly TestFlight / APK builds and clean, maintainable code.'}
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface border border-border text-xs font-mono text-ink-secondary shrink-0 self-start md:self-auto">
              <Clock className="w-3.5 h-3.5 text-accent shrink-0" />
              <span>
                {isRtl ? 'مدة التنفيذ المعتادة: ٢ إلى ٦ أسابيع' : 'Typical timeline: 2–6 weeks'}
              </span>
            </div>
          </div>

          {/* 3 Concrete Services */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="p-6 rounded-xl bg-surface border border-border space-y-3"
                >
                  <div className="w-9 h-9 rounded-md bg-elevated text-accent flex items-center justify-center border border-border-subtle">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-display font-semibold text-base text-ink">
                    {service.title}
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Direct CTA Strip */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-border-subtle text-sm">
            <p className="text-ink-secondary">
              {isRtl
                ? 'لديك فكرة تطبيق أو مشروع جاهز للتنفيذ؟'
                : 'Have an app scope or product ready to build?'}
            </p>
            <a
              href="#contact"
              className="btn-tactile touch-target inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-accent text-accent-fg hover:bg-accent-hover transition-colors self-start sm:self-auto"
            >
              <span>{isRtl ? 'ناقش مشروعك معي' : 'Discuss your project'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
