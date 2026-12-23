import React, { useEffect, useMemo, useState } from 'react';
import { Undo2, RotateCcw, Cpu, ArrowUpRight, Home } from 'lucide-react';
import { applyChessMove, createInitialChessState, getLegalMoves, isInCheck, pieceSide, type ChessState } from '@/lib/chessEngine';
import { getBestChessMove } from '@/lib/chessAi';
import { computeMaterialSummary, getChessEndCopy } from '@/lib/chessSummary';
import { getGlobalStats, incrementGlobalStat } from '@/services/statsService';
import { ChessBoardGrid } from './ChessBoardGrid';
import { ChessMenuScreen } from './ChessMenuScreen';
import { ChessPlayerBar } from './ChessPlayerBar';
import { ChessGameOverModal } from './ChessGameOverModal';
import { MiniAppBackButton } from './MiniAppBackButton';

const CHESS_APP_STORE = 'https://apps.apple.com/us/app/grandmaster-chess/id6774163012';

interface ChessDemoProps {
  isRtl: boolean;
  darkMode: boolean;
  onToggleDark: () => void;
  onBack: () => void;
}

export const ChessDemo: React.FC<ChessDemoProps> = ({ isRtl, darkMode, onToggleDark, onBack }) => {
  const [view, setView] = useState<'menu' | 'board'>('menu');
  const [wins, setWins] = useState(0);
  const [history, setHistory] = useState<ChessState[]>([createInitialChessState()]);
  const [selectedSq, setSelectedSq] = useState<number | null>(null);
  const [aiThinking, setAiThinking] = useState(false);
  const [dismissedModal, setDismissedModal] = useState(false);
  const [globalWins, setGlobalWins] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    void getGlobalStats().then((stats) => { if (active && stats) setGlobalWins(stats.chess_user_wins); });
    return () => { active = false; };
  }, []);

  const state = history[history.length - 1];
  const legalMoves = useMemo(() => getLegalMoves(state), [state]);
  const inCheck = useMemo(() => isInCheck(state.board, state.turn), [state]);
  const gameOver = legalMoves.length === 0;
  const checkedKingSq = inCheck ? state.board.indexOf(state.turn === 'w' ? 'K' : 'k') : null;
  const material = useMemo(() => computeMaterialSummary(state.board), [state.board]);

  useEffect(() => {
    if (view !== 'board' || state.turn !== 'b' || gameOver) return;
    setAiThinking(true);
    const timer = setTimeout(() => {
      const aiMove = getBestChessMove(state, 3);
      if (aiMove) setHistory((prev) => [...prev, applyChessMove(state, aiMove)]);
      setAiThinking(false);
    }, 180);
    return () => clearTimeout(timer);
  }, [view, state, gameOver]);

  const movesFromSelected = selectedSq !== null
    ? legalMoves.filter((m) => m.from === selectedSq)
    : [];

  const handleSquareClick = (sq: number) => {
    if (state.turn !== 'w' || aiThinking || gameOver) return;
    const chosenMove = movesFromSelected.find((m) => m.to === sq);
    if (chosenMove) {
      const next = applyChessMove(state, chosenMove);
      if (getLegalMoves(next).length === 0 && isInCheck(next.board, 'b')) {
        setWins((w) => w + 1);
        setGlobalWins((prev) => (prev !== null ? prev + 1 : prev));
        void incrementGlobalStat('chess_user_wins').then((val) => { if (val !== null) setGlobalWins(val); });
      }
      setHistory((prev) => [...prev, next]);
      setSelectedSq(null);
      return;
    }
    setSelectedSq(pieceSide(state.board[sq]) === 'w' ? (sq === selectedSq ? null : sq) : null);
  };

  const handleUndo = () => {
    if (aiThinking || history.length <= 1) return;
    const drop = state.turn === 'w' && history.length >= 3 ? 2 : 1;
    setHistory((prev) => prev.slice(0, prev.length - drop));
    setSelectedSq(null);
    setDismissedModal(false);
  };

  const handleReset = () => {
    setHistory([createInitialChessState()]);
    setSelectedSq(null);
    setAiThinking(false);
    setDismissedModal(false);
  };

  const endCopy = getChessEndCopy(gameOver, inCheck, state.turn, isRtl);
  const statusTag = endCopy
    ? endCopy.headerStatus
    : aiThinking
      ? isRtl ? 'يفكر...' : 'Thinking...'
      : inCheck
        ? isRtl ? 'كش ملك!' : 'Check!'
        : isRtl ? 'دورك' : "White's Turn";

  const bgClass = darkMode ? 'bg-[#181A18] text-[#F2F1EC]' : 'bg-[#F5F4EE] text-[#181A18]';
  const cardClass = darkMode ? 'bg-[#232622] border-[#353933] text-[#F2F1EC]' : 'bg-white border-[#E4E2DA] text-[#181A18]';

  if (view === 'menu') {
    return (
      <div className={`flex-1 flex flex-col ${bgClass}`}>
        <ChessMenuScreen isRtl={isRtl} darkMode={darkMode} wins={wins} onToggleDark={onToggleDark} onPlayComputer={() => setView('board')} onBack={onBack} appStoreUrl={CHESS_APP_STORE} />
      </div>
    );
  }

  return (
    <div className={`flex-1 min-h-0 overflow-y-auto no-scrollbar flex flex-col justify-between gap-1.5 px-2.5 pt-2 pb-6 ${bgClass}`}>
      <div className="flex items-center justify-between px-0.5 shrink-0" dir="ltr">
        <MiniAppBackButton onClick={onBack} isRtl={isRtl} variant={darkMode ? 'dark' : 'light'} />
        <div className="text-center">
          <div className="text-xs font-display font-bold leading-tight">{isRtl ? 'ضد الكمبيوتر' : 'vs Computer'}</div>
          <div className={`text-[10px] font-mono font-semibold ${inCheck ? 'text-red-500' : 'text-[#4F8A47]'}`}>{statusTag}</div>
          {globalWins !== null && (
            <div className="text-[9.5px] font-mono opacity-65 tabular-nums">
              {isRtl ? `${globalWins.toLocaleString('en-US')} لاعب هزم هذا الذكاء` : `${globalWins.toLocaleString('en-US')} players beat this AI`}
            </div>
          )}
        </div>
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => setView('menu')} aria-label={isRtl ? 'قائمة الشطرنج' : 'Chess menu'} title={isRtl ? 'قائمة الشطرنج' : 'Chess menu'} className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-colors ${cardClass}`}>
            <Home className="w-3.5 h-3.5" />
          </button>
          <button type="button" onClick={handleReset} aria-label={isRtl ? 'إعادة' : 'Reset'} className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-colors ${cardClass}`}>
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <ChessPlayerBar
        name="Alpha-Beta AI"
        capturedPieces={material.capturedByBlack}
        advantage={material.blackAdvantage}
        darkMode={darkMode}
        leadingIcon={
          <div className="w-6 h-6 rounded-md bg-[#F5EEDB] border border-[#E6D7B3] flex items-center justify-center text-[#9A6E14] shrink-0">
            <Cpu className="w-3.5 h-3.5" />
          </div>
        }
        trailingSlot={aiThinking ? <span className="text-[10px] font-mono text-[#4F8A47] font-semibold">{isRtl ? 'جاري اللعب...' : 'Moving...'}</span> : null}
      />

      <div className="relative w-full aspect-square shrink-0">
        <ChessBoardGrid board={state.board} selectedSq={selectedSq} checkedKingSq={checkedKingSq} movesFromSelected={movesFromSelected} lastMove={state.lastMove} darkMode={darkMode} onSquareClick={handleSquareClick} />
        {endCopy && !dismissedModal && (
          <ChessGameOverModal isRtl={isRtl} darkMode={darkMode} headline={endCopy.headline} subtitle={endCopy.subtitle} onPlayAgain={handleReset} onReviewBoard={() => setDismissedModal(true)} />
        )}
      </div>

      <ChessPlayerBar
        name={isRtl ? 'أنت (الأبيض)' : 'You (White)'}
        capturedPieces={material.capturedByWhite}
        advantage={material.whiteAdvantage}
        darkMode={darkMode}
        trailingSlot={
          <button
            type="button"
            onClick={handleUndo}
            disabled={aiThinking || history.length <= 1}
            aria-label={isRtl ? 'تراجع' : 'Undo move'}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-medium disabled:opacity-40 transition-colors shrink-0 ${cardClass}`}
          >
            <Undo2 className="w-3 h-3" />
            <span>{isRtl ? 'تراجع' : 'Undo'}</span>
          </button>
        }
      />

      <a
        href={CHESS_APP_STORE}
        target="_blank"
        rel="noopener noreferrer"
        className={`shrink-0 rounded-full border px-3.5 py-1.5 flex items-center justify-center gap-1.5 text-[11px] font-medium whitespace-nowrap transition-colors ${cardClass}`}
      >
        <span>{isRtl ? 'حمّل Grandmaster Chess' : 'Download Grandmaster Chess'}</span>
        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
      </a>
    </div>
  );
};

export default ChessDemo;
