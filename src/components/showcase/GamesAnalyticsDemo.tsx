import React, { useEffect, useState } from 'react';
import { Award, BarChart3, ChevronRight, Flame, Gamepad2, Trophy } from 'lucide-react';
import { getGlobalStats, subscribeStats, type PortfolioStats } from '@/services/statsService';
import { MiniAppBackButton } from './MiniAppBackButton';
import type { MiniAppId } from './PhoneHomeScreen';

interface GamesAnalyticsDemoProps {
  isRtl: boolean;
  onBack: () => void;
  onLaunchGame: (id: MiniAppId) => void;
}

type AnalyticsTab = 'overview' | 'zed' | 'arcade';

const ZED_GAMES: Array<{
  id: MiniAppId;
  titleEn: string;
  titleAr: string;
  winsKey: keyof PortfolioStats;
  lossesKey: keyof PortfolioStats;
}> = [
  { id: 'chess', titleEn: 'Chess', titleAr: 'الشطرنج', winsKey: 'chess_user_wins', lossesKey: 'chess_user_losses' },
  { id: 'connect4', titleEn: 'Connect 4', titleAr: 'كونكت ٤', winsKey: 'connect4_user_wins', lossesKey: 'connect4_user_losses' },
  { id: 'air-hockey', titleEn: 'Air Hockey', titleAr: 'هوكي الهواء', winsKey: 'airhockey_user_wins', lossesKey: 'airhockey_user_losses' },
  { id: 'xo', titleEn: 'X / O', titleAr: 'إكس أو', winsKey: 'xo_user_wins', lossesKey: 'xo_user_losses' },
];

const fmt = (n: number) => n.toLocaleString('en-US');

