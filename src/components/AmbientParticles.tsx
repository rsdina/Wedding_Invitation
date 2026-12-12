import { useEffect, useRef } from 'react';

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vr: number;
  swayPhase: number;
  color: string;
  opacity: number;
  type: 'petal' | 'sparkle';
}

const PETAL_COLORS = ['#9E1933', '#C95A6E', '#F5D5D8', '#D98A95', '#7B1024'];
const SPARKLE_COLORS = ['#F2D27A', '#FFF2B8', '#D4AF37'];

export function AmbientParticles({
  density = 36,
  className = '',
}: {
  density?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize, { passive: true });

    const createParticle = (startY?: number): Petal => {
      const isSparkle = Math.random() > 0.48;
      return {
        x: Math.random() * width,
        y: startY ?? Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: isSparkle ? -(0.22 + Math.random() * 0.35) : 0.45 + Math.random() * 0.65,
        size: isSparkle ? 1.4 + Math.random() * 2.4 : 4.5 + Math.random() * 5.5,
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.024,
        swayPhase: Math.random() * Math.PI * 2,
        color: isSparkle
          ? SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)]
          : PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        opacity: isSparkle ? 0.35 + Math.random() * 0.55 : 0.45 + Math.random() * 0.4,
        type: isSparkle ? 'sparkle' : 'petal',
      };
    };

    const count = Math.min(density, width < 640 ? Math.floor(density * 0.65) : density);
    const particles: Petal[] = Array.from({ length: count }, () => createParticle());

    let tick = 0;
    const render = () => {
      tick += 0.016;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.swayPhase += 0.018;
        p.x += p.vx + Math.sin(p.swayPhase) * (p.type === 'petal' ? 0.45 : 0.18);
        p.y += p.vy;
        p.rotation += p.vr;

        if (p.type === 'petal' && p.y > height + 20) {
          particles[i] = createParticle(-15);
        } else if (p.type === 'sparkle' && p.y < -20) {
          particles[i] = createParticle(height + 15);
        }

        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (p.type === 'petal') {
          ctx.globalAlpha = p.opacity;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(
            p.size * 0.9,
            -p.size * 0.6,
            p.size * 0.85,
            p.size * 0.65,
            0,
            p.size
          );
          ctx.bezierCurveTo(
            -p.size * 0.85,
            p.size * 0.65,
            -p.size * 0.9,
            -p.size * 0.6,
            0,
            -p.size
          );
          ctx.fill();
        } else {
          const twinkle = 0.45 + 0.55 * Math.sin(tick * 2.4 + p.swayPhase);
          ctx.globalAlpha = p.opacity * twinkle;
          ctx.fillStyle = p.color;
          ctx.shadowColor = '#F2D27A';
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none fixed inset-0 z-30 h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
