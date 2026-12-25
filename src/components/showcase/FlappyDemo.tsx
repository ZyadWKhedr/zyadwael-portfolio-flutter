import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { MiniAppBackButton } from './MiniAppBackButton';

interface FlappyDemoProps {
  isRtl: boolean;
  onBack: () => void;
}

const W = 300;
const H = 460;
const BIRD_X = 76;
const BIRD_R = 12;
const GRAVITY = 0.34;
const JUMP_VY = -6.1;
const PIPE_W = 46;
const PIPE_GAP = 126;
const PIPE_SPEED = 2.25;
const PIPE_SPACING = 178;
const BEST_KEY = 'zw_flappy_best';

interface Pipe {
  x: number;
  gapY: number;
  passed: boolean;
}

export const FlappyDemo: React.FC<FlappyDemoProps> = ({ isRtl, onBack }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState<number>(() => {
    try {
      return Number(localStorage.getItem(BEST_KEY)) || 0;
    } catch {
      return 0;
    }
  });
  const [phase, setPhase] = useState<'ready' | 'playing' | 'over'>('ready');

  const stateRef = useRef({
    birdY: H * 0.44,
    birdVy: 0,
    pipes: [] as Pipe[],
    score: 0,
    phase: 'ready' as 'ready' | 'playing' | 'over',
  });

  const bestRef = useRef(best);
  bestRef.current = best;

  const spawnPipe = (x: number): Pipe => ({
    x,
    gapY: 96 + Math.random() * (H - 192 - PIPE_GAP),
    passed: false,
  });

  const resetGame = useCallback(() => {
    const s = stateRef.current;
    s.birdY = H * 0.44;
    s.birdVy = 0;
    s.pipes = [spawnPipe(W + 60), spawnPipe(W + 60 + PIPE_SPACING)];
    s.score = 0;
    s.phase = 'ready';
    setScore(0);
    setPhase('ready');
  }, []);

  const hop = useCallback(() => {
    const s = stateRef.current;
    if (s.phase === 'over') {
      resetGame();
      stateRef.current.phase = 'playing';
      stateRef.current.birdVy = JUMP_VY;
      setPhase('playing');
      return;
    }
    if (s.phase === 'ready') {
      s.pipes = [spawnPipe(W + 80), spawnPipe(W + 80 + PIPE_SPACING)];
      s.phase = 'playing';
      setPhase('playing');
    }
    s.birdVy = JUMP_VY;
  }, [resetGame]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        hop();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [hop]);

  useEffect(() => {
    let rafId = 0;

    const endGame = () => {
      const s = stateRef.current;
      s.phase = 'over';
      setPhase('over');
      if (s.score > bestRef.current) {
        bestRef.current = s.score;
        setBest(s.score);
        try {
          localStorage.setItem(BEST_KEY, String(s.score));
        } catch {
          // ignore
        }
      }
    };

    const step = (now: number) => {
      const s = stateRef.current;
      const canvas = canvasRef.current;
      if (!canvas) {
        rafId = window.requestAnimationFrame(step);
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== W * dpr || canvas.height !== H * dpr) {
        canvas.width = W * dpr;
        canvas.height = H * dpr;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      if (s.phase === 'ready') {
        s.birdY = H * 0.44 + Math.sin(now * 0.005) * 6;
      } else if (s.phase === 'playing') {
        s.birdVy += GRAVITY;
        s.birdY += s.birdVy;

        // Ground / ceiling collision
        if (s.birdY - BIRD_R < 0 || s.birdY + BIRD_R > H - 24) {
          s.birdY = Math.max(BIRD_R, Math.min(H - 24 - BIRD_R, s.birdY));
          endGame();
        }

        // Update pipes
        for (const p of s.pipes) {
          p.x -= PIPE_SPEED;

          if (!p.passed && p.x + PIPE_W < BIRD_X) {
            p.passed = true;
            s.score += 1;
            setScore(s.score);
          }

          // Pipe AABB collision with bird circle
          const withinX = BIRD_X + BIRD_R - 2 > p.x && BIRD_X - BIRD_R + 2 < p.x + PIPE_W;
          if (withinX) {
            const hitTop = s.birdY - BIRD_R + 2 < p.gapY;
            const hitBottom = s.birdY + BIRD_R - 2 > p.gapY + PIPE_GAP;
            if (hitTop || hitBottom) {
              endGame();
            }
          }
        }

        if (s.pipes.length > 0 && s.pipes[0].x + PIPE_W < -10) {
          s.pipes.shift();
          const lastX = s.pipes[s.pipes.length - 1]?.x ?? W;
          s.pipes.push(spawnPipe(lastX + PIPE_SPACING));
        }
      }

      // Draw frame
      ctx.save();
      ctx.scale(dpr, dpr);

      // Night sky background
      ctx.fillStyle = '#0B131E';
      ctx.fillRect(0, 0, W, H);

      // Subtle background grid lines
      ctx.strokeStyle = 'rgba(255,255,255,0.03)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < W; gx += 30) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, H - 24);
        ctx.stroke();
      }

      // Draw pipes
      for (const p of s.pipes) {
        ctx.fillStyle = '#2EC4B6';
        ctx.fillRect(p.x, 0, PIPE_W, p.gapY);
        ctx.fillRect(p.x, p.gapY + PIPE_GAP, PIPE_W, H - 24 - (p.gapY + PIPE_GAP));

        // Pipe caps
        ctx.fillStyle = '#3AD7C8';
        ctx.fillRect(p.x - 3, p.gapY - 12, PIPE_W + 6, 12);
        ctx.fillRect(p.x - 3, p.gapY + PIPE_GAP, PIPE_W + 6, 12);
      }

      // Ground strip
      ctx.fillStyle = '#162231';
      ctx.fillRect(0, H - 24, W, 24);
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.fillRect(0, H - 24, W, 2);

      // Bird
      ctx.save();
      ctx.translate(BIRD_X, s.birdY);
      const tilt = Math.max(-0.45, Math.min(0.6, s.birdVy * 0.065));
      ctx.rotate(tilt);

      ctx.fillStyle = '#F5B700';
      ctx.beginPath();
      ctx.arc(0, 0, BIRD_R, 0, Math.PI * 2);
      ctx.fill();

      // Wing
      ctx.fillStyle = '#FDE047';
      ctx.beginPath();
      ctx.ellipse(-3, 2, 6, 4, -0.2, 0, Math.PI * 2);
      ctx.fill();

      // Eye
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(5, -3, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0B131E';
      ctx.beginPath();
      ctx.arc(6, -3, 1.6, 0, Math.PI * 2);
      ctx.fill();

      // Beak
      ctx.fillStyle = '#EF5350';
      ctx.beginPath();
      ctx.moveTo(BIRD_R - 2, -1);
      ctx.lineTo(BIRD_R + 7, 2);
      ctx.lineTo(BIRD_R - 2, 5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.restore();
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="flex-1 flex flex-col bg-[#0B131E] text-white px-3.5 pt-2 pb-5 min-h-0 relative select-none">
      {/* Top Bar */}
      <div dir="ltr" className="flex items-center justify-between gap-2 pb-2 shrink-0">
        <MiniAppBackButton onClick={onBack} isRtl={isRtl} variant="dark" />
        <div className="text-center">
          <div className="text-[11px] font-display font-bold text-white leading-tight">
            {isRtl ? 'القفز اللانهائي' : 'Endless Hopper'}
          </div>
          <div className="text-[9.5px] font-mono text-slate-400">
            {isRtl ? `الأفضل: ${best}` : `Best: ${best}`}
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

      {/* Canvas Playfield */}
      <div
        onPointerDown={hop}
        className="flex-1 min-h-0 flex items-center justify-center relative cursor-pointer touch-none"
      >
        <canvas
          ref={canvasRef}
          className="h-full max-w-full aspect-[300/460] rounded-2xl border border-white/10"
        />

        {/* Score HUD */}
        <div className="pointer-events-none absolute top-4 inset-x-0 text-center">
          <span className="font-display font-extrabold text-3xl text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.7)] tabular-nums">
            {score}
          </span>
        </div>

        {/* Ready Prompt */}
        {phase === 'ready' && (
          <div className="pointer-events-none absolute inset-x-0 bottom-16 text-center">
            <span className="px-3 py-1 rounded-full bg-black/50 border border-white/15 text-[11px] font-mono text-white/90">
              {isRtl ? 'اضغط للقفز' : 'Tap to hop'}
            </span>
          </div>
        )}

        {/* Game Over Overlay */}
        {phase === 'over' && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/60 backdrop-blur-[2px] rounded-2xl p-5">
            <div className="w-full max-w-[215px] rounded-2xl bg-[#131F2E] border border-white/15 p-4 text-center space-y-3 shadow-2xl">
              <div className="text-sm font-display font-bold text-white">
                {isRtl ? 'انتهت الجولة' : 'Game Over'}
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="rounded-lg bg-white/5 p-2">
                  <div className="text-[9.5px] text-slate-400">{isRtl ? 'النقاط' : 'SCORE'}</div>
                  <div className="text-base font-bold text-white tabular-nums">{score}</div>
                </div>
                <div className="rounded-lg bg-white/5 p-2">
                  <div className="text-[9.5px] text-slate-400">{isRtl ? 'الأفضل' : 'BEST'}</div>
                  <div className="text-base font-bold text-[#F5B700] tabular-nums">{best}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  hop();
                }}
                className="w-full py-2 rounded-xl bg-[#2EC4B6] hover:bg-[#26B0A3] text-[#0B131E] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isRtl ? 'العب مجدداً' : 'Play Again'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FlappyDemo;
