import React from 'react';
import { Award, ChevronRight, Flame } from 'lucide-react';
import type { PortfolioStats } from '@/services/statsService';
import type { MiniAppId } from './PhoneHomeScreen';

const fmt = (n: number) => n.toLocaleString('en-US');

interface InsightsTabProps {
  isRtl: boolean;
  stats: PortfolioStats;
  flappyBest: number;
  snakeBest: number;
  reactionBest: number | null;
  zedGames: Array<{ id: MiniAppId; titleEn: string; titleAr: string; winsKey: keyof PortfolioStats; lossesKey: keyof PortfolioStats }>;
  onLaunchGame: (id: MiniAppId) => void;
}

export const AnalyticsInsightsTab: React.FC<InsightsTabProps> = ({
  isRtl,
  stats,
  flappyBest,
  snakeBest,
  reactionBest,
  zedGames,
  onLaunchGame,
}) => {
  const totalFlips = stats.coin_heads + stats.coin_tails;
  const headsPct = totalFlips > 0 ? Math.round((stats.coin_heads / totalFlips) * 100) : null;
  const mostPlayed = zedGames.reduce<{ game: (typeof zedGames)[number]; total: number } | null>((best, g) => {
    const t = (stats[g.winsKey] ?? 0) + (stats[g.lossesKey] ?? 0);
    return !best || t > best.total ? { game: g, total: t } : best;
  }, null);

  return (
    <div className="space-y-2.5">
      {mostPlayed && mostPlayed.total > 0 && (
        <button
          type="button"
          onClick={() => onLaunchGame(mostPlayed.game.id)}
          className="w-full rounded-xl bg-[#151B24] hover:bg-[#1B2330] border border-white/10 p-3 flex items-center justify-between text-start transition-colors"
        >
          <div className="flex items-center gap-2.5">
            <Flame className="w-4 h-4 text-amber-400 shrink-0" />
            <div>
              <div className="text-[9.5px] font-mono text-slate-400">{isRtl ? 'الأكثر لعباً' : 'Most Played'}</div>
              <div className="text-xs font-semibold text-white">
                {isRtl ? mostPlayed.game.titleAr : mostPlayed.game.titleEn} · <span className="font-mono">{fmt(mostPlayed.total)}</span>
              </div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 rtl:rotate-180" />
        </button>
      )}

      <button
        type="button"
        onClick={() => onLaunchGame('call-it')}
        className="w-full rounded-xl bg-[#151B24] hover:bg-[#1B2330] border border-white/10 p-3 space-y-2 text-start transition-colors"
      >
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-white">{isRtl ? 'قرعة (توزيع النتائج)' : 'Call It · Flip Split'}</span>
          {headsPct !== null && <span className="font-mono text-[11px] text-slate-300 tabular-nums">{headsPct}% / {100 - headsPct}%</span>}
        </div>
        {headsPct !== null ? (
          <>
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden flex" dir="ltr">
              <div className="h-full bg-amber-400" style={{ width: `${headsPct}%` }} />
              <div className="h-full bg-sky-400/80" style={{ width: `${100 - headsPct}%` }} />
            </div>
            <div className="flex justify-between text-[10px] font-mono text-slate-400 tabular-nums">
              <span>{isRtl ? `ملك: ${fmt(stats.coin_heads)}` : `Heads: ${fmt(stats.coin_heads)}`}</span>
              <span>{isRtl ? `كتابة: ${fmt(stats.coin_tails)}` : `Tails: ${fmt(stats.coin_tails)}`}</span>
            </div>
          </>
        ) : (
          <div className="text-[11px] text-slate-400">{isRtl ? 'لا توجد رميات مسجلة بعد.' : 'No coin flips recorded yet.'}</div>
        )}
      </button>

      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={() => onLaunchGame('match')} className="rounded-xl bg-[#151B24] border border-white/10 p-3 text-start space-y-1">
          <div className="text-[9.5px] font-mono text-slate-400">{isRtl ? 'التطابق' : 'Memory Match'}</div>
          <div className="text-base font-display font-bold text-emerald-400 tabular-nums">
            {fmt(stats.memory_match_clears)} {isRtl ? 'إتمام' : 'clears'}
          </div>
        </button>

        <button type="button" onClick={() => onLaunchGame('reaction')} className="rounded-xl bg-[#151B24] border border-white/10 p-3 text-start space-y-1">
          <div className="flex items-center gap-1 text-[9.5px] font-mono text-emerald-400"><Award className="w-3 h-3" /><span>{isRtl ? 'أفضلك' : 'YOUR BEST'}</span></div>
          <div className="text-xs font-semibold text-white">{isRtl ? 'رد الفعل' : 'Reaction'}</div>
          <div className="text-sm font-display font-bold text-white tabular-nums">{reactionBest !== null ? `${reactionBest} ms` : '—'}</div>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={() => onLaunchGame('flappy')} className="rounded-xl bg-[#151B24] border border-white/10 p-3 text-start space-y-0.5">
          <div className="text-[9.5px] font-mono text-slate-400">{isRtl ? 'أفضل نتيجة · القفز' : 'Best · Hopper'}</div>
          <div className="text-sm font-display font-bold text-white tabular-nums">{flappyBest > 0 ? fmt(flappyBest) : '—'}</div>
        </button>
        <button type="button" onClick={() => onLaunchGame('snake')} className="rounded-xl bg-[#151B24] border border-white/10 p-3 text-start space-y-0.5">
          <div className="text-[9.5px] font-mono text-slate-400">{isRtl ? 'أفضل نتيجة · الثعبان' : 'Best · Snake'}</div>
          <div className="text-sm font-display font-bold text-white tabular-nums">{snakeBest > 0 ? fmt(snakeBest) : '—'}</div>
        </button>
      </div>
    </div>
  );
};
