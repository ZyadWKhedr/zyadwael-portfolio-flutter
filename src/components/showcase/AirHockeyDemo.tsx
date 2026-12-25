import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw, Trophy } from 'lucide-react';
import { incrementStat } from '@/services/statsService';
import { MiniAppBackButton } from './MiniAppBackButton';

interface AirHockeyDemoProps {
  isRtl: boolean;
  onBack: () => void;
}

type Difficulty = 'easy' | 'med' | 'pro';

const WIN_SCORE = 5;
const TABLE_W = 300;
const TABLE_H = 440;
const GOAL_W = 104;
const PUCK_R = 12;
const PADDLE_R = 22;
const MAX_PUCK_SPEED = 11.5;

const DIFFICULTY_CONFIG: Record<Difficulty, { aiSpeed: number; reaction: number; labelEn: string; labelAr: string }> = {
  easy: { aiSpeed: 3.1, reaction: 0.08, labelEn: 'Easy', labelAr: 'سهل' },
  med: { aiSpeed: 4.9, reaction: 0.14, labelEn: 'Med', labelAr: 'متوسط' },
  pro: { aiSpeed: 6.8, reaction: 0.22, labelEn: 'Pro', labelAr: 'صعب' },
};

export const AirHockeyDemo: React.FC<AirHockeyDemoProps> = ({ isRtl, onBack }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [difficulty, setDifficulty] = useState<Difficulty>('med');
  const [scores, setScores] = useState({ player: 0, ai: 0 });
  const [winner, setWinner] = useState<'player' | 'ai' | null>(null);
  const [goalBanner, setGoalBanner] = useState<'player' | 'ai' | null>(null);

  const difficultyRef = useRef<Difficulty>(difficulty);
  difficultyRef.current = difficulty;

  const stateRef = useRef({
    puck: { x: TABLE_W / 2, y: TABLE_H / 2, vx: 0, vy: 0 },
    player: { x: TABLE_W / 2, y: TABLE_H - 58, vx: 0, vy: 0 },
    ai: { x: TABLE_W / 2, y: 58, vx: 0, vy: 0 },
    playerScore: 0,
    aiScore: 0,
    pausedUntil: 0,
    gameOver: false,
    dragging: false,
    recordedStat: false,
  });

  const resetPositions = useCallback((serveTo: 'player' | 'ai' | 'center' = 'center') => {
    const s = stateRef.current;
    s.puck.x = TABLE_W / 2;
    s.puck.y = serveTo === 'player' ? TABLE_H / 2 + 42 : serveTo === 'ai' ? TABLE_H / 2 - 42 : TABLE_H / 2;
    s.puck.vx = (Math.random() - 0.5) * 1.4;
    s.puck.vy = serveTo === 'player' ? 1.5 : serveTo === 'ai' ? -1.5 : 0;
    s.player.x = TABLE_W / 2;
    s.player.y = TABLE_H - 58;
    s.player.vx = 0;
    s.player.vy = 0;
    s.ai.x = TABLE_W / 2;
    s.ai.y = 58;
    s.ai.vx = 0;
    s.ai.vy = 0;
  }, []);

  const resetGame = useCallback(() => {
    const s = stateRef.current;
    s.playerScore = 0;
    s.aiScore = 0;
    s.gameOver = false;
    s.recordedStat = false;
    s.pausedUntil = 0;
    resetPositions('center');
    setScores({ player: 0, ai: 0 });
    setWinner(null);
    setGoalBanner(null);
  }, [resetPositions]);

  // Pointer controls for player paddle
  const updatePlayerTarget = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = TABLE_W / rect.width;
    const scaleY = TABLE_H / rect.height;

    const targetX = Math.max(PADDLE_R + 6, Math.min(TABLE_W - PADDLE_R - 6, (clientX - rect.left) * scaleX));
    const targetY = Math.max(TABLE_H / 2 + PADDLE_R + 2, Math.min(TABLE_H - PADDLE_R - 6, (clientY - rect.top) * scaleY));

    const p = stateRef.current.player;
    p.vx = Math.max(-16, Math.min(16, targetX - p.x));
    p.vy = Math.max(-16, Math.min(16, targetY - p.y));
    p.x = targetX;
    p.y = targetY;
  };

  useEffect(() => {
    let rafId = 0;

    const resolvePaddleCollision = (
      paddle: { x: number; y: number; vx: number; vy: number },
      puck: { x: number; y: number; vx: number; vy: number }
    ) => {
      const dx = puck.x - paddle.x;
      const dy = puck.y - paddle.y;
      const dist = Math.hypot(dx, dy);
      const minDist = PADDLE_R + PUCK_R;

      if (dist < minDist && dist > 0.001) {
        const nx = dx / dist;
        const ny = dy / dist;

        // Separate puck from paddle
        const overlap = minDist - dist;
        puck.x += nx * (overlap + 0.5);
        puck.y += ny * (overlap + 0.5);

        // Relative velocity along normal
        const rvx = puck.vx - paddle.vx;
        const rvy = puck.vy - paddle.vy;
        const velAlongNormal = rvx * nx + rvy * ny;

        if (velAlongNormal < 0) {
          const restitution = 0.88;
          const j = -(1 + restitution) * velAlongNormal;
          puck.vx += j * nx + paddle.vx * 0.35;
          puck.vy += j * ny + paddle.vy * 0.35;
        } else {
          puck.vx += nx * 2.5 + paddle.vx * 0.4;
          puck.vy += ny * 2.5 + paddle.vy * 0.4;
        }

        // Cap puck speed
        const speed = Math.hypot(puck.vx, puck.vy);
        if (speed > MAX_PUCK_SPEED) {
          puck.vx = (puck.vx / speed) * MAX_PUCK_SPEED;
          puck.vy = (puck.vy / speed) * MAX_PUCK_SPEED;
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
      const targetW = TABLE_W * dpr;
      const targetH = TABLE_H * dpr;
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Physics update when active
      if (!s.gameOver && now >= s.pausedUntil) {
        // Clear goal banner after pause
        setGoalBanner((prev) => (prev !== null ? null : prev));

        const cfg = DIFFICULTY_CONFIG[difficultyRef.current];
        const ai = s.ai;
        const puck = s.puck;

        // AI target logic
        let aiTargetX = TABLE_W / 2;
        let aiTargetY = 54;

        if (puck.y < TABLE_H / 2 + 10) {
          // Puck is in AI's half — intercept or strike
          if (puck.y > ai.y - 6) {
            aiTargetX = puck.x;
            aiTargetY = Math.min(TABLE_H / 2 - PADDLE_R - 4, puck.y - 4);
          } else {
            // Puck is behind AI — sidestep to avoid own-goal and get behind it
            aiTargetX = puck.x < TABLE_W / 2 ? puck.x + PADDLE_R * 1.6 : puck.x - PADDLE_R * 1.6;
            aiTargetY = Math.max(PADDLE_R + 10, puck.y - 26);
          }
        } else {
          // Defend goal crease tracking puck X
          aiTargetX = TABLE_W / 2 + (puck.x - TABLE_W / 2) * 0.45;
          aiTargetY = 52;
        }

        aiTargetX = Math.max(PADDLE_R + 8, Math.min(TABLE_W - PADDLE_R - 8, aiTargetX));
        aiTargetY = Math.max(PADDLE_R + 8, Math.min(TABLE_H / 2 - PADDLE_R - 4, aiTargetY));

        const adx = aiTargetX - ai.x;
        const ady = aiTargetY - ai.y;
        const adist = Math.hypot(adx, ady);
        if (adist > 0.5) {
          const move = Math.min(cfg.aiSpeed, adist * cfg.reaction + 0.6);
          ai.vx = (adx / adist) * move;
          ai.vy = (ady / adist) * move;
          ai.x += ai.vx;
          ai.y += ai.vy;
        } else {
          ai.vx = 0;
          ai.vy = 0;
        }

        // Move puck + light ice friction
        puck.x += puck.vx;
        puck.y += puck.vy;
        puck.vx *= 0.996;
        puck.vy *= 0.996;

        // Decay player velocity if not actively moving
        s.player.vx *= 0.7;
        s.player.vy *= 0.7;

        // Left & Right wall bounce
        if (puck.x - PUCK_R < 6) {
          puck.x = 6 + PUCK_R;
          puck.vx = Math.abs(puck.vx) * 0.92;
        } else if (puck.x + PUCK_R > TABLE_W - 6) {
          puck.x = TABLE_W - 6 - PUCK_R;
          puck.vx = -Math.abs(puck.vx) * 0.92;
        }

        // Goal mouth bounds
        const goalLeft = (TABLE_W - GOAL_W) / 2;
        const goalRight = (TABLE_W + GOAL_W) / 2;
        const inGoalX = puck.x > goalLeft + PUCK_R * 0.35 && puck.x < goalRight - PUCK_R * 0.35;

        // Top & Bottom wall / goal check
        if (puck.y - PUCK_R < 6) {
          if (inGoalX) {
            // Player scored!
            s.playerScore += 1;
            setScores({ player: s.playerScore, ai: s.aiScore });
            if (s.playerScore >= WIN_SCORE) {
              s.gameOver = true;
              setWinner('player');
              if (!s.recordedStat) {
                s.recordedStat = true;
                void incrementStat('airhockey_user_wins');
              }
            } else {
              setGoalBanner('player');
              s.pausedUntil = now + 900;
              resetPositions('ai');
            }
          } else {
            puck.y = 6 + PUCK_R;
            puck.vy = Math.abs(puck.vy) * 0.92;
          }
        } else if (puck.y + PUCK_R > TABLE_H - 6) {
          if (inGoalX) {
            // AI scored!
            s.aiScore += 1;
            setScores({ player: s.playerScore, ai: s.aiScore });
            if (s.aiScore >= WIN_SCORE) {
              s.gameOver = true;
              setWinner('ai');
              if (!s.recordedStat) {
                s.recordedStat = true;
                void incrementStat('airhockey_user_losses');
              }
            } else {
              setGoalBanner('ai');
              s.pausedUntil = now + 900;
              resetPositions('player');
            }
          } else {
            puck.y = TABLE_H - 6 - PUCK_R;
            puck.vy = -Math.abs(puck.vy) * 0.92;
          }
        }

        // Paddle collisions
        resolvePaddleCollision(s.player, puck);
        resolvePaddleCollision(s.ai, puck);
      }

      // Render Rink
      ctx.save();
      ctx.scale(dpr, dpr);

      // Ice surface
      ctx.fillStyle = '#0D1722';
      ctx.fillRect(0, 0, TABLE_W, TABLE_H);

      // Outer rail border
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.lineWidth = 4;
      ctx.strokeRect(4, 4, TABLE_W - 8, TABLE_H - 8);

      // Center line & circle
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(6, TABLE_H / 2);
      ctx.lineTo(TABLE_W - 6, TABLE_H / 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(TABLE_W / 2, TABLE_H / 2, 42, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.beginPath();
      ctx.arc(TABLE_W / 2, TABLE_H / 2, 4, 0, Math.PI * 2);
      ctx.fill();

      // Goal creases & mouths
      const goalLeft = (TABLE_W - GOAL_W) / 2;
      // Top (AI) goal
      ctx.strokeStyle = 'rgba(239, 83, 80, 0.45)';
      ctx.beginPath();
      ctx.arc(TABLE_W / 2, 6, GOAL_W / 2, 0, Math.PI);
      ctx.stroke();
      ctx.fillStyle = '#EF5350';
      ctx.fillRect(goalLeft, 2, GOAL_W, 5);

      // Bottom (Player) goal
      ctx.strokeStyle = 'rgba(46, 196, 182, 0.45)';
      ctx.beginPath();
      ctx.arc(TABLE_W / 2, TABLE_H - 6, GOAL_W / 2, Math.PI, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#2EC4B6';
      ctx.fillRect(goalLeft, TABLE_H - 7, GOAL_W, 5);

      // Draw Puck
      ctx.fillStyle = '#F8FAFC';
      ctx.shadowColor = 'rgba(248, 250, 252, 0.45)';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(s.puck.x, s.puck.y, PUCK_R, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Draw AI Paddle (Coral Red)
      ctx.fillStyle = '#EF5350';
      ctx.beginPath();
      ctx.arc(s.ai.x, s.ai.y, PADDLE_R, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.beginPath();
      ctx.arc(s.ai.x, s.ai.y, 7, 0, Math.PI * 2);
      ctx.fill();

      // Draw Player Paddle (Teal)
      ctx.fillStyle = '#2EC4B6';
      ctx.beginPath();
      ctx.arc(s.player.x, s.player.y, PADDLE_R, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.55)';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.32)';
      ctx.beginPath();
      ctx.arc(s.player.x, s.player.y, 7, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [resetPositions]);

  const modalTitle =
    winner === 'player'
      ? isRtl
        ? 'أنت الفائز!'
        : 'You Win!'
      : isRtl
        ? 'فاز زيد!'
        : 'Zed Wins!';

  return (
    <div className="flex-1 flex flex-col bg-[#0B1218] text-white px-3.5 pt-2 pb-5 min-h-0 relative select-none">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2 pb-2 shrink-0">
        <MiniAppBackButton onClick={onBack} isRtl={isRtl} variant="dark" />
        <div className="text-center">
          <div className="text-[11px] font-display font-bold text-white leading-tight">
            {isRtl ? 'هوكي الهواء' : 'Air Hockey'}
          </div>
          <div className="text-[9.5px] font-mono text-slate-400">
            {isRtl ? `أول من يصل إلى ${WIN_SCORE}` : `First to ${WIN_SCORE}`}
          </div>
        </div>
        <button
          type="button"
          onClick={resetGame}
          aria-label={isRtl ? 'إعادة اللعب' : 'Restart game'}
          className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Score & Difficulty Strip */}
      <div className="flex items-center justify-between gap-2 pb-2 shrink-0">
        <div className="flex items-center gap-2 text-[11px] font-mono tabular-nums" dir="ltr">
          <span className="px-2 py-0.5 rounded bg-[#EF5350]/20 text-[#EF5350] font-bold">
            {isRtl ? 'زيد' : 'Zed'} {scores.ai}
          </span>
          <span className="text-slate-500">:</span>
          <span className="px-2 py-0.5 rounded bg-[#2EC4B6]/20 text-[#2EC4B6] font-bold">
            YOU {scores.player}
          </span>
        </div>

        <div className="inline-flex rounded-lg bg-white/5 border border-white/10 p-0.5 text-[9.5px] font-mono">
          {(['easy', 'med', 'pro'] as Difficulty[]).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDifficulty(d)}
              className={`px-1.5 py-0.5 rounded transition-colors ${
                difficulty === d
                  ? 'bg-white text-[#0B1218] font-bold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {isRtl ? DIFFICULTY_CONFIG[d].labelAr : DIFFICULTY_CONFIG[d].labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* Rink Canvas */}
      <div className="flex-1 min-h-0 flex items-center justify-center relative">
        <canvas
          ref={canvasRef}
          onPointerDown={(e) => {
            stateRef.current.dragging = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            updatePlayerTarget(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (stateRef.current.dragging || e.pointerType === 'mouse') {
              updatePlayerTarget(e.clientX, e.clientY);
            }
          }}
          onPointerUp={() => {
            stateRef.current.dragging = false;
          }}
          onPointerCancel={() => {
            stateRef.current.dragging = false;
          }}
          className="h-full max-w-full aspect-[300/440] rounded-2xl touch-none cursor-none border border-white/10 shadow-inner"
        />

        {goalBanner && !winner && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span
              className={`px-3 py-1 rounded-full text-xs font-display font-bold shadow-lg ${
                goalBanner === 'player'
                  ? 'bg-[#2EC4B6] text-[#0B1218]'
                  : 'bg-[#EF5350] text-white'
              }`}
            >
              {goalBanner === 'player'
                ? isRtl
                  ? 'هدف لك!'
                  : 'GOAL!'
                : isRtl
                  ? 'هدف لزيد!'
                  : 'Zed SCORES!'}
            </span>
          </div>
        )}
      </div>

      <div className="pt-1.5 text-center text-[10px] font-mono text-slate-400 shrink-0">
        {isRtl ? 'حرّك المضرب الأخضر بإصبعك أو الماوس' : 'Drag or move pointer in your half'}
      </div>

      {/* Game Over Modal */}
      {winner && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/70 backdrop-blur-[2px] p-5">
          <div className="w-full max-w-[235px] rounded-2xl bg-[#14202C] border border-white/15 p-5 text-center space-y-3.5 shadow-2xl">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mx-auto">
              <Trophy
                className={`w-5 h-5 ${
                  winner === 'player' ? 'text-[#2EC4B6]' : 'text-[#EF5350]'
                }`}
              />
            </div>

            <div className="space-y-1">
              <h3 className="font-display font-bold text-base text-white">{modalTitle}</h3>
              <p className="text-[11px] font-mono text-slate-300" dir="ltr">
                {scores.player} — {scores.ai}
              </p>
            </div>

            <button
              type="button"
              onClick={resetGame}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#2EC4B6] hover:bg-[#26B0A3] text-[#0B1218] text-xs font-semibold transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isRtl ? 'العب مرة أخرى' : 'Play Again'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AirHockeyDemo;
