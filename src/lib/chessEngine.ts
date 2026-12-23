export type Side = 'w' | 'b';
export type PieceCode = 'P' | 'N' | 'B' | 'R' | 'Q' | 'K' | 'p' | 'n' | 'b' | 'r' | 'q' | 'k';
export type ChessBoard = (PieceCode | null)[];

export interface CastlingRights {
  wK: boolean;
  wQ: boolean;
  bK: boolean;
  bQ: boolean;
}

export interface ChessMove {
  from: number;
  to: number;
  promotion?: 'Q' | 'q';
  enPassant?: boolean;
  castle?: 'K' | 'Q' | 'k' | 'q';
}

export interface ChessState {
  board: ChessBoard;
  turn: Side;
  castling: CastlingRights;
  enPassant: number | null;
  lastMove: { from: number; to: number } | null;
}

const INITIAL_FEN_BOARD: ChessBoard = [
  'r', 'n', 'b', 'q', 'k', 'b', 'n', 'r',
  'p', 'p', 'p', 'p', 'p', 'p', 'p', 'p',
  ...Array<null>(32).fill(null),
  'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P',
  'R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R',
];

export const createInitialChessState = (): ChessState => ({
  board: [...INITIAL_FEN_BOARD],
  turn: 'w',
  castling: { wK: true, wQ: true, bK: true, bQ: true },
  enPassant: null,
  lastMove: null,
});

export const pieceSide = (p: PieceCode | null): Side | null =>
  p === null ? null : p === p.toUpperCase() ? 'w' : 'b';

const inBounds = (r: number, c: number) => r >= 0 && r < 8 && c >= 0 && c < 8;

export function isSquareAttacked(board: ChessBoard, sq: number, bySide: Side): boolean {
  const tr = Math.floor(sq / 8);
  const tc = sq % 8;

  const pawnDir = bySide === 'w' ? 1 : -1;
  const pawnChar = bySide === 'w' ? 'P' : 'p';
  for (const dc of [-1, 1]) {
    if (inBounds(tr + pawnDir, tc + dc) && board[(tr + pawnDir) * 8 + (tc + dc)] === pawnChar) {
      return true;
    }
  }

  const knightChar = bySide === 'w' ? 'N' : 'n';
  for (const [dr, dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
    if (inBounds(tr + dr, tc + dc) && board[(tr + dr) * 8 + (tc + dc)] === knightChar) return true;
  }
  const kingChar = bySide === 'w' ? 'K' : 'k';
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if ((dr || dc) && inBounds(tr + dr, tc + dc) && board[(tr + dr) * 8 + (tc + dc)] === kingChar) return true;
    }
  }
  const rays: [number[][], string[]][] = [
    [[[-1,-1],[-1,1],[1,-1],[1,1]], bySide === 'w' ? ['B', 'Q'] : ['b', 'q']],
    [[[-1,0],[1,0],[0,-1],[0,1]], bySide === 'w' ? ['R', 'Q'] : ['r', 'q']],
  ];
  for (const [dirs, attackers] of rays) {
    for (const [dr, dc] of dirs) {
      let r = tr + dr, c = tc + dc;
      while (inBounds(r, c)) {
        const p = board[r * 8 + c];
        if (p) { if (attackers.includes(p)) return true; break; }
        r += dr; c += dc;
      }
    }
  }
  return false;
}

export function isInCheck(board: ChessBoard, side: Side): boolean {
  const kingIdx = board.indexOf(side === 'w' ? 'K' : 'k');
  if (kingIdx === -1) return false;
  return isSquareAttacked(board, kingIdx, side === 'w' ? 'b' : 'w');
}

export function applyChessMove(state: ChessState, move: ChessMove): ChessState {
  const board = [...state.board];
  const piece = board[move.from]!;
  const castling = { ...state.castling };
  let enPassant: number | null = null;

  board[move.to] = move.promotion ?? piece;
  board[move.from] = null;

  if (move.enPassant) {
    const capSq = state.turn === 'w' ? move.to + 8 : move.to - 8;
    board[capSq] = null;
  }

  if (move.castle === 'K') { board[61] = 'R'; board[63] = null; }
  else if (move.castle === 'Q') { board[59] = 'R'; board[56] = null; }
  else if (move.castle === 'k') { board[5] = 'r'; board[7] = null; }
  else if (move.castle === 'q') { board[3] = 'r'; board[0] = null; }

  if ((piece === 'P' || piece === 'p') && Math.abs(move.to - move.from) === 16) {
    enPassant = (move.from + move.to) / 2;
  }

  if (piece === 'K') { castling.wK = false; castling.wQ = false; }
  if (piece === 'k') { castling.bK = false; castling.bQ = false; }
  if (move.from === 63 || move.to === 63) castling.wK = false;
  if (move.from === 56 || move.to === 56) castling.wQ = false;
  if (move.from === 7 || move.to === 7) castling.bK = false;
  if (move.from === 0 || move.to === 0) castling.bQ = false;

  return {
    board,
    turn: state.turn === 'w' ? 'b' : 'w',
    castling,
    enPassant,
    lastMove: { from: move.from, to: move.to },
  };
}

