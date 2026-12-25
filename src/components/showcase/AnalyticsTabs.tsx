import React from 'react';
import { ChevronRight, Trophy, Zap } from 'lucide-react';
import type { PortfolioStats } from '@/services/statsService';
import type { MiniAppId } from './PhoneHomeScreen';

const fmt = (n: number) => n.toLocaleString('en-US');

interface GameMeta {
  id: MiniAppId;
  titleEn: string;
  titleAr: string;
  winsKey: keyof PortfolioStats;
  lossesKey: keyof PortfolioStats;
}

export const AnalyticsOverviewTab: React.FC<{
  isRtl: boolean;
  stats: PortfolioStats;
  reactionBest: number | null;
  onLaunchGame: (id: MiniAppId) => void;
}> = ({ isRtl, stats, reactionBest, onLaunchGame }) => {
  const totalWins = stats.chess_user_wins + stats.connect4_user_wins + stats.airhockey_user_wins + stats.xo_user_wins;
  const totalLosses = stats.chess_user_losses + stats.connect4_user_losses + stats.airhockey_user_losses + stats.xo_user_losses;
  const gamesPlayed = totalWins + totalLosses;
  const winRate = gamesPlayed > 0 ? Math.round((totalWins / gamesPlayed) * 100) : null;

  return (
    <div className="space-y-3">
      <div className="rounded-2xl bg-[#151B24] border border-white/10 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
            {isRtl ? 'نسبة فوز اللاعبين ضد الذكاء' : 'VISITOR WIN RATE (VS. AI)'}
          </span>
          <Trophy className="w-3.5 h-3.5 text-emerald-400" />
        </div>

        {winRate !== null ? (
          <>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-3xl font-display font-bold text-white tabular-nums">{winRate}%</span>
              <span className="text-[11px] font-mono text-slate-300 tabular-nums" dir="ltr">
                {fmt(totalWins)}W · {fmt(totalLosses)}L
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden flex" dir="ltr">
              <div className="h-full bg-emerald-400" style={{ width: `${(totalWins / gamesPlayed) * 100}%` }} />
              <div className="h-full bg-rose-500/80" style={{ width: `${(totalLosses / gamesPlayed) * 100}%` }} />
            </div>
          </>
        ) : (
          <p className="text-xs text-slate-400 py-1">
            {isRtl ? 'لا توجد مباريات مسجلة بعد — ابدأ بأي لعبة.' : 'No AI matches recorded yet. Play a match to begin.'}
          </p>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-xl bg-[#151B24] border border-white/10 p-2.5">
          <div className="text-[9.5px] font-mono text-slate-400">{isRtl ? 'المباريات' : 'Played'}</div>
          <div className="text-base font-display font-bold text-white tabular-nums mt-0.5">{fmt(gamesPlayed)}</div>
        </div>
        <div className="rounded-xl bg-[#151B24] border border-white/10 p-2.5">
          <div className="text-[9.5px] font-mono text-slate-400">{isRtl ? 'الفوز' : 'Wins'}</div>
          <div className="text-base font-display font-bold text-emerald-400 tabular-nums mt-0.5">{fmt(totalWins)}</div>
        </div>
        <div className="rounded-xl bg-[#151B24] border border-white/10 p-2.5">
          <div className="text-[9.5px] font-mono text-slate-400">{isRtl ? 'الخسارة' : 'Losses'}</div>
          <div className="text-base font-display font-bold text-rose-400 tabular-nums mt-0.5">{fmt(totalLosses)}</div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onLaunchGame('reaction')}
        className="w-full rounded-xl bg-[#151B24] hover:bg-[#1B2330] border border-white/10 p-3 flex items-center justify-between gap-2 text-start transition-colors"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0">
            <Zap className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-[9.5px] font-mono text-slate-400">{isRtl ? 'أسرع رد فعل' : 'Reaction Time'}</div>
            <div className="text-xs font-semibold text-white truncate">
              {stats.reaction_fastest_ms !== null
                ? isRtl ? `الأسرع: ${stats.reaction_fastest_ms} ms` : `Global record: ${stats.reaction_fastest_ms} ms`
                : reactionBest !== null
                  ? isRtl ? `أفضل نتيجة لك: ${reactionBest} ms` : `Your best: ${reactionBest} ms`
                  : isRtl ? 'سجّل أسرع استجابة' : 'Set the fastest reflex time'}
            </div>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-slate-400 shrink-0 rtl:rotate-180" />
      </button>
    </div>
  );
};

export const AnalyticsPerformanceTab: React.FC<{
  isRtl: boolean;
  stats: PortfolioStats;
  zedGames: GameMeta[];
  onLaunchGame: (id: MiniAppId) => void;
}> = ({ isRtl, stats, zedGames, onLaunchGame }) => (
  <div className="space-y-2.5">
    {zedGames.map((game) => {
      const wins = stats[game.winsKey] ?? 0;
      const losses = stats[game.lossesKey] ?? 0;
      const played = wins + losses;
      const pct = played > 0 ? Math.round((wins / played) * 100) : null;

      return (
        <button
          key={game.id}
          type="button"
          onClick={() => onLaunchGame(game.id)}
          className="w-full rounded-xl bg-[#151B24] hover:bg-[#1B2330] border border-white/10 p-3 space-y-2 text-start transition-colors"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-white">{isRtl ? game.titleAr : game.titleEn}</span>
            {played === 0 ? (
              <span className="text-[10.5px] font-mono text-emerald-400">{isRtl ? 'العب الآن ←' : 'Play first →'}</span>
            ) : (
              <span className="text-[11px] font-mono tabular-nums" dir="ltr">
                <span className="text-emerald-400">{fmt(wins)}W</span>
                <span className="text-slate-500"> · </span>
                <span className="text-rose-400">{fmt(losses)}L</span>
                <span className="text-slate-400 ms-1.5">({pct}%)</span>
              </span>
            )}
          </div>

          {played > 0 && (
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden flex" dir="ltr">
              <div className="h-full bg-emerald-400" style={{ width: `${(wins / played) * 100}%` }} />
              <div className="h-full bg-rose-500/80" style={{ width: `${(losses / played) * 100}%` }} />
            </div>
          )}
        </button>
      );
    })}
  </div>
);