export const GamesAnalyticsDemo: React.FC<GamesAnalyticsDemoProps> = ({
  isRtl,
  onBack,
  onLaunchGame,
}) => {
  const [tab, setTab] = useState<AnalyticsTab>('overview');
  const [stats, setStats] = useState<PortfolioStats | null>(null);
  const [loaded, setLoaded] = useState(false);

  const [flappyBest, setFlappyBest] = useState(0);
  const [snakeBest, setSnakeBest] = useState(0);

  useEffect(() => {
    try {
      setFlappyBest(Number(localStorage.getItem('zw_flappy_best')) || 0);
      setSnakeBest(Number(localStorage.getItem('zw_snake_best')) || 0);
    } catch {
      // ignore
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
        };
        return {
          ...base,
          [key]: serverValue !== null ? serverValue : base[key] + 1,
        };
      });
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const totalWins = stats
    ? stats.chess_user_wins + stats.connect4_user_wins + stats.airhockey_user_wins + stats.xo_user_wins
    : 0;
  const totalLosses = stats
    ? stats.chess_user_losses + stats.connect4_user_losses + stats.airhockey_user_losses + stats.xo_user_losses
    : 0;
  const totalVsZed = totalWins + totalLosses;
  const winRate = totalVsZed > 0 ? Math.round((totalWins / totalVsZed) * 100) : 0;

  const coinHeads = stats?.coin_heads ?? 0;
  const coinTails = stats?.coin_tails ?? 0;
  const totalFlips = coinHeads + coinTails;
  const headsPct = totalFlips > 0 ? Math.round((coinHeads / totalFlips) * 100) : 50;
  const matchClears = stats?.memory_match_clears ?? 0;
  const totalActivity = totalVsZed + totalFlips + matchClears;

  // Most played mode among Vs. Zed games
  const mostPlayed = ZED_GAMES.reduce<{
    game: (typeof ZED_GAMES)[number];
    total: number;
  } | null>((best, g) => {
    const t = (stats?.[g.winsKey] ?? 0) + (stats?.[g.lossesKey] ?? 0);
    if (!best || t > best.total) return { game: g, total: t };
    return best;
  }, null);

  return (
    <div className="flex-1 flex flex-col bg-[#0D1117] text-white px-3.5 pt-2 pb-5 min-h-0 select-none">
      {/* Header */}
      <div dir="ltr" className="flex items-center justify-between gap-2 pb-2.5 shrink-0">
        <MiniAppBackButton onClick={onBack} isRtl={isRtl} variant="dark" />
        <div className="text-center">
          <div className="text-[11px] font-display font-bold text-white leading-tight">
            {isRtl ? 'إحصائيات الألعاب' : 'Game Analytics'}
          </div>
          <div className="text-[9.5px] font-mono text-emerald-400">
            {isRtl ? 'بيانات مباشرة' : 'Live Telemetry'}
          </div>
        </div>
        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-emerald-400">
          <BarChart3 className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* Segmented Control */}
      <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-white/[0.06] border border-white/10 text-[10.5px] font-mono mb-3 shrink-0">
        {(
          [
            { id: 'overview', en: 'Overview', ar: 'نظرة عامة' },
            { id: 'zed', en: 'Vs. Zed', ar: 'ضد زيد' },
            { id: 'arcade', en: 'Arcade', ar: 'أركيد' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`py-1.5 rounded-lg transition-colors font-medium ${
              tab === item.id
                ? 'bg-white text-[#0D1117] font-semibold'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {isRtl ? item.ar : item.en}
          </button>
        ))}
      </div>

      {/* Content Viewport */}
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar space-y-3 text-start">
        {!loaded ? (
          <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-6 text-center text-xs font-mono text-slate-400">
            {isRtl ? 'جاري تحميل الإحصائيات...' : 'Loading telemetry...'}
          </div>
        ) : !stats ? (
          <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 text-center space-y-2">
            <Gamepad2 className="w-6 h-6 text-slate-400 mx-auto" />
            <div className="text-xs font-semibold text-white">
              {isRtl ? 'الإحصائيات غير متاحة حالياً' : 'Telemetry offline'}
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              {isRtl
                ? 'لا يزال بإمكانك لعب جميع الألعاب وحفظ أفضل نتائجك محلياً.'
                : 'You can still play all games and save your local arcade high scores.'}
            </p>
          </div>
        ) : (
          <>
            {tab === 'overview' && (
              <div className="space-y-3">
                {/* Primary Hero Metric: Visitor Win Rate */}
                <div className="rounded-2xl bg-gradient-to-br from-emerald-500/15 via-white/[0.04] to-transparent border border-emerald-500/25 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300">
                      {isRtl ? 'نسبة فوز الزوار ضد زيد' : 'VISITOR WIN RATE VS. ZED'}
                    </span>
                    <Trophy className="w-3.5 h-3.5 text-emerald-400" />
                  </div>

                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-3xl font-display font-bold text-white tabular-nums">
                      {totalVsZed > 0 ? `${winRate}%` : '0%'}
                    </span>
                    <span className="text-[11px] font-mono text-slate-300 tabular-nums" dir="ltr">
                      {fmt(totalWins)}W · {fmt(totalLosses)}L
                    </span>
                  </div>

                  <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden flex" dir="ltr">
                    {totalVsZed > 0 && (
                      <>
                        <div
                          className="h-full bg-emerald-400 transition-all duration-500"
                          style={{ width: `${(totalWins / totalVsZed) * 100}%` }}
                        />
                        <div
                          className="h-full bg-rose-500/80 transition-all duration-500"
                          style={{ width: `${(totalLosses / totalVsZed) * 100}%` }}
                        />
                      </>
                    )}
                  </div>
                </div>

                {/* Compact Supporting Metrics */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5">
                    <div className="text-[9px] font-mono uppercase text-slate-400">
                      {isRtl ? 'الإجمالي' : 'Total'}
                    </div>
                    <div className="text-sm font-display font-bold text-white tabular-nums mt-0.5">
                      {fmt(totalActivity)}
                    </div>
                  </div>
                  <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5">
                    <div className="text-[9px] font-mono uppercase text-slate-400">
                      {isRtl ? 'الفوز' : 'Wins'}
                    </div>
                    <div className="text-sm font-display font-bold text-emerald-400 tabular-nums mt-0.5">
                      {fmt(totalWins)}
                    </div>
                  </div>
                  <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5">
                    <div className="text-[9px] font-mono uppercase text-slate-400">
                      {isRtl ? 'الخسارة' : 'Losses'}
                    </div>
                    <div className="text-sm font-display font-bold text-rose-400 tabular-nums mt-0.5">
                      {fmt(totalLosses)}
                    </div>
                  </div>
                </div>

                {/* Most Played Insight */}
                {mostPlayed && mostPlayed.total > 0 && (
                  <button
                    type="button"
                    onClick={() => onLaunchGame(mostPlayed.game.id)}
                    className="w-full rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 p-3 flex items-center justify-between transition-colors text-start"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-amber-500/15 text-amber-400 flex items-center justify-center shrink-0">
                        <Flame className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-[9.5px] font-mono uppercase text-slate-400">
                          {isRtl ? 'الأكثر لعباً' : 'Most Played Mode'}
                        </div>
                        <div className="text-xs font-semibold text-white">
                          {isRtl ? mostPlayed.game.titleAr : mostPlayed.game.titleEn} ·{' '}
                          <span className="font-mono text-slate-300">{fmt(mostPlayed.total)}</span>
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 rtl:rotate-180" />
                  </button>
                )}
              </div>
            )}

            {tab === 'zed' && (
              <div className="space-y-2.5">
                {ZED_GAMES.map((game) => {
                  const wins = stats[game.winsKey] ?? 0;
                  const losses = stats[game.lossesKey] ?? 0;
                  const total = wins + losses;
                  const pct = total > 0 ? Math.round((wins / total) * 100) : 0;

                  return (
                    <button
                      key={game.id}
                      type="button"
                      onClick={() => onLaunchGame(game.id)}
                      className="w-full rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 p-3 space-y-2 text-start transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-white">
                          {isRtl ? game.titleAr : game.titleEn}
                        </span>
                        <span className="text-[11px] font-mono tabular-nums">
                          {total === 0 ? (
                            <span className="text-emerald-400">
                              {isRtl ? 'العب الآن ←' : 'Play first →'}
                            </span>
                          ) : (
                            <span>
                              <span className="text-emerald-400">{fmt(wins)}W</span>
                              <span className="text-slate-500"> · </span>
                              <span className="text-rose-400">{fmt(losses)}L</span>
                              <span className="text-slate-400 ms-1.5">({pct}%)</span>
                            </span>
                          )}
                        </span>
                      </div>

                      {total > 0 && (
                        <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden flex" dir="ltr">
                          <div
                            className="h-full bg-emerald-400"
                            style={{ width: `${(wins / total) * 100}%` }}
                          />
                          <div
                            className="h-full bg-rose-500/80"
                            style={{ width: `${(losses / total) * 100}%` }}
                          />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {tab === 'arcade' && (
              <div className="space-y-2.5">
                {/* Coin Flip Split */}
                <button
                  type="button"
                  onClick={() => onLaunchGame('call-it')}
                  className="w-full rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 p-3 space-y-2 text-start transition-colors"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">
                      {isRtl ? 'قرعة (رمي العملة)' : 'Call It · Coin Split'}
                    </span>
                    <span className="font-mono text-[11px] text-slate-300 tabular-nums">
                      {headsPct}% / {100 - headsPct}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden flex" dir="ltr">
                    <div className="h-full bg-amber-400" style={{ width: `${headsPct}%` }} />
                    <div className="h-full bg-sky-400/80" style={{ width: `${100 - headsPct}%` }} />
                  </div>
                  <div className="flex justify-between text-[10px] font-mono text-slate-400 tabular-nums">
                    <span>{isRtl ? `ملك: ${fmt(coinHeads)}` : `Heads: ${fmt(coinHeads)}`}</span>
                    <span>{isRtl ? `كتابة: ${fmt(coinTails)}` : `Tails: ${fmt(coinTails)}`}</span>
                  </div>
                </button>

                {/* Memory Match */}
                <button
                  type="button"
                  onClick={() => onLaunchGame('match')}
                  className="w-full rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 p-3 flex items-center justify-between text-start transition-colors"
                >
                  <div>
                    <div className="text-xs font-semibold text-white">
                      {isRtl ? 'لعبة التطابق' : 'Memory Match'}
                    </div>
                    <div className="text-[10px] font-mono text-slate-400">
                      {isRtl ? 'إجمالي الجولات المكتملة' : 'Global boards cleared'}
                    </div>
                  </div>
                  <span className="text-base font-display font-bold text-emerald-400 tabular-nums">
                    {fmt(matchClears)}
                  </span>
                </button>

                {/* Local Personal Bests */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onLaunchGame('flappy')}
                    className="rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 p-3 text-start space-y-1 transition-colors"
                  >
                    <div className="flex items-center gap-1 text-[9.5px] font-mono text-amber-400">
                      <Award className="w-3 h-3" />
                      <span>{isRtl ? 'أفضل نتيجة' : 'YOUR BEST'}</span>
                    </div>
                    <div className="text-xs font-semibold text-white">
                      {isRtl ? 'القفز اللانهائي' : 'Endless Hopper'}
                    </div>
                    <div className="text-base font-display font-bold text-white tabular-nums">
                      {fmt(flappyBest)}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onLaunchGame('snake')}
                    className="rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 p-3 text-start space-y-1 transition-colors"
                  >
                    <div className="flex items-center gap-1 text-[9.5px] font-mono text-emerald-400">
                      <Award className="w-3 h-3" />
                      <span>{isRtl ? 'أفضل نتيجة' : 'YOUR BEST'}</span>
                    </div>
                    <div className="text-xs font-semibold text-white">
                      {isRtl ? 'الثعبان' : 'Snake'}
                    </div>
                    <div className="text-base font-display font-bold text-white tabular-nums">
                      {fmt(snakeBest)}
                    </div>
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default GamesAnalyticsDemo;
