import React, { useEffect, useState } from 'react';
import { RotateCcw, Trophy, Eye } from 'lucide-react';
import {
  C4_COLS,
  C4_ROWS,
  checkConnect4Winner,
  createConnect4Board,
  getBestConnect4Move,
  getDropRow,
  type C4Cell,
} from '@/lib/connect4Ai';
import { getGlobalStats, incrementStat } from '@/services/statsService';
import { MiniAppBackButton } from './MiniAppBackButton';

interface Connect4DemoProps {
  isRtl: boolean;
  onBack: () => void;
}

export const Connect4Demo: React.FC<Connect4DemoProps> = ({ isRtl, onBack }) => {
  const [board, setBoard] = useState<C4Cell[]>(createConnect4Board);
  const [aiThinking, setAiThinking] = useState(false);
  const [lastIdx, setLastIdx] = useState<number | null>(null);
  const [hoverCol, setHoverCol] = useState<number | null>(null);
  const [dismissedModal, setDismissedModal] = useState(false);
  const [globalWins, setGlobalWins] = useState<number | null>(null);

  const { winner, line } = checkConnect4Winner(board);
  const gameOver = winner !== null;

  useEffect(() => {
    let active = true;
    void getGlobalStats().then((stats) => { if (active && stats) setGlobalWins(stats.connect4_user_wins); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!aiThinking || gameOver) return;
    const timer = window.setTimeout(() => {
      const col = getBestConnect4Move(board, 5);
      const row = col !== -1 ? getDropRow(board, col) : -1;
      if (row !== -1) {
        const idx = row * C4_COLS + col;
        setBoard((prev) => { const next = [...prev]; next[idx] = 2; return next; });
        setLastIdx(idx);
      }
      setAiThinking(false);
    }, 200);
    return () => window.clearTimeout(timer);
  }, [aiThinking, board, gameOver]);

  const handleColumnClick = (col: number) => {
    if (aiThinking || gameOver) return;
    const row = getDropRow(board, col);
    if (row === -1) return;

    const idx = row * C4_COLS + col;
    const next = [...board];
    next[idx] = 1;
    setBoard(next);
    setLastIdx(idx);

    const outcome = checkConnect4Winner(next).winner;
    if (outcome === 1) {
      setGlobalWins((prev) => (prev !== null ? prev + 1 : prev));
      void incrementStat('connect4_user_wins').then((val) => { if (val !== null) setGlobalWins(val); });
      return;
    }
    if (!outcome) setAiThinking(true);
  };

  const resetGame = () => {
    setBoard(createConnect4Board());
    setAiThinking(false);
    setLastIdx(null);
    setDismissedModal(false);
  };

  const statusText = winner === 1
    ? isRtl ? 'أنت فزت!' : 'You win!'
    : winner === 2
      ? isRtl ? 'الذكاء الاصطناعي فاز!' : 'AI wins!'
      : winner === 'draw'
        ? isRtl ? 'تعادل' : 'Draw'
        : aiThinking
          ? isRtl ? 'الذكاء يفكر...' : 'AI thinking...'
          : isRtl ? 'دورك' : 'Your turn';

  const modalTitle = winner === 1
    ? isRtl ? 'أنت الفائز!' : 'You Win!'
    : winner === 2
      ? isRtl ? 'فاز الذكاء الاصطناعي!' : 'AI Wins!'
      : isRtl ? 'تعادل' : 'Draw';

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-between px-2.5 pt-2 pb-6 bg-[#0F172A] text-white">
      <div dir="ltr" className="flex items-center justify-between gap-2 px-0.5 shrink-0">
        <MiniAppBackButton onClick={onBack} isRtl={isRtl} variant="dark" />
        <div className="text-center min-w-0">
          <div className="text-xs font-display font-bold leading-tight">Connect 4</div>
          <div className={`text-[10px] font-mono font-semibold ${winner === 1 ? 'text-emerald-400' : winner === 2 ? 'text-amber-400' : 'text-slate-300'}`}>{statusText}</div>
          {globalWins !== null && (
            <div className="text-[9.5px] font-mono text-slate-400 tabular-nums">
              {isRtl ? `${globalWins.toLocaleString('en-US')} لاعب هزم الذكاء` : `${globalWins.toLocaleString('en-US')} players beat this AI`}
            </div>
          )}
        </div>
        <button type="button" onClick={resetGame} aria-label={isRtl ? 'إعادة' : 'Reset'} className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors shrink-0">
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="relative w-full my-auto">
        <div dir="ltr" className="w-full rounded-2xl bg-[#1E293B] border border-white/10 p-1.5 shadow-xl grid grid-cols-7 gap-1">
          {Array.from({ length: C4_COLS }, (_, col) => {
            const canDrop = !gameOver && !aiThinking && getDropRow(board, col) !== -1;
            return (
              <button
                key={col}
                type="button"
                onClick={() => handleColumnClick(col)}
                onMouseEnter={() => setHoverCol(col)}
                onMouseLeave={() => setHoverCol(null)}
                disabled={!canDrop}
                aria-label={`Drop disc in column ${col + 1}`}
                className={`flex flex-col gap-1 rounded-xl p-0.5 transition-colors focus:outline-none ${hoverCol === col && canDrop ? 'bg-white/[0.07]' : ''}`}
              >
                {Array.from({ length: C4_ROWS }, (_, row) => {
                  const idx = row * C4_COLS + col;
                  const cell = board[idx];
                  const isWin = line?.includes(idx) ?? false;
                  return (
                    <span key={idx} className="w-full aspect-square rounded-full bg-[#0B1220] p-[2px] flex items-center justify-center">
                      {cell !== 0 && (
                        <span className={`w-full h-full rounded-full ${lastIdx === idx ? 'animate-c4-drop' : ''} ${cell === 1 ? 'bg-[#EF5350]' : 'bg-[#F5B700]'} ${isWin ? 'ring-2 ring-white shadow-[0_0_0_2px_rgba(245,183,0,0.85)]' : ''}`} />
                      )}
                    </span>
                  );
                })}
              </button>
            );
          })}
        </div>

        {gameOver && !dismissedModal && (
          <div role="dialog" aria-label={modalTitle} className="absolute inset-0 z-20 flex items-center justify-center p-4 bg-black/45 backdrop-blur-[3px] rounded-2xl">
            <div className="w-full max-w-[228px] rounded-2xl bg-[#1E293B]/95 border border-white/15 p-4 text-center shadow-2xl space-y-3">
              <div className="w-10 h-10 rounded-full bg-amber-400/15 text-amber-400 flex items-center justify-center mx-auto"><Trophy className="w-5 h-5" /></div>
              <h4 className="font-display font-bold text-base text-white">{modalTitle}</h4>
              <div className="space-y-1.5 pt-1">
                <button type="button" onClick={resetGame} className="w-full py-2 px-3 rounded-xl bg-[#4F8A47] hover:bg-[#43773C] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors">
                  <RotateCcw className="w-3.5 h-3.5" /><span>{isRtl ? 'العب مجدداً' : 'Play Again'}</span>
                </button>
                <button type="button" onClick={() => setDismissedModal(true)} className="w-full py-2 px-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-medium text-slate-200 inline-flex items-center justify-center gap-1.5 transition-colors">
                  <Eye className="w-3.5 h-3.5" /><span>{isRtl ? 'مراجعة الرقعة' : 'Review Board'}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-center gap-4 text-[10px] font-mono text-slate-300 shrink-0" dir="ltr">
        <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#EF5350]" /><span>{isRtl ? 'أنت' : 'You'}</span></span>
        <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#F5B700]" /><span>AI</span></span>
      </div>
    </div>
  );
};

export default Connect4Demo;
