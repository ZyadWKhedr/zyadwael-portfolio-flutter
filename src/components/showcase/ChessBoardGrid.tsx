import React from 'react';
import type { ChessBoard, ChessMove } from '@/lib/chessEngine';
import { ChessPieceSvg } from './ChessPieceSvg';

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

interface ChessBoardGridProps {
  board: ChessBoard;
  selectedSq: number | null;
  movesFromSelected: ChessMove[];
  lastMove: { from: number; to: number } | null;
  darkMode: boolean;
  onSquareClick: (sq: number) => void;
}

export const ChessBoardGrid: React.FC<ChessBoardGridProps> = ({
  board,
  selectedSq,
  movesFromSelected,
  lastMove,
  darkMode,
  onSquareClick,
}) => {
  return (
    <div
      dir="ltr"
      className={`w-full aspect-square grid grid-cols-8 rounded-lg overflow-hidden border my-1 ${
        darkMode ? 'border-[#353933]' : 'border-[#D5D2C8]'
      }`}
    >
      {board.map((piece, sq) => {
        const r = Math.floor(sq / 8);
        const c = sq % 8;
        const isDark = (r + c) % 2 === 1;
        const isSelected = selectedSq === sq;
        const isLegalTarget = movesFromSelected.some((m) => m.to === sq);
        const isLast = lastMove?.from === sq || lastMove?.to === sq;

        return (
          <button
            key={sq}
            type="button"
            onClick={() => onSquareClick(sq)}
            aria-label={`Square ${FILES[c]}${8 - r}`}
            className={`relative flex items-center justify-center focus:outline-none ${
              isSelected
                ? 'bg-[#D6C36B]'
                : isLast
                  ? isDark ? 'bg-[#86A468]' : 'bg-[#D9E1A9]'
                  : isDark ? 'bg-[#6F8F69]' : 'bg-[#EDEAE0]'
            }`}
          >
            {c === 0 && (
              <span
                className={`absolute top-[2px] left-[3px] text-[8.5px] font-mono font-semibold leading-none pointer-events-none ${
                  isDark ? 'text-[#EDEAE0]/75' : 'text-[#4C6248]/75'
                }`}
              >
                {8 - r}
              </span>
            )}
            {r === 7 && (
              <span
                className={`absolute bottom-[2px] right-[3px] text-[8.5px] font-mono font-semibold leading-none pointer-events-none ${
                  isDark ? 'text-[#EDEAE0]/75' : 'text-[#4C6248]/75'
                }`}
              >
                {FILES[c]}
              </span>
            )}

            {piece && <ChessPieceSvg piece={piece} />}

            {isLegalTarget && (
              <span
                className={`absolute rounded-full pointer-events-none ${
                  piece
                    ? 'inset-[3px] border-2 border-[#181A18]/45'
                    : 'w-2.5 h-2.5 bg-[#4F8A47]/65'
                }`}
              />
            )}
          </button>
        );
      })}
    </div>
  );
};
