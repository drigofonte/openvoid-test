import { useRef, useCallback } from 'react';
import { Particle, ThemeConfig } from '../types';

let idCounter = 0;

export function useParticles(themeConfig: ThemeConfig) {
  const particlesRef = useRef<Particle[]>([]);

  const spawnParticle = useCallback((x: number, y: number, burst = false) => {
    const count = burst ? 12 : 1;
    for (let i = 0; i < count; i++) {
      const angle = burst ? (Math.PI * 2 * i) / count : Math.random() * Math.PI * 2;
      const speed = burst ? Math.random() * 4 + 1 : Math.random() * 1.5 + 0.5;
      const color = themeConfig.particleColors[Math.floor(Math.random() * themeConfig.particleColors.length)];
      particlesRef.current.push({
        id: idCounter++,
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: burst ? Math.random() * 3 + 1 : Math.random() * 2 + 1,
        color,
        alpha: 1,
        life: 0,
        maxLife: burst ? Math.random() * 60 + 40 : Math.random() * 80 + 60,
        twinkle: Math.random(),
        twinkleSpeed: Math.random() * 0.05 + 0.02,
      });
    }
  }, [themeConfig]);

  const updateParticles = useCallback(() => {
    particlesRef.current = particlesRef.current.filter(p => p.life < p.maxLife);
    for (const p of particlesRef.current) {
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.98;
      p.vy *= 0.98;
      p.life++;
      p.alpha = 1 - p.life / p.maxLife;
      p.twinkle += p.twinkleSpeed;
    }
  }, []);

  return { particlesRef, spawnParticle, updateParticles };
}
