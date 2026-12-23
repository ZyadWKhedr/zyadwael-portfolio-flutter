import React from 'react';
import { GraduationCap, Users, Terminal, Cpu } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export const AboutSection: React.FC = () => {
  const { t, i18n } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const isRtl = i18n.language === 'ar';

  return (
    <section id="about" className="scroll-mt-20 py-14 md:py-20 border-b border-border-subtle">
      <div className="container max-w-site mx-auto px-5 sm:px-7 lg:px-10">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start text-start"
        >
          {/* Main Content Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6 max-w-reading">
            <div>
              <div className="type-overline text-ink-muted font-mono mb-2.5">
                {t('about.eyebrow', isRtl ? 'نبذة' : 'ABOUT')}
              </div>

              <h2 className="type-h2 font-display text-ink tracking-tight">
                {t('about.title', isRtl ? 'نبذة عني' : 'About me')}
              </h2>
            </div>

            <div className="space-y-3.5 type-body text-ink-secondary leading-relaxed">
              <p>
                {t('about.p1', "I'm a Data Science student and Flutter developer based in Alexandria, Egypt.")}
              </p>
              <p>
                {t('about.p2', 'I build cross-platform mobile apps for clients and publish independent tools like Ufuq, Tashkeel, and Grandmaster Chess.')}
              </p>
              <p>
                {t('about.p3', 'Alongside mobile work, I write technical articles on Flutter architecture and experiment with on-device ML and CLI tools in Go.')}
              </p>
            </div>

            {/* Education & Community — borderless with 1px top hairline dividers */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              <div className="pt-4 border-t border-border-subtle space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-ink-muted">
                  <GraduationCap className="w-4 h-4 shrink-0" />
                  <span>{t('about.educationTitle', 'Education')}</span>
                </div>
                <div className="text-sm font-semibold text-ink">
                  {t('about.educationDegree', 'Data Science Student')}
                </div>
                <div className="text-xs text-ink-secondary leading-relaxed">
                  {t('about.educationDesc', 'Focusing on statistical modeling, algorithms, and practical machine learning applications.')}
                </div>
              </div>

              <div className="pt-4 border-t border-border-subtle space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-ink-muted">
                  <Users className="w-4 h-4 shrink-0" />
                  <span>{t('about.communityTitle', 'Community Mentorship')}</span>
                </div>
                <div className="text-sm font-semibold text-ink">
                  {t('about.communityRole', 'HackerRank Campus Club')}
                </div>
                <div className="text-xs text-ink-secondary leading-relaxed">
                  {t('about.communityDesc', 'Flutter Committee mentor, sharing Clean Architecture patterns and state management practices.')}
                </div>
              </div>
            </div>
          </div>

          {/* Side Column: Focus Areas — borderless with 1px top hairline divider */}
          <div className="lg:col-span-5 pt-5 border-t border-border-subtle space-y-5">
            <div className="type-overline text-ink-muted font-mono">
              {t('about.focusTitle', isRtl ? 'التركيز الحالي' : 'Current Focus')}
            </div>

            <div className="space-y-5 text-xs">
              <div className="flex items-start gap-3">
                <Terminal className="w-4 h-4 text-ink-muted shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-ink block text-sm mb-0.5">
                    {t('about.focus1Title', 'Mobile Engineering')}
                  </span>
                  <span className="text-ink-secondary leading-relaxed">
                    {t('about.focus1Desc', 'Building production Flutter applications with Clean Architecture, dependable state handling, and offline caching.')}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Cpu className="w-4 h-4 text-ink-muted shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-ink block text-sm mb-0.5">
                    {t('about.focus2Title', 'On-Device Machine Learning')}
                  </span>
                  <span className="text-ink-secondary leading-relaxed">
                    {t('about.focus2Desc', 'Exploring lightweight model deployment with ONNX Runtime, OpenCV pipelines, and edge inference.')}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Users className="w-4 h-4 text-ink-muted shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-ink block text-sm mb-0.5">
                    {t('about.focus3Title', 'Technical Writing')}
                  </span>
                  <span className="text-ink-secondary leading-relaxed">
                    {t('about.focus3Desc', 'Writing practical notes on Flutter state management, Socket.IO, and design patterns on Medium.')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