function generatePseudoMoves(state: ChessState): ChessMove[] {
  const { board, turn, castling, enPassant } = state;
  const moves: ChessMove[] = [];
  const enemy: Side = turn === 'w' ? 'b' : 'w';

  for (let sq = 0; sq < 64; sq++) {
    const p = board[sq];
    if (!p || pieceSide(p) !== turn) continue;
    const r = Math.floor(sq / 8), c = sq % 8;
    const type = p.toUpperCase();

    if (type === 'P') {
      const dir = turn === 'w' ? -1 : 1;
      const startRow = turn === 'w' ? 6 : 1;
      const promoRow = turn === 'w' ? 0 : 7;
      const promoChar: 'Q' | 'q' = turn === 'w' ? 'Q' : 'q';
      const fwd = (r + dir) * 8 + c;
      if (inBounds(r + dir, c) && !board[fwd]) {
        moves.push({ from: sq, to: fwd, promotion: r + dir === promoRow ? promoChar : undefined });
        const fwd2 = (r + 2 * dir) * 8 + c;
        if (r === startRow && !board[fwd2]) moves.push({ from: sq, to: fwd2 });
      }
      for (const dc of [-1, 1]) {
        if (!inBounds(r + dir, c + dc)) continue;
        const cap = (r + dir) * 8 + (c + dc);
        if (pieceSide(board[cap]) === enemy) {
          moves.push({ from: sq, to: cap, promotion: r + dir === promoRow ? promoChar : undefined });
        } else if (cap === enPassant) {
          moves.push({ from: sq, to: cap, enPassant: true });
        }
      }
    } else if (type === 'N') {
      for (const [dr, dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
        if (!inBounds(r + dr, c + dc)) continue;
        const to = (r + dr) * 8 + (c + dc);
        if (pieceSide(board[to]) !== turn) moves.push({ from: sq, to });
      }
    } else if (type === 'K') {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if ((!dr && !dc) || !inBounds(r + dr, c + dc)) continue;
          const to = (r + dr) * 8 + (c + dc);
          if (pieceSide(board[to]) !== turn) moves.push({ from: sq, to });
        }
      }
      if (turn === 'w' && sq === 60 && !isInCheck(board, 'w')) {
        if (castling.wK && !board[61] && !board[62] && board[63] === 'R' && !isSquareAttacked(board, 61, 'b') && !isSquareAttacked(board, 62, 'b')) moves.push({ from: 60, to: 62, castle: 'K' });
        if (castling.wQ && !board[59] && !board[58] && !board[57] && board[56] === 'R' && !isSquareAttacked(board, 59, 'b') && !isSquareAttacked(board, 58, 'b')) moves.push({ from: 60, to: 58, castle: 'Q' });
      }
      if (turn === 'b' && sq === 4 && !isInCheck(board, 'b')) {
        if (castling.bK && !board[5] && !board[6] && board[7] === 'r' && !isSquareAttacked(board, 5, 'w') && !isSquareAttacked(board, 6, 'w')) moves.push({ from: 4, to: 6, castle: 'k' });
        if (castling.bQ && !board[3] && !board[2] && !board[1] && board[0] === 'r' && !isSquareAttacked(board, 3, 'w') && !isSquareAttacked(board, 2, 'w')) moves.push({ from: 4, to: 2, castle: 'q' });
      }
    } else {
      const dirs = type === 'B' ? [[-1,-1],[-1,1],[1,-1],[1,1]] : type === 'R' ? [[-1,0],[1,0],[0,-1],[0,1]] : [[-1,-1],[-1,1],[1,-1],[1,1],[-1,0],[1,0],[0,-1],[0,1]];
      for (const [dr, dc] of dirs) {
        let nr = r + dr, nc = c + dc;
        while (inBounds(nr, nc)) {
          const to = nr * 8 + nc;
          if (!board[to]) moves.push({ from: sq, to });
          else { if (pieceSide(board[to]) === enemy) moves.push({ from: sq, to }); break; }
          nr += dr; nc += dc;
        }
      }
    }
  }
  return moves;
}

export function getLegalMoves(state: ChessState): ChessMove[] {
  return generatePseudoMoves(state).filter((m) => !isInCheck(applyChessMove(state, m).board, state.turn));
}
