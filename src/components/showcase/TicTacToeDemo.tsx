import React, { useEffect, useState } from 'react';
import { RotateCcw, ArrowRight } from 'lucide-react';
import {
  checkTicTacToeWinner,
  getBestTicTacToeMove,
  type Board,
} from '@/lib/ticTacToeAi';
import { getGlobalStats, incrementGlobalStat } from '@/services/statsService';
import { MiniAppBackButton } from './MiniAppBackButton';

interface TicTacToeDemoProps {
  isRtl: boolean;
  onBack: () => void;
  onNavigateGames: () => void;
}

export const TicTacToeDemo: React.FC<TicTacToeDemoProps> = ({
  isRtl,
  onBack,
  onNavigateGames,
}) => {
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [globalWins, setGlobalWins] = useState<number | null>(null);

  useEffect(() => {
    let mounted = true;
    void getGlobalStats().then((stats) => {
      if (mounted && stats) setGlobalWins(stats.xo_user_wins);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const { winner, line } = checkTicTacToeWinner(board);
  const gameOver = winner !== null;

  useEffect(() => {
    if (!isAiThinking || gameOver) return;

    const timer = setTimeout(() => {
      const move = getBestTicTacToeMove(board);
      if (move !== -1) {
        setBoard((prev) => {
          const next = [...prev];
          next[move] = 'O';
          return next;
        });
      }
      setIsAiThinking(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [isAiThinking, board, gameOver]);

  const handleCellClick = (index: number) => {
    if (board[index] !== null || gameOver || isAiThinking) return;
    const next = [...board];
    next[index] = 'X';
    setBoard(next);

    const { winner: nextWinner } = checkTicTacToeWinner(next);
    if (nextWinner === 'X') {
      setGlobalWins((prev) => (prev !== null ? prev + 1 : prev));
      void incrementGlobalStat('xo_user_wins').then((val) => {
        if (val !== null) setGlobalWins(val);
      });
      return;
    }

    if (!nextWinner) {
      setIsAiThinking(true);
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsAiThinking(false);
  };

  const statusText = (() => {
    if (winner === 'X') return isRtl ? 'أنت فزت!' : 'You win!';
    if (winner === 'O') return isRtl ? 'الذكاء الاصطناعي فاز' : 'AI wins';
    if (winner === 'draw') return isRtl ? 'تعادل' : 'Draw';
    if (isAiThinking) return isRtl ? 'دور الذكاء الاصطناعي...' : 'AI thinking...';
    return isRtl ? 'دورك (X)' : 'Your turn (X)';
  })();

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-between px-4 pt-2 pb-6 bg-canvas">
      <div dir="ltr" className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <MiniAppBackButton onClick={onBack} isRtl={isRtl} variant="auto" />
          <div className="min-w-0 text-start">
            <div className="text-[10px] font-mono uppercase tracking-wider text-ink-muted truncate">
              {isRtl ? 'إكس أو · مستوى صعب' : 'X / O · HARD AI'}
            </div>
            <div className="text-sm font-display font-bold text-ink leading-tight">
              {statusText}
            </div>
            {globalWins !== null && (
              <div className="text-[10px] font-mono text-ink-muted tabular-nums">
                {isRtl ? `${globalWins.toLocaleString('en-US')} لاعب هزم هذا الذكاء` : `${globalWins.toLocaleString('en-US')} players beat this AI`}
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={resetGame}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-surface border border-border-strong text-[11px] font-medium text-ink hover:bg-elevated transition-colors shrink-0"
        >
          <RotateCcw className="w-3 h-3" />
          <span>{isRtl ? 'إعادة' : 'Play again'}</span>
        </button>
      </div>

      {/* 3x3 Board */}
      <div className="grid grid-cols-3 gap-2.5 max-w-[240px] w-full mx-auto my-2" dir="ltr">
        {board.map((cell, idx) => {
          const isWinCell = line?.includes(idx) ?? false;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleCellClick(idx)}
              disabled={cell !== null || gameOver || isAiThinking}
              aria-label={`Square ${idx + 1}${cell ? `: ${cell}` : ''}`}
              className={`aspect-square rounded-xl border text-2xl font-display font-bold flex items-center justify-center transition-colors ${
                isWinCell
                  ? 'bg-accent text-accent-fg border-accent'
                  : 'bg-surface border-border-strong text-ink hover:bg-elevated disabled:hover:bg-surface'
              }`}
            >
              {cell}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onNavigateGames}
        className="w-full rounded-xl bg-surface border border-border-strong px-3.5 py-2.5 flex items-center justify-between text-[11px] font-medium text-ink hover:bg-elevated transition-colors text-start"
      >
        <span>
          {isRtl
            ? 'هل تريد استكشاف المزيد؟ تصفح ألعابي الكاملة'
            : 'Want to explore more? Check out my full games'}
        </span>
        <ArrowRight className="w-3.5 h-3.5 shrink-0 rtl:rotate-180" />
      </button>
    </div>
  );
};

export default TicTacToeDemo;
