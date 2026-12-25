import React, { useEffect, useState } from 'react';
import { BarChart3, Gamepad2 } from 'lucide-react';
import { getGlobalStats, subscribeStats, type PortfolioStats } from '@/services/statsService';
import { MiniAppBackButton } from './MiniAppBackButton';
import type { MiniAppId } from './PhoneHomeScreen';
import { AnalyticsOverviewTab, AnalyticsPerformanceTab } from './AnalyticsTabs';
import { AnalyticsInsightsTab } from './AnalyticsInsightsTab';

interface GamesAnalyticsDemoProps {
  isRtl: boolean;
  onBack: () => void;
  onLaunchGame: (id: MiniAppId) => void;
}

type AnalyticsTab = 'overview' | 'performance' | 'insights';

const ZED_GAMES: Array<{
  id: MiniAppId;
  titleEn: string;
  titleAr: string;
  winsKey: keyof PortfolioStats;
  lossesKey: keyof PortfolioStats;
}> = [
  { id: 'chess', titleEn: 'Grandmaster Chess', titleAr: 'شطرنج الجراند ماستر', winsKey: 'chess_user_wins', lossesKey: 'chess_user_losses' },
  { id: 'connect4', titleEn: 'Connect 4', titleAr: 'كونكت ٤', winsKey: 'connect4_user_wins', lossesKey: 'connect4_user_losses' },
  { id: 'air-hockey', titleEn: 'Air Hockey', titleAr: 'هوكي الهواء', winsKey: 'airhockey_user_wins', lossesKey: 'airhockey_user_losses' },
  { id: 'xo', titleEn: 'X / O', titleAr: 'إكس أو', winsKey: 'xo_user_wins', lossesKey: 'xo_user_losses' },
];

export const GamesAnalyticsDemo: React.FC<GamesAnalyticsDemoProps> = ({ isRtl, onBack, onLaunchGame }) => {
  const [tab, setTab] = useState<AnalyticsTab>('overview');
  const [stats, setStats] = useState<PortfolioStats | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [flappyBest, setFlappyBest] = useState(0);
  const [snakeBest, setSnakeBest] = useState(0);
  const [reactionBest, setReactionBest] = useState<number | null>(null);

  useEffect(() => {
    try {
      setFlappyBest(Number(localStorage.getItem('zw_flappy_best')) || 0);
      setSnakeBest(Number(localStorage.getItem('zw_snake_best')) || 0);
      const r = Number(localStorage.getItem('reaction_best_ms'));
      setReactionBest(Number.isFinite(r) && r >= 100 ? r : null);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    let active = true;
    void getGlobalStats().then((data) => {
      if (!active) return;
      setStats(data);
      setLoaded(true);
    });

    const unsubscribe = subscribeStats((key, serverValue) => {
      setStats((prev) => {
        const base: PortfolioStats = prev ?? {
          xo_user_wins: 0,
          xo_user_losses: 0,
          chess_user_wins: 0,
          chess_user_losses: 0,
          coin_heads: 0,
          coin_tails: 0,
          connect4_user_wins: 0,
          connect4_user_losses: 0,
          memory_match_clears: 0,
          airhockey_user_wins: 0,
          airhockey_user_losses: 0,
          reaction_fastest_ms: null,
        };
        if (key === 'reaction_fastest_ms') {
          return { ...base, reaction_fastest_ms: serverValue ?? base.reaction_fastest_ms };
        }
        return { ...base, [key]: serverValue !== null ? serverValue : base[key] + 1 };
      });
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  return (
    <div className="flex-1 flex flex-col bg-[#0D1117] text-white px-3.5 pt-2 pb-6 min-h-0 select-none">
      <div dir="ltr" className="flex items-center justify-between gap-2 pb-2.5 shrink-0">
        <MiniAppBackButton onClick={onBack} isRtl={isRtl} variant="dark" />
        <div className="text-center">
          <div className="text-xs font-display font-bold text-white leading-tight">
            {isRtl ? 'إحصائيات الألعاب' : 'Games Analytics'}
          </div>
          <div className="text-[9.5px] font-mono text-emerald-400">{isRtl ? 'بيانات مباشرة' : 'Live Telemetry'}</div>
        </div>
        <div className="w-8 h-8 rounded-full bg-white/[0.06] flex items-center justify-center text-emerald-400 shrink-0">
          <BarChart3 className="w-3.5 h-3.5" />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#151B24] border border-white/10 text-[10.5px] font-mono mb-3 shrink-0">
        {([
          { id: 'overview', en: 'Overview', ar: 'نظرة عامة' },
          { id: 'performance', en: 'Performance', ar: 'الأداء' },
          { id: 'insights', en: 'Insights', ar: 'التفاصيل' },
        ] as const).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`py-1.5 rounded-lg transition-colors font-medium ${tab === item.id ? 'bg-white text-[#0D1117] font-semibold' : 'text-slate-300 hover:text-white'}`}
          >
            {isRtl ? item.ar : item.en}
          </button>
        ))}
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar text-start">
        {!loaded ? (
          <div className="rounded-2xl bg-[#151B24] border border-white/10 p-6 text-center text-xs font-mono text-slate-400">
            {isRtl ? 'جاري تحميل الإحصائيات...' : 'Loading telemetry...'}
          </div>
        ) : !stats ? (
          <div className="rounded-2xl bg-[#151B24] border border-white/10 p-5 text-center space-y-2">
            <Gamepad2 className="w-6 h-6 text-slate-400 mx-auto" />
            <div className="text-xs font-semibold text-white">{isRtl ? 'الإحصائيات غير متاحة حالياً' : 'Telemetry offline'}</div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              {isRtl ? 'يمكنك اللعب وحفظ أفضل نتائجك محلياً على جهازك.' : 'You can still play every game and track personal bests locally.'}
            </p>
          </div>
        ) : (
          <>
            {tab === 'overview' && <AnalyticsOverviewTab isRtl={isRtl} stats={stats} reactionBest={reactionBest} onLaunchGame={onLaunchGame} />}
            {tab === 'performance' && <AnalyticsPerformanceTab isRtl={isRtl} stats={stats} zedGames={ZED_GAMES} onLaunchGame={onLaunchGame} />}
            {tab === 'insights' && <AnalyticsInsightsTab isRtl={isRtl} stats={stats} flappyBest={flappyBest} snakeBest={snakeBest} reactionBest={reactionBest} zedGames={ZED_GAMES} onLaunchGame={onLaunchGame} />}
          </>
        )}
      </div>
    </div>
  );
};

export default GamesAnalyticsDemo;
