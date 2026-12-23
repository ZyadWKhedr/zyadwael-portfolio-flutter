import {
  applyChessMove,
  getLegalMoves,
  isInCheck,
  type ChessBoard,
  type ChessMove,
  type ChessState,
  type PieceCode,
} from './chessEngine';

const PIECE_VALUES: Record<string, number> = {
  P: 100,
  N: 320,
  B: 330,
  R: 500,
  Q: 900,
  K: 20000,
};

const PAWN_PST = [
  0,  0,  0,  0,  0,  0,  0,  0,
  50, 50, 50, 50, 50, 50, 50, 50,
  10, 10, 20, 30, 30, 20, 10, 10,
  5,  5, 10, 25, 25, 10,  5,  5,
  0,  0,  0, 20, 20,  0,  0,  0,
  5, -5,-10,  0,  0,-10, -5,  5,
  5, 10, 10,-20,-20, 10, 10,  5,
  0,  0,  0,  0,  0,  0,  0,  0,
];

const KNIGHT_PST = [
  -50,-40,-30,-30,-30,-30,-40,-50,
  -40,-20,  0,  0,  0,  0,-20,-40,
  -30,  0, 10, 15, 15, 10,  0,-30,
  -30,  5, 15, 20, 20, 15,  5,-30,
  -30,  0, 15, 20, 20, 15,  0,-30,
  -30,  5, 10, 15, 15, 10,  5,-30,
  -40,-20,  0,  5,  5,  0,-20,-40,
  -50,-40,-30,-30,-30,-30,-40,-50,
];

const CENTER_PST = [
  -20,-10,-10, -5, -5,-10,-10,-20,
  -10,  0,  5,  0,  0,  0,  0,-10,
  -10,  5, 10, 10, 10, 10,  5,-10,
  -5,   0, 10, 15, 15, 10,  0, -5,
  0,    0, 10, 15, 15, 10,  0, -5,
  -10,  5, 10, 10, 10, 10,  5,-10,
  -10,  0,  0,  0,  0,  0,  0,-10,
  -20,-10,-10, -5, -5,-10,-10,-20,
];

function positionalBonus(piece: PieceCode, sq: number): number {
  const isWhite = piece === piece.toUpperCase();
  const idx = isWhite ? sq : (7 - Math.floor(sq / 8)) * 8 + (sq % 8);
  const type = piece.toUpperCase();
  if (type === 'P') return PAWN_PST[idx];
  if (type === 'N') return KNIGHT_PST[idx];
  if (type === 'B' || type === 'Q') return CENTER_PST[idx];
  return 0;
}

function evaluateBoard(board: ChessBoard): number {
  let score = 0;
  for (let i = 0; i < 64; i++) {
    const p = board[i];
    if (!p) continue;
    const isWhite = p === p.toUpperCase();
    const val = PIECE_VALUES[p.toUpperCase()] + positionalBonus(p, i);
    score += isWhite ? val : -val;
  }
  return score;
}

function orderMoves(board: ChessBoard, moves: ChessMove[]): ChessMove[] {
  return [...moves].sort((a, b) => {
    const scoreA = (board[a.to] ? PIECE_VALUES[board[a.to]!.toUpperCase()] : 0) + (a.promotion ? 800 : 0);
    const scoreB = (board[b.to] ? PIECE_VALUES[board[b.to]!.toUpperCase()] : 0) + (b.promotion ? 800 : 0);
    return scoreB - scoreA;
  });
}

function alphaBeta(
  state: ChessState,
  depth: number,
  alpha: number,
  beta: number,
  maximizingWhite: boolean
): number {
  const legalMoves = getLegalMoves(state);
  if (legalMoves.length === 0) {
    if (isInCheck(state.board, state.turn)) {
      return maximizingWhite ? -50000 - depth : 50000 + depth;
    }
    return 0; // Stalemate
  }

  if (depth === 0) {
    return evaluateBoard(state.board);
  }

  const ordered = orderMoves(state.board, legalMoves);

  if (maximizingWhite) {
    let best = -Infinity;
    for (const move of ordered) {
      const next = applyChessMove(state, move);
      best = Math.max(best, alphaBeta(next, depth - 1, alpha, beta, false));
      alpha = Math.max(alpha, best);
      if (beta <= alpha) break;
    }
    return best;
  }

  let best = Infinity;
  for (const move of ordered) {
    const next = applyChessMove(state, move);
    best = Math.min(best, alphaBeta(next, depth - 1, alpha, beta, true));
    beta = Math.min(beta, best);
    if (beta <= alpha) break;
  }
  return best;
}

export function getBestChessMove(state: ChessState, depth = 3): ChessMove | null {
  const legalMoves = orderMoves(state.board, getLegalMoves(state));
  if (legalMoves.length === 0) return null;

  const isWhite = state.turn === 'w';
  let bestMove = legalMoves[0];
  let bestScore = isWhite ? -Infinity : Infinity;

  for (const move of legalMoves) {
    const next = applyChessMove(state, move);
    const score = alphaBeta(next, depth - 1, -Infinity, Infinity, !isWhite);
    if ((isWhite && score > bestScore) || (!isWhite && score < bestScore)) {
      bestScore = score;
      bestMove = move;
    }
  }

  return bestMove;
}
