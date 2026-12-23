import React, { useEffect, useState } from 'react';
import { Undo2, RotateCcw, ArrowUpRight } from 'lucide-react';
import {
  applyChessMove,
  createInitialChessState,
  getLegalMoves,
  isInCheck,
  pieceSide,
  type ChessMove,
  type ChessState,
  type PieceCode,
} from '@/lib/chessEngine';
import { getBestChessMove } from '@/lib/chessAi';

const PIECE_GLYPHS: Record<PieceCode, string> = {
  K: '♔', Q: '♕', R: '♖', B: '♗', N: '♘', P: '♙',
  k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟',
};

const CHESS_APP_STORE = 'https://apps.apple.com/us/app/grandmaster-chess/id6774163012';

interface ChessDemoProps {
  isRtl: boolean;
}

export const ChessDemo: React.FC<ChessDemoProps> = ({ isRtl }) => {
  const [history, setHistory] = useState<ChessState[]>([createInitialChessState()]);
  const [selectedSq, setSelectedSq] = useState<number | null>(null);
  const [aiThinking, setAiThinking] = useState(false);

  const state = history[history.length - 1];
  const legalMoves = getLegalMoves(state);
  const inCheck = isInCheck(state.board, state.turn);
  const gameOver = legalMoves.length === 0;

  useEffect(() => {
    if (state.turn !== 'b' || gameOver) return;
    setAiThinking(true);
    const timer = setTimeout(() => {
      const aiMove = getBestChessMove(state, 3);
      if (aiMove) {
        setHistory((prev) => [...prev, applyChessMove(prev[prev.length - 1], aiMove)]);
      }
      setAiThinking(false);
    }, 180);
    return () => clearTimeout(timer);
  }, [state, gameOver]);

  const movesFromSelected = selectedSq !== null
    ? legalMoves.filter((m) => m.from === selectedSq)
    : [];

  const handleSquareClick = (sq: number) => {
    if (state.turn !== 'w' || aiThinking || gameOver) return;
    const chosenMove: ChessMove | undefined = movesFromSelected.find((m) => m.to === sq);
    if (chosenMove) {
      setHistory((prev) => [...prev, applyChessMove(state, chosenMove)]);
      setSelectedSq(null);
      return;
    }
    if (pieceSide(state.board[sq]) === 'w') {
      setSelectedSq(sq === selectedSq ? null : sq);
    } else {
      setSelectedSq(null);
    }
  };

  const handleUndo = () => {
    if (aiThinking || history.length <= 1) return;
    const drop = state.turn === 'w' && history.length >= 3 ? 2 : 1;
    setHistory((prev) => prev.slice(0, prev.length - drop));
    setSelectedSq(null);
  };

  const handleReset = () => {
    setHistory([createInitialChessState()]);
    setSelectedSq(null);
    setAiThinking(false);
  };

  const statusText = (() => {
    if (gameOver && inCheck) {
      return state.turn === 'w'
        ? isRtl ? 'كش مات · فاز الذكاء الاصطناعي' : 'Checkmate · AI wins'
        : isRtl ? 'كش مات · فزت!' : 'Checkmate · You win!';
    }
    if (gameOver) return isRtl ? 'تعادل (Stalemate)' : 'Stalemate';
    if (aiThinking) return isRtl ? 'الذكاء الاصطناعي يفكر...' : 'AI thinking...';
    if (inCheck) return isRtl ? 'كش ملك · دورك' : 'Check · Your turn';
    return isRtl ? 'دورك (الأبيض)' : 'Your turn (White)';
  })();

  return (
    <div className="flex-1 flex flex-col justify-between p-3.5 bg-canvas">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
            {isRtl ? 'الشطرنج · AI صعب' : 'CHESS · ALPHA-BETA AI'}
          </div>
          <div className="text-xs font-display font-bold text-ink truncate">
            {statusText}
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleUndo}
            disabled={aiThinking || history.length <= 1}
            aria-label={isRtl ? 'تراجع' : 'Undo move'}
            className="p-1.5 rounded-lg bg-surface border border-border-strong text-ink hover:bg-elevated disabled:opacity-40 transition-colors"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label={isRtl ? 'إعادة' : 'Reset board'}
            className="p-1.5 rounded-lg bg-surface border border-border-strong text-ink hover:bg-elevated transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 8x8 Chess Board */}
      <div
        dir="ltr"
        className="w-full max-w-[276px] aspect-square mx-auto grid grid-cols-8 rounded-lg overflow-hidden border border-border-strong my-1.5"
      >
        {state.board.map((piece, sq) => {
          const r = Math.floor(sq / 8);
          const c = sq % 8;
          const isDark = (r + c) % 2 === 1;
          const isSelected = selectedSq === sq;
          const isLegalTarget = movesFromSelected.some((m) => m.to === sq);
          const isLast = state.lastMove?.from === sq || state.lastMove?.to === sq;
          const isWhitePiece = pieceSide(piece) === 'w';

          return (
            <button
              key={sq}
              type="button"
              onClick={() => handleSquareClick(sq)}
              aria-label={`Square ${sq}`}
              className={`relative flex items-center justify-center text-[20px] leading-none select-none focus:outline-none ${
                isSelected
                  ? 'bg-[#A88F52]'
                  : isLast
                    ? isDark ? 'bg-[#6F7B63]' : 'bg-[#B9C49B]'
                    : isDark ? 'bg-[#4E5966]' : 'bg-[#DCE0E5]'
              }`}
            >
              {piece && (
                <span
                  className={
                    isWhitePiece
                      ? 'text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.65)]'
                      : 'text-[#141619]'
                  }
                >
                  {PIECE_GLYPHS[piece]}
                </span>
              )}
              {isLegalTarget && (
                <span
                  className={`absolute rounded-full pointer-events-none ${
                    piece
                      ? 'inset-0.5 border-2 border-[#111111]/45'
                      : 'w-2.5 h-2.5 bg-[#111111]/35'
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* App Store CTA */}
      <a
        href={CHESS_APP_STORE}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-xl bg-surface border border-border-strong px-3 py-2 flex items-center justify-between gap-2 text-[10.5px] font-medium text-ink hover:bg-elevated transition-colors text-start"
      >
        <span className="leading-snug">
          {isRtl
            ? '١٢ مستوى ذكاء (٢٠٠–٢٨٠٠ ELO) وألغاز يومية؟ حمّل Grandmaster Chess'
            : 'Want 12 AI bots (200–2800 ELO), puzzles & Wi-Fi multiplayer? Download'}
        </span>
        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
      </a>
    </div>
  );
};

export default ChessDemo;
