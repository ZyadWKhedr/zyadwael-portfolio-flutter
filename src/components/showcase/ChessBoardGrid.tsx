import React from 'react';
import type { ChessBoard, ChessMove } from '@/lib/chessEngine';
import { ChessPieceSvg } from './ChessPieceSvg';

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

interface ChessBoardGridProps {
  board: ChessBoard;
  selectedSq: number | null;
  checkedKingSq: number | null;
  movesFromSelected: ChessMove[];
  lastMove: { from: number; to: number } | null;
  darkMode: boolean;
  onSquareClick: (sq: number) => void;
}

export const ChessBoardGrid: React.FC<ChessBoardGridProps> = ({
  board,
  selectedSq,
  checkedKingSq,
  movesFromSelected,
  lastMove,
  darkMode,
  onSquareClick,
}) => {
  return (
    <div
      dir="ltr"
      style={{ aspectRatio: '1 / 1' }}
      className={`w-full shrink-0 grid grid-cols-8 grid-rows-8 rounded-lg overflow-hidden border ${
        darkMode ? 'border-[#353933]' : 'border-[#D5D2C8]'
      }`}
    >
      {board.map((piece, sq) => {
        const r = Math.floor(sq / 8);
        const c = sq % 8;
        const isDark = (r + c) % 2 === 1;
        const isSelected = selectedSq === sq;
        const isCheckedKing = checkedKingSq === sq;
        const isLegalTarget = movesFromSelected.some((m) => m.to === sq);
        const isLast = lastMove?.from === sq || lastMove?.to === sq;

        const baseBg = isSelected
          ? 'bg-[#D6C36B]'
          : isLast
            ? isDark ? 'bg-[#86A468]' : 'bg-[#D9E1A9]'
            : isDark ? 'bg-[#6F8F69]' : 'bg-[#EDEAE0]';

        return (
          <button
            key={sq}
            type="button"
            onClick={() => onSquareClick(sq)}
            aria-label={`Square ${FILES[c]}${8 - r}`}
            className={`relative w-full h-full min-w-0 min-h-0 overflow-hidden flex items-center justify-center focus:outline-none ${baseBg}`}
          >
            {isCheckedKing && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle, rgba(220, 38, 38, 0.72) 0%, rgba(220, 38, 38, 0.55) 58%, rgba(220, 38, 38, 0.22) 100%)',
                }}
              />
            )}

            {c === 0 && (
              <span
                className={`absolute top-[2px] left-[3px] text-[8px] font-mono font-semibold leading-none pointer-events-none z-10 ${
                  isDark ? 'text-[#EDEAE0]/80' : 'text-[#4C6248]/80'
                }`}
              >
                {8 - r}
              </span>
            )}
            {r === 7 && (
              <span
                className={`absolute bottom-[2px] right-[3px] text-[8px] font-mono font-semibold leading-none pointer-events-none z-10 ${
                  isDark ? 'text-[#EDEAE0]/80' : 'text-[#4C6248]/80'
                }`}
              >
                {FILES[c]}
              </span>
            )}

            {piece && (
              <span className="relative z-[1] w-full h-full flex items-center justify-center pointer-events-none">
                <ChessPieceSvg piece={piece} />
              </span>
            )}

            {isLegalTarget && (
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute z-10 rounded-full ${
                  piece
                    ? 'inset-[6%] border-[3px] sm:border-[3.5px] border-black/25'
                    : 'w-[24%] h-[24%] bg-black/[0.22]'
                }`}
              />
            )}
          </button>
        );
      })}
    </div>
  );
};
