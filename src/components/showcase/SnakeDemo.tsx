import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, RotateCcw } from 'lucide-react';
import { MiniAppBackButton } from './MiniAppBackButton';

interface SnakeDemoProps {
  isRtl: boolean;
  onBack: () => void;
}

const GRID = 16;
const BEST_KEY = 'zw_snake_best';

type Point = { x: number; y: number };
type Dir = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

const OPPOSITE: Record<Dir, Dir> = {
  UP: 'DOWN',
  DOWN: 'UP',
  LEFT: 'RIGHT',
  RIGHT: 'LEFT',
};

function spawnFood(snake: Point[]): Point {
  const occupied = new Set(snake.map((p) => `${p.x},${p.y}`));
  const free: Point[] = [];
  for (let y = 0; y < GRID; y++) {
    for (let x = 0; x < GRID; x++) {
      if (!occupied.has(`${x},${y}`)) free.push({ x, y });
    }
  }
  return free.length > 0 ? free[Math.floor(Math.random() * free.length)] : { x: 0, y: 0 };
}

export const SnakeDemo: React.FC<SnakeDemoProps> = ({ isRtl, onBack }) => {
  const initialSnake: Point[] = [
    { x: 8, y: 8 },
    { x: 7, y: 8 },
    { x: 6, y: 8 },
  ];

  const [snake, setSnake] = useState<Point[]>(initialSnake);
  const [food, setFood] = useState<Point>(() => spawnFood(initialSnake));
  const [score, setScore] = useState(0);
  const [best, setBest] = useState<number>(() => {
    try {
      return Number(localStorage.getItem(BEST_KEY)) || 0;
    } catch {
      return 0;
    }
  });
  const [gameOver, setGameOver] = useState(false);

  const dirRef = useRef<Dir>('RIGHT');
  const nextDirRef = useRef<Dir>('RIGHT');
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const bestRef = useRef(best);
  bestRef.current = best;

  const changeDir = useCallback((newDir: Dir) => {
    if (OPPOSITE[dirRef.current] !== newDir) {
      nextDirRef.current = newDir;
    }
  }, []);

  const resetGame = useCallback(() => {
    const start: Point[] = [
      { x: 8, y: 8 },
      { x: 7, y: 8 },
      { x: 6, y: 8 },
    ];
    dirRef.current = 'RIGHT';
    nextDirRef.current = 'RIGHT';
    setSnake(start);
    setFood(spawnFood(start));
    setScore(0);
    setGameOver(false);
  }, []);

  // Keyboard support
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        changeDir('UP');
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        changeDir('DOWN');
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        changeDir('LEFT');
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        changeDir('RIGHT');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [changeDir]);

  // Game tick loop
  useEffect(() => {
    if (gameOver) return;
    const speedMs = Math.max(85, 145 - Math.floor(score / 3) * 6);

    const timer = window.setInterval(() => {
      setSnake((prev) => {
        const dir = nextDirRef.current;
        dirRef.current = dir;
        const head = prev[0];
        const nextHead: Point = {
          x: head.x + (dir === 'RIGHT' ? 1 : dir === 'LEFT' ? -1 : 0),
          y: head.y + (dir === 'DOWN' ? 1 : dir === 'UP' ? -1 : 0),
        };

        // Wall collision
        if (nextHead.x < 0 || nextHead.x >= GRID || nextHead.y < 0 || nextHead.y >= GRID) {
          setGameOver(true);
          return prev;
        }

        const ateFood = nextHead.x === food.x && nextHead.y === food.y;
        const bodyToCheck = ateFood ? prev : prev.slice(0, -1);

        // Self collision
        if (bodyToCheck.some((seg) => seg.x === nextHead.x && seg.y === nextHead.y)) {
          setGameOver(true);
          return prev;
        }

        const nextSnake = ateFood ? [nextHead, ...prev] : [nextHead, ...prev.slice(0, -1)];
        if (ateFood) {
          const nextScore = score + 1;
          setScore(nextScore);
          setFood(spawnFood(nextSnake));
          if (nextScore > bestRef.current) {
            bestRef.current = nextScore;
            setBest(nextScore);
            try {
              localStorage.setItem(BEST_KEY, String(nextScore));
            } catch {
              // ignore
            }
          }
        }

        return nextSnake;
      });
    }, speedMs);

    return () => window.clearInterval(timer);
  }, [food, gameOver, score]);

  const snakeSet = new Map<string, number>();
  snake.forEach((p, idx) => snakeSet.set(`${p.x},${p.y}`, idx));

  return (
    <div className="flex-1 flex flex-col justify-between bg-[#0B1117] text-white px-3.5 pt-2 pb-5 min-h-0 relative select-none">
      {/* Top Bar */}
      <div dir="ltr" className="flex items-center justify-between gap-2 pb-2 shrink-0">
        <MiniAppBackButton onClick={onBack} isRtl={isRtl} variant="dark" />
        <div className="text-center">
          <div className="text-[11px] font-display font-bold text-white leading-tight">
            {isRtl ? 'الثعبان' : 'Snake'}
          </div>
          <div className="text-[10px] font-mono text-slate-400 tabular-nums">
            {isRtl ? `النقاط ${score} · الأفضل ${best}` : `Score ${score} · Best ${best}`}
          </div>
        </div>
        <button
          type="button"
          onClick={resetGame}
          aria-label={isRtl ? 'إعادة اللعب' : 'Restart'}
          className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Swipeable Retro Grid */}
      <div
        onPointerDown={(e) => {
          touchStartRef.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={(e) => {
          if (!touchStartRef.current) return;
          const dx = e.clientX - touchStartRef.current.x;
          const dy = e.clientY - touchStartRef.current.y;
          touchStartRef.current = null;
          if (Math.abs(dx) < 16 && Math.abs(dy) < 16) return;
          if (Math.abs(dx) > Math.abs(dy)) {
            changeDir(dx > 0 ? 'RIGHT' : 'LEFT');
          } else {
            changeDir(dy > 0 ? 'DOWN' : 'UP');
          }
        }}
        className="w-full aspect-square max-w-[270px] mx-auto rounded-2xl bg-[#111A24] border border-white/10 p-1.5 grid gap-[2px] touch-none relative"
        style={{ gridTemplateColumns: `repeat(${GRID}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: GRID * GRID }).map((_, idx) => {
          const x = idx % GRID;
          const y = Math.floor(idx / GRID);
          const segIdx = snakeSet.get(`${x},${y}`);
          const isHead = segIdx === 0;
          const isBody = segIdx !== undefined && segIdx > 0;
          const isFood = food.x === x && food.y === y;

          return (
            <div
              key={idx}
              className={`rounded-[3px] ${
                isHead
                  ? 'bg-emerald-400'
                  : isBody
                    ? 'bg-emerald-500/70'
                    : isFood
                      ? 'bg-rose-500 rounded-full scale-90'
                      : 'bg-white/[0.03]'
              }`}
            />
          );
        })}

        {gameOver && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/70 backdrop-blur-[2px] rounded-2xl p-4">
            <div className="w-full max-w-[205px] rounded-2xl bg-[#131D28] border border-white/15 p-4 text-center space-y-3 shadow-2xl">
              <div className="text-sm font-display font-bold text-white">
                {isRtl ? 'انتهت اللعبة' : 'Game Over'}
              </div>
              <div className="text-xs font-mono text-slate-300 tabular-nums">
                {isRtl ? `النقاط: ${score}` : `Score: ${score}`}
              </div>
              <button
                type="button"
                onClick={resetGame}
                className="w-full py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#0B1117] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isRtl ? 'العب مجدداً' : 'Play Again'}</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* On-Screen Directional Buttons */}
      <div dir="ltr" className="pt-2 flex flex-col items-center gap-1 shrink-0">
        <button
          type="button"
          onClick={() => changeDir('UP')}
          aria-label="Up"
          className="w-10 h-8 rounded-lg bg-white/10 hover:bg-white/20 active:scale-95 flex items-center justify-center transition-all"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => changeDir('LEFT')}
            aria-label="Left"
            className="w-10 h-8 rounded-lg bg-white/10 hover:bg-white/20 active:scale-95 flex items-center justify-center transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => changeDir('DOWN')}
            aria-label="Down"
            className="w-10 h-8 rounded-lg bg-white/10 hover:bg-white/20 active:scale-95 flex items-center justify-center transition-all"
          >
            <ArrowDown className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => changeDir('RIGHT')}
            aria-label="Right"
            className="w-10 h-8 rounded-lg bg-white/10 hover:bg-white/20 active:scale-95 flex items-center justify-center transition-all"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SnakeDemo;
