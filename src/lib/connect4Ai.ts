export const C4_ROWS = 6;
export const C4_COLS = 7;

export type C4Player = 1 | 2; // 1 = human, 2 = AI
export type C4Cell = 0 | C4Player;

const COL_ORDER = [3, 2, 4, 1, 5, 0, 6];

export function createConnect4Board(): C4Cell[] {
  return Array<C4Cell>(C4_ROWS * C4_COLS).fill(0);
}

export function getDropRow(board: C4Cell[], col: number): number {
  for (let r = C4_ROWS - 1; r >= 0; r--) {
    if (board[r * C4_COLS + col] === 0) return r;
  }
  return -1;
}

export function checkConnect4Winner(board: C4Cell[]): {
  winner: C4Player | 'draw' | null;
  line: number[] | null;
} {
  const dirs = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1],
  ];

  for (let r = 0; r < C4_ROWS; r++) {
    for (let c = 0; c < C4_COLS; c++) {
      const player = board[r * C4_COLS + c];
      if (!player) continue;

      for (const [dr, dc] of dirs) {
        const r3 = r + 3 * dr;
        const c3 = c + 3 * dc;
        if (r3 < 0 || r3 >= C4_ROWS || c3 < 0 || c3 >= C4_COLS) continue;

        const line = [
          r * C4_COLS + c,
          (r + dr) * C4_COLS + (c + dc),
          (r + 2 * dr) * C4_COLS + (c + 2 * dc),
          r3 * C4_COLS + c3,
        ];
        if (line.every((idx) => board[idx] === player)) {
          return { winner: player, line };
        }
      }
    }
  }

  for (let c = 0; c < C4_COLS; c++) {
    if (board[c] === 0) return { winner: null, line: null };
  }
  return { winner: 'draw', line: null };
}

function scoreWindow(w: C4Cell[]): number {
  let ai = 0;
  let hu = 0;
  let empty = 0;
  for (const cell of w) {
    if (cell === 2) ai++;
    else if (cell === 1) hu++;
    else empty++;
  }
  if (ai === 4) return 10000;
  if (hu === 4) return -10000;
  if (ai === 3 && empty === 1) return 18;
  if (ai === 2 && empty === 2) return 4;
  if (hu === 3 && empty === 1) return -22;
  if (hu === 2 && empty === 2) return -3;
  return 0;
}

function evaluateBoard(board: C4Cell[]): number {
  let score = 0;
  for (let r = 0; r < C4_ROWS; r++) {
    if (board[r * C4_COLS + 3] === 2) score += 6;
    else if (board[r * C4_COLS + 3] === 1) score -= 6;
  }

  for (let r = 0; r < C4_ROWS; r++) {
    for (let c = 0; c <= C4_COLS - 4; c++) {
      const i = r * C4_COLS + c;
      score += scoreWindow([board[i], board[i + 1], board[i + 2], board[i + 3]]);
    }
  }
  for (let c = 0; c < C4_COLS; c++) {
    for (let r = 0; r <= C4_ROWS - 4; r++) {
      const i = r * C4_COLS + c;
      score += scoreWindow([board[i], board[i + 7], board[i + 14], board[i + 21]]);
    }
  }
  for (let r = 0; r <= C4_ROWS - 4; r++) {
    for (let c = 0; c <= C4_COLS - 4; c++) {
      const i = r * C4_COLS + c;
      score += scoreWindow([board[i], board[i + 8], board[i + 16], board[i + 24]]);
      const j = (r + 3) * C4_COLS + c;
      score += scoreWindow([board[j], board[j - 6], board[j - 12], board[j - 18]]);
    }
  }
  return score;
}

function alphabeta(
  board: C4Cell[],
  depth: number,
  alpha: number,
  beta: number,
  maximizing: boolean
): number {
  const { winner } = checkConnect4Winner(board);
  if (winner === 2) return 100000 + depth;
  if (winner === 1) return -100000 - depth;
  if (winner === 'draw') return 0;
  if (depth === 0) return evaluateBoard(board);

  let best = maximizing ? -Infinity : Infinity;
  for (const col of COL_ORDER) {
    const row = getDropRow(board, col);
    if (row === -1) continue;
    const idx = row * C4_COLS + col;
    board[idx] = maximizing ? 2 : 1;
    const val = alphabeta(board, depth - 1, alpha, beta, !maximizing);
    board[idx] = 0;

    if (maximizing) {
      if (val > best) best = val;
      if (best > alpha) alpha = best;
    } else {
      if (val < best) best = val;
      if (best < beta) beta = best;
    }
    if (alpha >= beta) break;
  }
  return best;
}

export function getBestConnect4Move(board: C4Cell[], depth = 5): number {
  const copy = [...board];
  let bestCol = -1;
  let bestScore = -Infinity;

  for (const col of COL_ORDER) {
    const row = getDropRow(copy, col);
    if (row === -1) continue;
    const idx = row * C4_COLS + col;
    copy[idx] = 2;
    const score = alphabeta(copy, depth - 1, -Infinity, Infinity, false);
    copy[idx] = 0;
    if (score > bestScore) {
      bestScore = score;
      bestCol = col;
    }
  }
  return bestCol;
}
