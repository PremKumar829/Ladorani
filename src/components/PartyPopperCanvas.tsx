import { useEffect, useRef } from 'react';

interface PartyPopperCanvasProps {
  trigger: number;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  rotation: number;
  vr: number;
  wobble: number;
  wobbleSpeed: number;
  color: string;
  shape: 'ribbon' | 'circle' | 'petal';
  alpha: number;
}

const CONFETTI_COLORS = [
  '#E11D48', // Cinnabar Rose
  '#FB7185', // Soft Blush
  '#FBBF24', // Champagne Gold
  '#FDE047', // Warm Sparkle
  '#F43F5E', // Crimson Pink
  '#FFFFFF', // Crisp Ivory
];

export function PartyPopperCanvas({ trigger }: PartyPopperCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (trigger <= 0) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const pieces: ConfettiPiece[] = [];

    // Left & Right corner party popper cannon bursts
    const addCornerBurst = (originX: number, dirX: number) => {
      for (let i = 0; i < 45; i++) {
        const angle = (Math.random() * 0.8 + 0.15) * (Math.PI / 2);
        const speed = 7 + Math.random() * 11;
        pieces.push({
          x: originX,
          y: height * 0.25 + (Math.random() - 0.5) * 60,
          vx: Math.cos(angle) * speed * dirX,
          vy: -Math.sin(angle) * speed - 2,
          w: 7 + Math.random() * 7,
          h: 4 + Math.random() * 5,
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.22,
          wobble: Math.random() * Math.PI * 2,
          wobbleSpeed: 0.06 + Math.random() * 0.08,
          color:
            CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          shape: i % 3 === 0 ? 'petal' : i % 4 === 0 ? 'circle' : 'ribbon',
          alpha: 1,
        });
      }
    };

    addCornerBurst(20, 1);
    addCornerBurst(width - 20, -1);

    // Top-down falling party popper shower ("girne wala animation")
    for (let i = 0; i < 110; i++) {
      pieces.push({
        x: Math.random() * width,
        y: -20 - Math.random() * (height * 0.65),
        vx: (Math.random() - 0.5) * 2.4,
        vy: 2.2 + Math.random() * 3.6,
        w: 6 + Math.random() * 8,
        h: 4 + Math.random() * 5,
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.14,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.05 + Math.random() * 0.07,
        color:
          CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        shape: i % 3 === 0 ? 'petal' : i % 5 === 0 ? 'circle' : 'ribbon',
        alpha: 0.96,
      });
    }

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      let alive = 0;

      for (const p of pieces) {
        p.wobble += p.wobbleSpeed;
        p.x += p.vx + Math.sin(p.wobble) * 1.1;
        p.y += p.vy;
        p.vy = Math.min(5.6, p.vy + 0.08);
        p.vx *= 0.99;
        p.rotation += p.vr;

        if (p.y > height * 0.78) {
          p.alpha -= 0.016;
        }

        if (p.alpha > 0.02 && p.y < height + 40) {
          alive++;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;

          if (p.shape === 'circle') {
            ctx.beginPath();
            ctx.arc(0, 0, p.w * 0.4, 0, Math.PI * 2);
            ctx.fill();
          } else if (p.shape === 'petal') {
            ctx.beginPath();
            ctx.ellipse(0, 0, p.w * 0.6, p.h * 0.65, 0, 0, Math.PI * 2);
            ctx.fill();
          } else {
            // 3D tumbling confetti ribbon effect
            const scaleY = Math.cos(p.wobble * 1.5);
            ctx.scale(1, Math.abs(scaleY) < 0.25 ? 0.25 : scaleY);
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          }

          ctx.restore();
        }
      }

      if (alive > 0) {
        rafRef.current = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, width, height);
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(render);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [trigger]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}
