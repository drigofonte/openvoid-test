export interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
  twinkle: number;
  twinkleSpeed: number;
}

export interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  twinkle: number;
  twinkleSpeed: number;
  color: string;
}

export interface Constellation {
  points: { x: number; y: number }[];
}

export type Theme = 'cosmic' | 'aurora' | 'nebula' | 'solar';

export interface ThemeConfig {
  name: string;
  background: string;
  particleColors: string[];
  starColor: string;
  accentColor: string;
  textColor: string;
  glowColor: string;
}
