import React from 'react';
import type { PieceCode } from '@/lib/chessEngine';
import { ChessPieceSvg } from './ChessPieceSvg';

interface ChessPlayerBarProps {
  name: string;
  capturedPieces: PieceCode[];
  advantage: number;
  darkMode: boolean;
  leadingIcon?: React.ReactNode;
  trailingSlot?: React.ReactNode;
}

export const ChessPlayerBar: React.FC<ChessPlayerBarProps> = ({
  name,
  capturedPieces,
  advantage,
  darkMode,
  leadingIcon,
  trailingSlot,
}) => {
  const badgeClass = darkMode
    ? 'bg-[#2C302B] text-[#C8CBC2]'
    : 'bg-[#E5E3D9] text-[#4E514A]';

  return (
    <div className="flex items-center justify-between gap-2 px-0.5 min-h-[28px] shrink-0">
      <div className="flex items-center gap-2 min-w-0">
        {leadingIcon}
        <div className="min-w-0">
          <div className="text-xs font-display font-semibold leading-tight truncate">{name}</div>
          {(capturedPieces.length > 0 || advantage > 0) && (
            <div className="flex items-center gap-1.5 mt-0.5" dir="ltr">
              {capturedPieces.length > 0 && (
                <div className="flex items-center -space-x-1">
                  {capturedPieces.map((piece, idx) => (
                    <span
                      key={`${piece}-${idx}`}
                      className="w-3.5 h-3.5 inline-flex items-center justify-center shrink-0"
                    >
                      <ChessPieceSvg piece={piece} />
                    </span>
                  ))}
                </div>
              )}
              {advantage > 0 && (
                <span className={`text-[10px] font-mono font-bold px-1.5 py-px rounded ${badgeClass}`}>
                  +{advantage}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
      {trailingSlot}
    </div>
  );
};
