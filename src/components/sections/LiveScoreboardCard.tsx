import React, { useEffect, useState } from 'react';
import { BarChart3, ChevronRight } from 'lucide-react';
import { getGlobalStats, subscribeStats, type PortfolioStats } from '@/services/statsService';
import type { MiniAppId } from '@/components/showcase/PhoneHomeScreen';

interface LiveScoreboardCardProps {
  isRtl: boolean;
  activeApp: MiniAppId | null;
  onLaunchApp: (app: MiniAppId) => void;
}

const AI_GAMES: Array<{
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

export const LiveScoreboardCard: React.FC<LiveScoreboardCardProps> = ({
  isRtl,
  activeApp,
  onLaunchApp,
}) => {
  const [stats, setStats] = useState<PortfolioStats | null>(null);
  const [loaded, setLoaded] = useState(false);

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

  // Derived analytical KPIs from real live counters
  const totalWins = stats
    ? stats.chess_user_wins + stats.connect4_user_wins + stats.airhockey_user_wins + stats.xo_user_wins
    : 0;
  const totalLosses = stats
    ? stats.chess_user_losses + stats.connect4_user_losses + stats.airhockey_user_losses + stats.xo_user_losses
    : 0;
  const totalVsZed = totalWins + totalLosses;
  const overallWinRate = totalVsZed > 0 ? Math.round((totalWins / totalVsZed) * 100) : null;

  const coinHeads = stats?.coin_heads ?? 0;
  const coinTails = stats?.coin_tails ?? 0;
  const totalFlips = coinHeads + coinTails;
  const headsPct = totalFlips > 0 ? Math.round((coinHeads / totalFlips) * 100) : 50;
  const matchClears = stats?.memory_match_clears ?? 0;
  const totalSessions = totalVsZed + totalFlips + matchClears;

  if (!loaded || !stats) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-border bg-surface/80 p-4 sm:p-5 space-y-4 text-start shadow-subtle">
      {/* Dashboard Header */}
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border-subtle">
        <span className="inline-flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-widest text-ink-muted">
          <BarChart3 className="w-3.5 h-3.5 text-emerald-500 shrink-0" aria-hidden="true" />
          <span>{isRtl ? 'لوحة تحليل النتائج' : 'TELEMETRY · VS. ZED'}</span>
        </span>
        <button
          type="button"
          onClick={() => onLaunchApp('stats')}
          className="inline-flex items-center gap-1.5 text-[10px] font-mono text-emerald-500 hover:underline"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
          <span>{isRtl ? 'عرض التفاصيل' : 'FULL STATS'}</span>
        </button>
      </div>

      {/* 3-Column KPI Strip */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-xl bg-elevated/70 border border-border-subtle p-2.5">
          <div className="text-[9.5px] font-mono uppercase tracking-wider text-ink-muted">
            {isRtl ? 'إجمالي اللعب' : 'Total Plays'}
          </div>
          <div className="text-base sm:text-lg font-display font-bold text-ink tabular-nums mt-0.5">
            {fmt(totalSessions)}
          </div>
        </div>

        <div className="rounded-xl bg-elevated/70 border border-border-subtle p-2.5">
          <div className="text-[9.5px] font-mono uppercase tracking-wider text-ink-muted">
            {isRtl ? 'نسبة الفوز' : 'Win Rate'}
          </div>
          <div className="text-base sm:text-lg font-display font-bold text-emerald-500 tabular-nums mt-0.5">
            {`${overallWinRate ?? 0}%`}
          </div>
        </div>

        <div className="rounded-xl bg-elevated/70 border border-border-subtle p-2.5">
          <div className="text-[9.5px] font-mono uppercase tracking-wider text-ink-muted">
            {isRtl ? 'الزوار / زيد' : 'W / L Split'}
          </div>
          <div className="text-base sm:text-lg font-display font-bold text-ink tabular-nums mt-0.5" dir="ltr">
            {`${fmt(totalWins)}:${fmt(totalLosses)}`}
          </div>
        </div>
      </div>

      {/* Stacked Win / Loss Distribution Bars per Game */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-[10px] font-mono text-ink-muted">
          <span>{isRtl ? 'توزيع الفوز والخسارة' : 'Win / Loss Distribution'}</span>
          <span className="inline-flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1">
              <span className="w-2 h-2 rounded-xs bg-emerald-500 inline-block" />
              <span>{isRtl ? 'فوز' : 'Won'}</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2 h-2 rounded-xs bg-rose-500/80 inline-block" />
              <span>{isRtl ? 'زيد' : 'Zed'}</span>
            </span>
          </span>
        </div>

        <div className="space-y-2">
          {AI_GAMES.map((game) => {
            const wins = stats?.[game.winsKey] ?? 0;
            const losses = stats?.[game.lossesKey] ?? 0;
            const total = wins + losses;
            const winPct = total > 0 ? Math.round((wins / total) * 100) : 0;
            const isCurrent = activeApp === game.id;

            return (
              <button
                key={game.id}
                type="button"
                onClick={() => onLaunchApp(game.id)}
                className={`w-full p-2 -mx-1 rounded-xl text-start transition-colors group space-y-1.5 ${
                  isCurrent ? 'bg-elevated/90 ring-1 ring-border-strong' : 'hover:bg-elevated/55'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1 font-semibold text-ink">
                    <span>{isRtl ? game.titleAr : game.titleEn}</span>
                    <ChevronRight className="w-3 h-3 text-ink-muted opacity-0 group-hover:opacity-100 transition-opacity rtl:rotate-180" />
                  </span>

                  <span className="text-[11px] font-mono tabular-nums text-ink-secondary">
                    {total === 0 ? (
                      <span className="text-ink-muted">
                        {isRtl ? 'لا توجد مباريات' : 'No matches yet'}
                      </span>
                    ) : (
                      <span>
                        <span className="text-emerald-500 font-semibold">{fmt(wins)}</span>
                        <span className="text-ink-muted"> / </span>
                        <span className="text-rose-400">{fmt(losses)}</span>
                        <span className="text-ink-muted ms-1.5">({winPct}%)</span>
                      </span>
                    )}
                  </span>
                </div>

                {/* Proportional Stacked Bar */}
                <div className="h-1.5 w-full rounded-full bg-border-subtle overflow-hidden flex" dir="ltr">
                  {loaded && total > 0 && (
                    <>
                      <div
                        className="h-full bg-emerald-500 transition-all duration-500"
                        style={{ width: `${(wins / total) * 100}%` }}
                      />
                      <div
                        className="h-full bg-rose-500/80 transition-all duration-500"
                        style={{ width: `${(losses / total) * 100}%` }}
                      />
                    </>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Telemetry: Coin Bias Split + Memory Clears */}
      <div className="pt-3 border-t border-border-subtle grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px] font-mono">
        <button
          type="button"
          onClick={() => onLaunchApp('call-it')}
          className="text-start space-y-1.5 hover:opacity-90 transition-opacity"
        >
          <div className="flex items-center justify-between text-ink-secondary">
            <span className="font-semibold text-ink">{isRtl ? 'توزيع القرعة' : 'Coin Split'}</span>
            <span className="tabular-nums text-[10.5px]">
              {`${headsPct}% / ${100 - headsPct}%`}
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-border-subtle overflow-hidden flex" dir="ltr">
            <div
              className="h-full bg-amber-400 transition-all duration-500"
              style={{ width: `${loaded ? headsPct : 50}%` }}
            />
            <div
              className="h-full bg-sky-400/80 transition-all duration-500"
              style={{ width: `${loaded ? 100 - headsPct : 50}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-ink-muted tabular-nums">
            <span>{isRtl ? `ملك ${fmt(coinHeads)}` : `Heads ${fmt(coinHeads)}`}</span>
            <span>{isRtl ? `كتابة ${fmt(coinTails)}` : `Tails ${fmt(coinTails)}`}</span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onLaunchApp('match')}
          className="text-start rounded-xl bg-elevated/50 border border-border-subtle px-3 py-2 flex items-center justify-between hover:bg-elevated transition-colors"
        >
          <div>
            <div className="text-[10px] text-ink-muted uppercase">
              {isRtl ? 'لعبة التطابق' : 'Memory Match'}
            </div>
            <div className="text-xs font-semibold text-ink mt-0.5">
              {isRtl ? 'الجولات المكتملة' : 'Boards Cleared'}
            </div>
          </div>
          <span className="text-base font-display font-bold text-ink tabular-nums">
            {fmt(matchClears)}
          </span>
        </button>
      </div>
    </div>
  );
};
