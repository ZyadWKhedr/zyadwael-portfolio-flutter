import React from 'react';
import { Terminal, ArrowUpRight, Code2, Layers } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { scrollReveal } from '@/lib/animations';

export const ThingsIveBuilt: React.FC = () => {
  const { t, i18n } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const isRtl = i18n.language === 'ar';

  return (
    <section id="projects" className="scroll-mt-20 py-16 md:py-24 border-b border-border-subtle bg-surface/30">
      <div className="container max-w-site mx-auto px-5 sm:px-7 lg:px-10">
        {/* Section Header */}
        <motion.div
          variants={scrollReveal}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="max-w-reading mb-12 md:mb-14 text-start"
        >
          <div className="type-overline text-accent font-mono mb-2.5">
            {t('thingsIveBuilt.eyebrow', isRtl ? 'مشاريع مفتوحة المصدر' : 'OPEN SOURCE')}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-ink mb-3 tracking-tight">
            {t('thingsIveBuilt.title', isRtl ? 'أدوات وحزم مفتوحة المصدر' : 'Open-source packages & tools')}
          </h2>
          <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
            {t(
              'thingsIveBuilt.subtitle',
              isRtl
                ? 'حزم فلاتر وأدوات سطر أوامر مفتوحة المصدر متاحة على pub.dev وGitHub.'
                : 'Open-source Flutter packages and CLI tools published on pub.dev and GitHub.'
            )}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Liquid Navbar */}
          <motion.div
            variants={scrollReveal}
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-card flex flex-col justify-between space-y-6 text-start"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-accent">
                <Layers className="w-4 h-4" />
                <span>{isRtl ? 'حزمة فلاتر · PUB.DEV' : 'FLUTTER PACKAGE · PUB.DEV'}</span>
              </div>

              <h3 className="text-2xl font-bold font-display text-ink">
                Liquid Navbar
              </h3>

              <p className="text-sm text-ink-secondary leading-relaxed">
                {isRtl
                  ? 'حزمة فلاتر مفتوحة المصدر منشورة على pub.dev لشريط تنقل عائم بحركة سلسة مبنية بـ CustomPainter ومنحنيات Bezier دون مكتبات خارجية.'
                  : 'An open-source Flutter navigation bar package published on pub.dev, built with CustomPainter and Bezier curves with zero external animation dependencies.'}
              </p>

              <div className="flex flex-wrap items-center gap-1.5">
                {['Flutter', 'Dart', 'CustomPainter', 'pub.dev'].map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded text-[11px] font-mono bg-surface border border-border-subtle text-ink-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="https://pub.dev/packages/liquid_navbar"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile touch-target inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-accent text-accent-fg hover:bg-accent-hover transition-all"
              >
                <span>{isRtl ? 'عرض على pub.dev' : 'View on pub.dev'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://github.com/ZyadWKhedr/Liquid_NavBar"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile touch-target inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-border bg-surface text-ink hover:border-accent transition-all"
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </motion.div>

          {/* Boa */}
          <motion.div
            variants={scrollReveal}
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-card flex flex-col justify-between space-y-6 text-start"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-accent">
                <Terminal className="w-4 h-4" />
                <span>{isRtl ? 'أداة سطر أوامر بلغة Go' : 'OPEN SOURCE · GO CLI'}</span>
              </div>

              <h3 className="text-2xl font-bold font-display text-ink">
                Boa
              </h3>

              <p className="text-sm text-ink-secondary leading-relaxed">
                {isRtl
                  ? 'أداة سطر أوامر مفتوحة المصدر بلغة Go لضغط الملفات وفك ضغطها (Zstandard وDEFLATE)، واستعراض الأرشيف دون فك الضغط، مع حماية من ثغرات Zip-Slip.'
                  : 'An open-source Go command-line tool for compressing and inspecting archives (Zstandard and DEFLATE) without extracting them, with built-in Zip-Slip path protection.'}
              </p>

              <div className="flex flex-wrap items-center gap-1.5">
                {['Go', 'Zstandard', 'DEFLATE', 'CLI'].map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded text-[11px] font-mono bg-surface border border-border-subtle text-ink-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="https://github.com/ZyadWKhedr/Boa"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile touch-target inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-accent text-accent-fg hover:bg-accent-hover transition-all"
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>{isRtl ? 'الكود على GitHub' : 'GitHub'}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ThingsIveBuilt;
