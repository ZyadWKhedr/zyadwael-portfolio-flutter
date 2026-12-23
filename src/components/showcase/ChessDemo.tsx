import React, { useEffect, useState } from 'react';
import { ChevronLeft, Undo2, RotateCcw, Cpu, ArrowUpRight } from 'lucide-react';
import {
  applyChessMove,
  createInitialChessState,
  getLegalMoves,
  isInCheck,
  pieceSide,
  type ChessMove,
  type ChessState,
} from '@/lib/chessEngine';
import { getBestChessMove } from '@/lib/chessAi';
import { ChessBoardGrid } from './ChessBoardGrid';
import { ChessMenuScreen } from './ChessMenuScreen';

const CHESS_APP_STORE = 'https://apps.apple.com/us/app/grandmaster-chess/id6774163012';

interface ChessDemoProps {
  isRtl: boolean;
}

export const ChessDemo: React.FC<ChessDemoProps> = ({ isRtl }) => {
  const [view, setView] = useState<'menu' | 'board'>('menu');
  const [darkMode, setDarkMode] = useState(false);
  const [wins, setWins] = useState(0);
  const [history, setHistory] = useState<ChessState[]>([createInitialChessState()]);
  const [selectedSq, setSelectedSq] = useState<number | null>(null);
  const [aiThinking, setAiThinking] = useState(false);

  const state = history[history.length - 1];
  const legalMoves = getLegalMoves(state);
  const inCheck = isInCheck(state.board, state.turn);
  const gameOver = legalMoves.length === 0;

  useEffect(() => {
    if (view !== 'board' || state.turn !== 'b' || gameOver) return;
    setAiThinking(true);
    const timer = setTimeout(() => {
      const aiMove = getBestChessMove(state, 3);
      if (aiMove) {
        const next = applyChessMove(state, aiMove);
        setHistory((prev) => [...prev, next]);
      }
      setAiThinking(false);
    }, 180);
    return () => clearTimeout(timer);
  }, [view, state, gameOver]);

  const movesFromSelected = selectedSq !== null
    ? legalMoves.filter((m) => m.from === selectedSq)
    : [];

  const handleSquareClick = (sq: number) => {
    if (state.turn !== 'w' || aiThinking || gameOver) return;
    const chosenMove: ChessMove | undefined = movesFromSelected.find((m) => m.to === sq);
    if (chosenMove) {
      const next = applyChessMove(state, chosenMove);
      if (getLegalMoves(next).length === 0 && isInCheck(next.board, 'b')) {
        setWins((w) => w + 1);
      }
      setHistory((prev) => [...prev, next]);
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

  const statusTag = (() => {
    if (gameOver && inCheck) return state.turn === 'w' ? (isRtl ? 'كش مات · AI' : 'Checkmate') : (isRtl ? 'فزت!' : 'You win!');
    if (gameOver) return isRtl ? 'تعادل' : 'Stalemate';
    if (aiThinking) return isRtl ? 'يفكر...' : 'Thinking...';
    if (inCheck) return isRtl ? 'كش ملك' : 'Check';
    return isRtl ? 'دورك' : "White's Turn";
  })();

  const bgClass = darkMode ? 'bg-[#181A18] text-[#F2F1EC]' : 'bg-[#F5F4EE] text-[#181A18]';
  const cardClass = darkMode ? 'bg-[#232622] border-[#353933] text-[#F2F1EC]' : 'bg-white border-[#E4E2DA] text-[#181A18]';

  if (view === 'menu') {
    return (
      <div className={`flex-1 flex flex-col ${bgClass}`}>
        <ChessMenuScreen
          isRtl={isRtl}
          darkMode={darkMode}
          wins={wins}
          onToggleDark={() => setDarkMode((d) => !d)}
          onPlayComputer={() => setView('board')}
          appStoreUrl={CHESS_APP_STORE}
        />
      </div>
    );
  }

  return (
    <div className={`flex-1 flex flex-col justify-between px-2.5 py-2 ${bgClass}`}>
      {/* Header Bar */}
      <div className="flex items-center justify-between px-1" dir="ltr">
        <button
          type="button"
          onClick={() => setView('menu')}
          aria-label={isRtl ? 'العودة للقائمة' : 'Back to menu'}
          className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-colors ${cardClass}`}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="text-center">
          <div className="text-xs font-display font-bold leading-tight">
            {isRtl ? 'ضد الكمبيوتر' : 'vs Computer'}
          </div>
          <div className="text-[10px] font-mono text-[#4F8A47] font-semibold">
            {statusTag}
          </div>
        </div>

        <button
          type="button"
          onClick={handleReset}
          aria-label={isRtl ? 'إعادة' : 'Reset'}
          className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-colors ${cardClass}`}
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Top Player Bar */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-[#F5EEDB] border border-[#E6D7B3] flex items-center justify-center text-[#9A6E14]">
            <Cpu className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-display font-semibold">Alpha-Beta AI</span>
        </div>
        {aiThinking && (
          <span className="text-[10px] font-mono text-[#4F8A47] font-semibold">
            {isRtl ? 'جاري اللعب...' : 'Moving...'}
          </span>
        )}
      </div>

      <ChessBoardGrid
        board={state.board}
        selectedSq={selectedSq}
        movesFromSelected={movesFromSelected}
        lastMove={state.lastMove}
        darkMode={darkMode}
        onSquareClick={handleSquareClick}
      />

      {/* Bottom Player Bar */}
      <div className="flex items-center justify-between px-1">
        <span className="text-xs font-display font-semibold">
          {isRtl ? 'أنت (الأبيض)' : 'You (White)'}
        </span>
        <button
          type="button"
          onClick={handleUndo}
          disabled={aiThinking || history.length <= 1}
          aria-label={isRtl ? 'تراجع' : 'Undo move'}
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-medium disabled:opacity-40 transition-colors ${cardClass}`}
        >
          <Undo2 className="w-3 h-3" />
          <span>{isRtl ? 'تراجع' : 'Undo'}</span>
        </button>
      </div>

      {/* Compact Single-Line App Store Pill */}
      <a
        href={CHESS_APP_STORE}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-1 rounded-full border px-3.5 py-1.5 flex items-center justify-center gap-1.5 text-[11px] font-medium whitespace-nowrap transition-colors ${cardClass}`}
      >
        <span>{isRtl ? 'حمّل Grandmaster Chess' : 'Download Grandmaster Chess'}</span>
        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
      </a>
    </div>
  );
};

export default ChessDemo;
