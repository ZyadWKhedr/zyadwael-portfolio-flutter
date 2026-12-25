import React, { Suspense, lazy, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowUpRight, FileText, Github, Linkedin, Loader2, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import profileWebp from '@/assets/zyad-profile.webp';
import { PhoneFrame } from '@/components/showcase/PhoneFrame';
import { PhoneHomeScreen, type MiniAppId } from '@/components/showcase/PhoneHomeScreen';
import { VisitorCounter } from './VisitorCounter';

const CallItDemo = lazy(() => import('@/components/showcase/CallItDemo'));
const TashkeelDemo = lazy(() => import('@/components/showcase/TashkeelDemo'));
const TicTacToeDemo = lazy(() => import('@/components/showcase/TicTacToeDemo'));
const ChessDemo = lazy(() => import('@/components/showcase/ChessDemo'));
const AlexMetroDemo = lazy(() => import('@/components/showcase/AlexMetroDemo'));
const CvAppDemo = lazy(() => import('@/components/showcase/CvAppDemo'));
const Connect4Demo = lazy(() => import('@/components/showcase/Connect4Demo'));
const MemoryMatchDemo = lazy(() => import('@/components/showcase/MemoryMatchDemo'));
const AirHockeyDemo = lazy(() => import('@/components/showcase/AirHockeyDemo'));
const FlappyDemo = lazy(() => import('@/components/showcase/FlappyDemo'));
const SnakeDemo = lazy(() => import('@/components/showcase/SnakeDemo'));
const GamesAnalyticsDemo = lazy(() => import('@/components/showcase/GamesAnalyticsDemo'));
const UfuqDemo = lazy(() => import('@/components/showcase/UfuqDemo'));
const ReactionTimeDemo = lazy(() => import('@/components/showcase/ReactionTimeDemo'));

const CV_URL = 'https://drive.google.com/file/d/1ICEIF6wW4eFgZpv2FzKn0ev8zo6XWMgi/view?usp=drive_link';
const GITHUB_URL = 'https://github.com/ZyadWKhedr';
const LINKEDIN_URL = 'https://www.linkedin.com/in/zyad-wael-a9035a275/';

export const HeroSection: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const [activeApp, setActiveApp] = useState<MiniAppId | null>(null);
  const [chessDarkMode, setChessDarkMode] = useState(false);

  const closeApp = () => setActiveApp(null);

  const navigateToProjects = () => {
    setActiveApp(null);
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };

  const homeIndicatorTone: 'light' | 'dark' | 'auto' = (() => {
    if (
      activeApp === null ||
      activeApp === 'call-it' ||
      activeApp === 'reaction' ||
      activeApp === 'connect4' ||
      activeApp === 'match' ||
      activeApp === 'air-hockey' ||
      activeApp === 'flappy' ||
      activeApp === 'snake' ||
      activeApp === 'stats'
    ) {
      return 'light';
    }
    if (activeApp === 'tashkeel' || activeApp === 'ufuq') return 'dark';
    if (activeApp === 'chess') return chessDarkMode ? 'light' : 'dark';
    return 'auto';
  })();

  return (
    <section
      id="hero"
      className="scroll-mt-20 pt-10 pb-14 md:pt-14 md:pb-20 border-b border-border-subtle overflow-hidden"
    >
      <div className="container max-w-site mx-auto px-5 sm:px-7 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Introduction, CTAs, Links & Live Scoreboard (6 cols) */}
          <div className="lg:col-span-6 flex flex-col items-start text-start max-w-reading">
            {/* Compact Avatar + Intro Line */}
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-border-strong bg-elevated shrink-0">
                <img
                  src={profileWebp}
                  alt={isRtl ? 'صورة زياد وائل' : 'Zyad Wael portrait'}
                  width={48}
                  height={48}
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">
                  {isRtl ? 'أهلاً، أنا زياد وائل.' : "Hi, I'm Zyad Wael."}
                </p>
                <div className="flex items-center gap-1.5 text-ink-muted font-mono text-[11px]">
                  <MapPin className="w-3 h-3 shrink-0" />
                  <span>{t('topBar.location', isRtl ? 'الإسكندرية، مصر' : 'Alexandria, Egypt')}</span>
                </div>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-ink leading-[1.14] tracking-tight mb-4">
              {isRtl
                ? 'مطوّر فلاتر ومهندس برمجيات.'
                : 'Flutter Developer & Software Engineer.'}
            </h1>

            {/* Supporting Value Proposition */}
            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed mb-7 max-w-xl">
              {isRtl
                ? 'أبني تطبيقات الموبايل والحلول البرمجية، مع التركيز على المعمارية النظيفة، وتجربة المستخدم المدروسة، ودمج الذكاء الاصطناعي عملياً.'
                : 'I build mobile applications and software solutions, focusing on clean architecture, thoughtful user experiences, and practical AI integration.'}
            </p>

            {/* Primary & Secondary Action CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 mb-7">
              <a
                href="#work"
                className="btn-tactile touch-target inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold rounded-lg bg-accent text-accent-fg hover:bg-accent-hover shadow-subtle"
              >
                <span>{isRtl ? 'استعرض المشاريع' : 'View Projects'}</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="btn-tactile touch-target inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold rounded-lg border border-border-strong bg-surface hover:bg-surface-hover text-ink"
              >
                <span>{isRtl ? 'لنعمل معاً' : "Let's Work Together"}</span>
                <ArrowUpRight className="w-4 h-4 text-ink-muted" />
              </a>
            </div>

            {/* Links Row: GitHub, LinkedIn, CV & Visitor Counter */}
            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 pt-4 border-t border-border-subtle text-xs font-medium text-ink-muted w-full">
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

              <VisitorCounter />
            </div>

            {activeApp && (
              <div className="pt-3">
                <button
                  type="button"
                  onClick={closeApp}
                  className="btn-tactile touch-target inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border-strong bg-surface hover:bg-elevated text-xs font-semibold text-ink transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
                  <span>{isRtl ? 'العودة إلى الشاشة الرئيسية' : 'Back to Home Screen'}</span>
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Interactive iPhone Preview (6 cols) */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-end justify-center">
            <PhoneFrame
              hasOpenApp={activeApp !== null}
              homeIndicatorTone={homeIndicatorTone}
              isRtl={isRtl}
              onHomePress={closeApp}
            >
              {activeApp === null ? (
                <div key="home" className="flex-1 flex flex-col pb-5 ios-home-enter">
                  <PhoneHomeScreen isRtl={isRtl} onOpenApp={setActiveApp} />
                </div>
              ) : (
                <div key={activeApp} className="flex-1 flex flex-col min-h-0 ios-app-enter">
                  <Suspense
                    fallback={
                      <div className="flex-1 flex items-center justify-center bg-canvas text-ink-muted">
                        <Loader2 className="w-5 h-5 animate-spin" />
                      </div>
                    }
                  >
                    {activeApp === 'call-it' && <CallItDemo isRtl={isRtl} onBack={closeApp} />}
                    {activeApp === 'tashkeel' && <TashkeelDemo isRtl={isRtl} onBack={closeApp} />}
                    {activeApp === 'xo' && (
                      <TicTacToeDemo isRtl={isRtl} onBack={closeApp} onNavigateGames={navigateToProjects} />
                    )}
                    {activeApp === 'chess' && (
                      <ChessDemo
                        isRtl={isRtl}
                        darkMode={chessDarkMode}
                        onToggleDark={() => setChessDarkMode((d) => !d)}
                        onBack={closeApp}
                      />
                    )}
                    {activeApp === 'alex-metro' && <AlexMetroDemo isRtl={isRtl} onBack={closeApp} />}
                    {activeApp === 'cv' && <CvAppDemo isRtl={isRtl} onBack={closeApp} />}
                    {activeApp === 'connect4' && <Connect4Demo isRtl={isRtl} onBack={closeApp} />}
                    {activeApp === 'match' && <MemoryMatchDemo isRtl={isRtl} onBack={closeApp} />}
                    {activeApp === 'air-hockey' && <AirHockeyDemo isRtl={isRtl} onBack={closeApp} />}
                    {activeApp === 'flappy' && <FlappyDemo isRtl={isRtl} onBack={closeApp} />}
                    {activeApp === 'snake' && <SnakeDemo isRtl={isRtl} onBack={closeApp} />}
                    {activeApp === 'stats' && (
                      <GamesAnalyticsDemo isRtl={isRtl} onBack={closeApp} onLaunchGame={setActiveApp} />
                    )}
                    {activeApp === 'ufuq' && <UfuqDemo isRtl={isRtl} onBack={closeApp} />}
                    {activeApp === 'reaction' && <ReactionTimeDemo isRtl={isRtl} onBack={closeApp} />}
                  </Suspense>
                </div>
              )}
            </PhoneFrame>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
