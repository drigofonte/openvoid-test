import { useRef, useEffect, useState, useCallback } from 'react';
import { Star, Constellation, ThemeConfig } from '../types';
import { useParticles } from '../hooks/useParticles';

interface Props {
  themeConfig: ThemeConfig;
}

function initStars(count: number, w: number, h: number, themeConfig: ThemeConfig): Star[] {
  return Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    radius: Math.random() * 1.5 + 0.3,
    alpha: Math.random() * 0.7 + 0.3,
    twinkle: Math.random() * Math.PI * 2,
    twinkleSpeed: Math.random() * 0.02 + 0.005,
    color: themeConfig.starColor,
  }));
}

export default function CosmicCanvas({ themeConfig }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const constellationsRef = useRef<Constellation[]>([]);
  const currentLineRef = useRef<{ x: number; y: number }[]>([]);
  const mouseRef = useRef({ x: 0, y: 0, down: false });
  const animFrameRef = useRef<number>(0);
  const [drawing, setDrawing] = useState(false);
  const { particlesRef, spawnParticle, updateParticles } = useParticles(themeConfig);

  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    starsRef.current = initStars(200, canvas.width, canvas.height, themeConfig);
  }, [themeConfig]);

  useEffect(() => {
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [resize]);

  // Reset stars when theme changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    starsRef.current = initStars(200, canvas.width, canvas.height, themeConfig);
  }, [themeConfig]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    let trailParticleTimer = 0;

    function draw() {
      const w = canvas!.width;
      const h = canvas!.height;

      // Clear with subtle trail
      ctx.fillStyle = 'rgba(0,0,0,0.15)';
      ctx.fillRect(0, 0, w, h);

      // Stars
      for (const star of starsRef.current) {
        star.twinkle += star.twinkleSpeed;
        const a = star.alpha * (0.6 + 0.4 * Math.sin(star.twinkle));
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = star.color;
        ctx.globalAlpha = a;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // Constellations
      for (const c of constellationsRef.current) {
        if (c.points.length < 2) continue;
        ctx.beginPath();
        ctx.moveTo(c.points[0].x, c.points[0].y);
        for (let i = 1; i < c.points.length; i++) {
          ctx.lineTo(c.points[i].x, c.points[i].y);
        }
        ctx.strokeStyle = themeConfig.accentColor;
        ctx.globalAlpha = 0.35;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.globalAlpha = 1;
        for (const pt of c.points) {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 3, 0, Math.PI * 2);
          ctx.fillStyle = themeConfig.accentColor;
          ctx.globalAlpha = 0.8;
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }

      // Current drawing line
      if (currentLineRef.current.length >= 2) {
        ctx.beginPath();
        ctx.moveTo(currentLineRef.current[0].x, currentLineRef.current[0].y);
        for (let i = 1; i < currentLineRef.current.length; i++) {
          ctx.lineTo(currentLineRef.current[i].x, currentLineRef.current[i].y);
        }
        ctx.strokeStyle = themeConfig.accentColor;
        ctx.globalAlpha = 0.6;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 5]);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.globalAlpha = 1;
      }

      // Particles
      updateParticles();
      for (const p of particlesRef.current) {
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3);
        glow.addColorStop(0, p.color);
        glow.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.globalAlpha = p.alpha * 0.5;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // Mouse trail
      if (mouseRef.current.down) {
        trailParticleTimer++;
        if (trailParticleTimer % 2 === 0) {
          spawnParticle(mouseRef.current.x, mouseRef.current.y);
        }
      }

      animFrameRef.current = requestAnimationFrame(draw);
    }

    animFrameRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [themeConfig, updateParticles, particlesRef, spawnParticle]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button === 2) return; // right click handled separately
    mouseRef.current.down = true;
    mouseRef.current.x = e.clientX;
    mouseRef.current.y = e.clientY;
    setDrawing(true);
    currentLineRef.current = [{ x: e.clientX, y: e.clientY }];
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    mouseRef.current.x = e.clientX;
    mouseRef.current.y = e.clientY;
    if (mouseRef.current.down) {
      currentLineRef.current.push({ x: e.clientX, y: e.clientY });
    }
  };

  const handleMouseUp = () => {
    mouseRef.current.down = false;
    setDrawing(false);
    if (currentLineRef.current.length >= 2) {
      // Simplify line: take every 10th point
      const simplified = currentLineRef.current.filter((_, i) => i % 10 === 0);
      if (simplified.length >= 2) {
        constellationsRef.current.push({ points: simplified });
      }
    }
    currentLineRef.current = [];
    spawnParticle(mouseRef.current.x, mouseRef.current.y, true);
  };

  const handleClick = (e: React.MouseEvent) => {
    spawnParticle(e.clientX, e.clientY, true);
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    constellationsRef.current = [];
  };

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full"
      style={{ cursor: drawing ? 'crosshair' : 'default' }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onClick={handleClick}
      onContextMenu={handleContextMenu}
    />
  );
}
