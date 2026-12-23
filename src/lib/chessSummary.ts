import type { ChessBoard, PieceCode, Side } from '@/lib/chessEngine';

const PIECE_VALUES: Record<string, number> = {
  P: 1,
  N: 3,
  B: 3,
  R: 5,
  Q: 9,
};

const START_COUNTS: Record<'Q' | 'R' | 'B' | 'N' | 'P', number> = {
  Q: 1,
  R: 2,
  B: 2,
  N: 2,
  P: 8,
};

export function computeMaterialSummary(board: ChessBoard) {
  const counts: Record<string, number> = {};
  let whitePts = 0;
  let blackPts = 0;

  for (const p of board) {
    if (!p) continue;
    counts[p] = (counts[p] || 0) + 1;
    const val = PIECE_VALUES[p.toUpperCase()] || 0;
    if (p === p.toUpperCase()) whitePts += val;
    else blackPts += val;
  }

  const capturedByWhite: PieceCode[] = [];
  const capturedByBlack: PieceCode[] = [];

  (['Q', 'R', 'B', 'N', 'P'] as const).forEach((type) => {
    const blackPiece = type.toLowerCase() as PieceCode;
    const whiteMissing = Math.max(0, START_COUNTS[type] - (counts[type] || 0));
    const blackMissing = Math.max(0, START_COUNTS[type] - (counts[blackPiece] || 0));

    for (let i = 0; i < blackMissing; i++) capturedByWhite.push(blackPiece);
    for (let i = 0; i < whiteMissing; i++) capturedByBlack.push(type);
  });

  return {
    capturedByWhite,
    capturedByBlack,
    whiteAdvantage: whitePts > blackPts ? whitePts - blackPts : 0,
    blackAdvantage: blackPts > whitePts ? blackPts - whitePts : 0,
  };
}

export function getChessEndCopy(
  gameOver: boolean,
  inCheck: boolean,
  turn: Side,
  isRtl: boolean
) {
  if (!gameOver) return null;
  if (inCheck && turn === 'w') {
    return {
      headline: isRtl ? 'فاز الذكاء الاصطناعي!' : 'AI Wins!',
      subtitle: isRtl ? 'كش مات' : 'Checkmate',
      headerStatus: isRtl ? 'كش مات · فاز AI' : 'Checkmate · AI Wins',
    };
  }
  if (inCheck) {
    return {
      headline: isRtl ? 'أنت الفائز!' : 'You Win!',
      subtitle: isRtl ? 'كش مات' : 'Checkmate',
      headerStatus: isRtl ? 'كش مات · فزت!' : 'Checkmate · You Win',
    };
  }
  return {
    headline: isRtl ? 'تعادل' : 'Draw',
    subtitle: isRtl ? 'جمود' : 'Stalemate',
    headerStatus: isRtl ? 'تعادل · جمود' : 'Stalemate · Draw',
  };
}
