import { useEffect, useRef } from 'react';

interface Droplet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  life: number;
  maxLife: number;
  isCyan: boolean;
}

interface HydroCanvasProps {
  className?: string;
}

export function HydroCanvas({ className = '' }: HydroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let isVisible = true;
    let rafId = 0;
    const droplets: Droplet[] = [];
    const maxDroplets = 95;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const spawnJetDroplet = () => {
      if (droplets.length >= maxDroplets || width === 0) return;
      // Emit from right-side pressure nozzle position matching the hero photography
      const originX = width * 0.9;
      const originY = height * 0.39 + (Math.random() - 0.5) * 18;
      const angle = Math.PI + (Math.random() - 0.5) * 0.48;
      const speed = 4.2 + Math.random() * 5.8;

      droplets.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed * 0.55 - Math.random() * 0.6,
        radius: 1.1 + Math.random() * 2.2,
        alpha: 0.35 + Math.random() * 0.45,
        life: 0,
        maxLife: 38 + Math.random() * 44,
        isCyan: Math.random() > 0.42,
      });
    };

    const spawnBurst = (clientX: number, clientY: number, count: number) => {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      if (x < 0 || y < 0 || x > width || y > height) return;

      for (let i = 0; i < count; i++) {
        if (droplets.length >= maxDroplets + 40) break;
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.6 + Math.random() * 4.2;
        droplets.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.8,
          radius: 1.3 + Math.random() * 2.4,
          alpha: 0.45 + Math.random() * 0.4,
          life: 0,
          maxLife: 28 + Math.random() * 28,
          isCyan: Math.random() > 0.35,
        });
      }
    };

    let lastPointerTime = 0;
    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastPointerTime < 45) return;
      lastPointerTime = now;
      spawnBurst(e.clientX, e.clientY, 2);
    };

    const handleClick = (e: MouseEvent) => {
      spawnBurst(e.clientX, e.clientY, 12);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    canvas.parentElement?.addEventListener('click', handleClick);

    const render = () => {
      rafId = requestAnimationFrame(render);
      if (!isVisible) return;

      ctx.clearRect(0, 0, width, height);

      // Continuous calibrated spray droplets
      if (Math.random() > 0.25) {
        spawnJetDroplet();
      }
      if (Math.random() > 0.65) {
        spawnJetDroplet();
      }

      for (let i = droplets.length - 1; i >= 0; i--) {
        const p = droplets[i];
        p.life += 1;
        if (p.life >= p.maxLife) {
          droplets.splice(i, 1);
          continue;
        }

        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.065; // light gravity pull
        p.vx *= 0.992;

        const fade = 1 - p.life / p.maxLife;
        const currentAlpha = p.alpha * fade;

        // Subtle elongated motion streak for high-speed water beads
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 1.9, p.y - p.vy * 1.9);
        ctx.strokeStyle = p.isCyan
          ? `rgba(126, 226, 255, ${currentAlpha})`
          : `rgba(255, 255, 255, ${currentAlpha * 0.9})`;
        ctx.lineWidth = p.radius;
        ctx.lineCap = 'round';
        ctx.stroke();
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      canvas.parentElement?.removeEventListener('click', handleClick);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
