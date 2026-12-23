import React from 'react';
import { ArrowDown, ArrowUpRight, Github, Linkedin, FileText, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import profileWebp from '@/assets/zyad-profile.webp';
import { VisitorCounter } from './VisitorCounter';

const CV_URL = 'https://drive.google.com/file/d/1ICEIF6wW4eFgZpv2FzKn0ev8zo6XWMgi/view?usp=drive_link';
const GITHUB_URL = 'https://github.com/ZyadWKhedr';
const LINKEDIN_URL = 'https://www.linkedin.com/in/zyad-wael-a9035a275/';

export const HeroSection: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  return (
    <section
      id="hero"
      className="scroll-mt-20 pt-10 pb-10 md:pt-14 md:pb-14 border-b border-border-subtle overflow-hidden"
    >
      <div className="container max-w-site mx-auto px-5 sm:px-7 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Direct Copy & CTAs (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-start text-start max-w-reading">
            <p className="text-xs font-mono uppercase tracking-wider text-ink-muted mb-3">
              {t('hero.eyebrow', isRtl ? 'زياد وائل · مهندس برمجيات' : 'ZYAD WAEL · SOFTWARE ENGINEER')}
            </p>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-bold text-ink leading-[1.15] tracking-tight mb-5">
              {t('hero.headline', isRtl ? 'أبني وأنشر تطبيقات الموبايل.' : 'I build and ship mobile apps.')}
            </h1>

            {/* Supporting Paragraph */}
            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed mb-8 max-w-xl">
              {t(
                'hero.bio',
                isRtl
                  ? 'مهندس برمجيات مقيم في الإسكندرية، مصر، متخصص في تطوير تطبيقات الموبايل باستخدام Flutter.'
                  : 'Software engineer based in Alexandria, Egypt, specializing in mobile development with Flutter.'
              )}
            </p>

            {/* Primary & Secondary Action CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <a
                href="#work"
                className="btn-tactile touch-target inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold rounded-lg bg-accent text-accent-fg hover:bg-accent-hover shadow-subtle"
              >
                <span>{t('hero.ctaWork', isRtl ? 'استعرض أعمالي' : 'Explore selected work')}</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="btn-tactile touch-target inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold rounded-lg border border-border-strong bg-surface hover:bg-surface-hover text-ink"
              >
                <span>{t('hero.ctaContact', isRtl ? 'تواصل معي' : "Let's talk")}</span>
                <ArrowUpRight className="w-4 h-4 text-ink-muted" />
              </a>
            </div>

            {/* Links Row: GitHub, LinkedIn, CV, Location & Visitor Counter */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 pt-5 border-t border-border-subtle text-xs font-medium text-ink-muted w-full">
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
                <MapPin className="w-3 h-3 text-ink-muted shrink-0" />
                <span>{t('topBar.location', isRtl ? 'الإسكندرية، مصر' : 'Alexandria, Egypt')}</span>
              </div>

              <VisitorCounter />
            </div>
          </div>

          {/* Right Column: Clean Portrait Frame (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center">
            <div className="relative w-full max-w-[300px] sm:max-w-[320px]">
              <div className="aspect-square rounded-xl overflow-hidden bg-elevated border border-border-strong relative">
                <img
                  src={profileWebp}
                  alt={isRtl ? 'صورة زياد وائل' : 'Zyad Wael portrait'}
                  width={320}
                  height={320}
                  className="w-full h-full object-cover object-top filter contrast-[1.02]"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent flex items-end p-4">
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
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
