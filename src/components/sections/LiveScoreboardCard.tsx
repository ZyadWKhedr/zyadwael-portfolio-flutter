import React, { useEffect, useState } from 'react';
import { ChevronRight } from 'lucide-react';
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
  { id: 'chess', titleEn: 'Grandmaster Chess', titleAr: 'شطرنج الجراند ماستر', winsKey: 'chess_user_wins', lossesKey: 'chess_user_losses' },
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

  return (
    <div className="rounded-2xl border border-border-subtle bg-surface/65 p-4 space-y-2.5 text-start">
      <div className="flex items-center justify-between gap-2 pb-1">
        <span className="inline-flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-widest text-ink-muted">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
          <span>{isRtl ? 'لوحة النتائج المباشرة' : 'LIVE SCOREBOARD'}</span>
        </span>
        <span className="text-[10.5px] font-mono text-ink-muted">
          {isRtl ? 'الزوار ضد الذكاء' : 'Visitors vs. AI'}
        </span>
      </div>

      <div className="divide-y divide-border-subtle">
        {AI_GAMES.map((game) => {
          const wins = stats?.[game.winsKey] ?? 0;
          const losses = stats?.[game.lossesKey] ?? 0;
          const isCurrent = activeApp === game.id;

          return (
            <button
              key={game.id}
              type="button"
              onClick={() => onLaunchApp(game.id)}
              className={`w-full py-2 px-2 -mx-2 rounded-lg flex items-center justify-between gap-3 text-start transition-colors group ${
                isCurrent ? 'bg-elevated/80' : 'hover:bg-elevated/50'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
                <span>{isRtl ? game.titleAr : game.titleEn}</span>
                <ChevronRight className="w-3 h-3 text-ink-muted opacity-0 group-hover:opacity-100 transition-opacity rtl:rotate-180" />
              </span>

              <span className="text-[11px] font-mono tabular-nums text-ink-secondary shrink-0">
                {!loaded ? (
                  '—'
                ) : wins === 0 && losses === 0 ? (
                  <span className="text-ink-muted">
                    {isRtl ? 'كن أول من يفوز' : 'Be the first to win'}
                  </span>
                ) : isRtl ? (
                  `${fmt(wins)} فوز · ${fmt(losses)} خسارة`
                ) : (
                  `${fmt(wins)} Won · ${fmt(losses)} Lost`
                )}
              </span>
            </button>
          );
        })}
      </div>

      <div className="pt-2.5 border-t border-border-subtle flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 text-[11px] font-mono text-ink-secondary tabular-nums">
        <button
          type="button"
          onClick={() => onLaunchApp('call-it')}
          className="hover:text-ink transition-colors text-start"
        >
          <span className="font-semibold text-ink">{isRtl ? 'قرعة: ' : 'Call It: '}</span>
          {loaded
            ? isRtl
              ? `${fmt(stats?.coin_heads ?? 0)} ملك · ${fmt(stats?.coin_tails ?? 0)} كتابة`
              : `${fmt(stats?.coin_heads ?? 0)} Heads · ${fmt(stats?.coin_tails ?? 0)} Tails`
            : '—'}
        </button>

        <button
          type="button"
          onClick={() => onLaunchApp('match')}
          className="hover:text-ink transition-colors text-start"
        >
          <span className="font-semibold text-ink">{isRtl ? 'تطابق: ' : 'Match: '}</span>
          {loaded
            ? isRtl
              ? `${fmt(stats?.memory_match_clears ?? 0)} إتمام`
              : `${fmt(stats?.memory_match_clears ?? 0)} Cleared`
            : '—'}
        </button>
      </div>
    </div>
  );
};
