import React, { Suspense, lazy, useState } from 'react';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PhoneFrame } from '@/components/showcase/PhoneFrame';
import { PhoneHomeScreen, type MiniAppId } from '@/components/showcase/PhoneHomeScreen';
import { RevealSection } from '@/components/ui/RevealSection';

const CallItDemo = lazy(() => import('@/components/showcase/CallItDemo'));
const TashkeelDemo = lazy(() => import('@/components/showcase/TashkeelDemo'));
const TicTacToeDemo = lazy(() => import('@/components/showcase/TicTacToeDemo'));
const ChessDemo = lazy(() => import('@/components/showcase/ChessDemo'));
const AlexMetroDemo = lazy(() => import('@/components/showcase/AlexMetroDemo'));
const Connect4Demo = lazy(() => import('@/components/showcase/Connect4Demo'));
const MemoryMatchDemo = lazy(() => import('@/components/showcase/MemoryMatchDemo'));
const AirHockeyDemo = lazy(() => import('@/components/showcase/AirHockeyDemo'));
const FlappyDemo = lazy(() => import('@/components/showcase/FlappyDemo'));
const SnakeDemo = lazy(() => import('@/components/showcase/SnakeDemo'));
const GamesAnalyticsDemo = lazy(() => import('@/components/showcase/GamesAnalyticsDemo'));
const UfuqDemo = lazy(() => import('@/components/showcase/UfuqDemo'));
const ReactionTimeDemo = lazy(() => import('@/components/showcase/ReactionTimeDemo'));

export const TryMyAppsSection: React.FC = () => {
  const { i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const [activeApp, setActiveApp] = useState<MiniAppId | null>(null);
  const [chessDarkMode, setChessDarkMode] = useState(false);

  const navigateToGames = () => {
    setActiveApp(null);
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };

  const closeApp = () => setActiveApp(null);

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
    <section id="try-apps" className="scroll-mt-20 py-12 md:py-16 border-b border-border-subtle">
      <RevealSection className="container max-w-site mx-auto px-5 sm:px-7 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Editorial Header & Controls (5 cols) */}
          <div className="lg:col-span-5 space-y-5 text-start max-w-reading">
            <div className="type-overline text-ink-muted font-mono">
              {isRtl ? 'معاينة تفاعلية' : 'INTERACTIVE PREVIEW'}
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold font-display text-ink tracking-tight">
              {isRtl ? 'جرّب تطبيقاتي' : 'Try my apps'}
            </h2>

            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
              {isRtl
                ? 'اضغط على أي أيقونة على الهاتف لتشغيل معاينة تفاعلية مباشرة في متصفحك.'
                : 'Tap an icon on the phone to launch an interactive preview right in your browser.'}
            </p>

            <p className="text-xs font-mono text-ink-muted">
              {isRtl ? 'لا يتطلب أي تحميل.' : 'No downloads required.'}
            </p>

            {activeApp && (
              <div className="pt-2">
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

          {/* Right Column: Interactive iPhone Frame (7 cols) */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end">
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
                      <TicTacToeDemo isRtl={isRtl} onBack={closeApp} onNavigateGames={navigateToGames} />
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
      </RevealSection>
    </section>
  );
};

export default TryMyAppsSection;
