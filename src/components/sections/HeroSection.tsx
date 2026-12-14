import React from 'react';
import { ArrowDown, ArrowUpRight, Github, Linkedin, FileText, MapPin } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import profileWebp from '@/assets/zyad-profile.webp';
import { staggerContainer, staggerItem } from '@/lib/animations';

const CV_URL = 'https://drive.google.com/file/d/1ICEIF6wW4eFgZpv2FzKn0ev8zo6XWMgi/view?usp=drive_link';
const GITHUB_URL = 'https://github.com/ZyadWKhedr';
const LINKEDIN_URL = 'https://www.linkedin.com/in/zyad-wael-a9035a275/';

export const HeroSection: React.FC = () => {
  const { t, i18n } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const isRtl = i18n.language === 'ar';

  return (
    <section
      id="hero"
      className="scroll-mt-20 pt-10 pb-12 md:pt-16 md:pb-20 border-b border-border-subtle overflow-hidden"
    >
      <div className="container max-w-site mx-auto px-5 sm:px-7 lg:px-10">
        <motion.div
          variants={staggerContainer}
          initial={shouldReduceMotion ? 'visible' : 'hidden'}
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
        >
          {/* Left Column: Direct Copy & CTAs (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-start text-start max-w-reading">
            <motion.p
              variants={staggerItem}
              className="text-xs font-mono uppercase tracking-wider text-accent mb-3"
            >
              {isRtl ? 'زياد وائل · مطوّر تطبيقات موبايل' : 'ZYAD WAEL · MOBILE ENGINEER'}
            </motion.p>

            {/* Main Headline */}
            <motion.h1
              variants={staggerItem}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-bold text-ink leading-[1.15] tracking-tight mb-5"
            >
              {isRtl
                ? 'مطوّر تطبيقات فلاتر في الإسكندرية.'
                : 'Flutter developer in Alexandria.'}
            </motion.h1>

            {/* Supporting Paragraph */}
            <motion.p
              variants={staggerItem}
              className="text-base sm:text-lg text-ink-secondary leading-relaxed mb-8 max-w-xl"
            >
              {isRtl
                ? 'نشرت سبعة تطبيقات على App Store وGoogle Play، من تطبيق للبحث عن محطات الوقود وأسعارها، إلى منصة للنقل الثقيل، وتطبيق لولاء العملاء والتجار.'
                : "I've published seven apps on the App Store and Google Play, from a fuel-price finder to a trucking marketplace and a merchant loyalty app."}
            </motion.p>

            {/* Primary & Secondary Action CTAs */}
            <motion.div variants={staggerItem} className="flex flex-wrap items-center gap-3.5 mb-8">
              <a
                href="#work"
                className="btn-tactile touch-target inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold rounded-lg bg-accent text-accent-fg hover:bg-accent-hover transition-all shadow-subtle"
              >
                <span>{t('hero.ctaWork', isRtl ? 'استعرض أعمالي' : 'Explore selected work')}</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="btn-tactile touch-target inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold rounded-lg border border-border-strong bg-surface hover:bg-surface-hover text-ink transition-all"
              >
                <span>{t('hero.ctaContact', isRtl ? 'تواصل معي' : "Let's talk")}</span>
                <ArrowUpRight className="w-4 h-4 text-ink-muted" />
              </a>
            </motion.div>

            {/* Links Row: GitHub, LinkedIn, CV, Location */}
            <motion.div
              variants={staggerItem}
              className="flex flex-wrap items-center gap-4 pt-5 border-t border-border-subtle text-xs font-medium text-ink-muted w-full"
            >
              <div className="flex items-center gap-3">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ink hover:underline transition-colors inline-flex items-center gap-1.5"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>{t('hero.github', 'GitHub')}</span>
                </a>
                <span className="text-border-subtle">·</span>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ink hover:underline transition-colors inline-flex items-center gap-1.5"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>{t('hero.linkedin', 'LinkedIn')}</span>
                </a>
                <span className="text-border-subtle">·</span>
                <a
                  href={CV_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ink hover:underline transition-colors inline-flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{t('hero.cv', isRtl ? 'السيرة الذاتية' : 'Download CV')}</span>
                </a>
              </div>

              <span className="text-border-subtle hidden sm:inline">|</span>

              <div className="flex items-center gap-1.5 text-ink-muted font-mono text-[11px]">
                <MapPin className="w-3 h-3 text-accent shrink-0" />
                <span>{t('topBar.location', isRtl ? 'الإسكندرية، مصر' : 'Alexandria, Egypt')}</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Clean Portrait Card (5 cols) */}
          <motion.div
            variants={staggerItem}
            className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center"
          >
            <div className="relative w-full max-w-[300px] sm:max-w-[320px]">
              <div className="relative rounded-2xl p-2 bg-surface border border-border shadow-card overflow-hidden group">
                <div className="aspect-square rounded-xl overflow-hidden bg-elevated relative">
                  <img
                    src={profileWebp}
                    alt={isRtl ? 'صورة زياد وائل' : 'Zyad Wael portrait'}
                    width={320}
                    height={320}
                    className="w-full h-full object-cover object-top filter contrast-[1.02] group-hover:scale-102 transition-transform duration-500"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-4">
                    <div className="text-start">
                      <span className="text-white font-semibold text-sm block">
                        {isRtl ? 'زياد وائل' : 'Zyad Wael'}
                      </span>
                      <span className="text-white/80 text-xs font-mono">
                        {isRtl ? 'الإسكندرية، مصر' : 'Alexandria, Egypt'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
