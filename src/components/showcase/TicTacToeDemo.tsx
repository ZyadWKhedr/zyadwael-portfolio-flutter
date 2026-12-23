import React, { useEffect, useState } from 'react';
import { RotateCcw, ArrowRight } from 'lucide-react';
import {
  checkTicTacToeWinner,
  getBestTicTacToeMove,
  type Board,
} from '@/lib/ticTacToeAi';

interface TicTacToeDemoProps {
  isRtl: boolean;
  onNavigateGames: () => void;
}

export const TicTacToeDemo: React.FC<TicTacToeDemoProps> = ({
  isRtl,
  onNavigateGames,
}) => {
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [isAiThinking, setIsAiThinking] = useState(false);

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

    if (!checkTicTacToeWinner(next).winner) {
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
    <div className="flex-1 flex flex-col justify-between p-4 bg-canvas">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
            {isRtl ? 'إكس أو · مستوى صعب' : 'X / O · MINIMAX HARD AI'}
          </div>
          <div className="text-sm font-display font-bold text-ink mt-0.5">
            {statusText}
          </div>
        </div>

        <button
          type="button"
          onClick={resetGame}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-surface border border-border-strong text-[11px] font-medium text-ink hover:bg-elevated transition-colors"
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
