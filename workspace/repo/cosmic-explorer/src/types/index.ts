export interface Planet {
  id: string;
  name: string;
  type: string;
  diameter: number;
  distanceFromSun: number;
  orbitalPeriod: number;
  moons: number;
  description: string;
  color: string;
  glowColor: string;
  rings: boolean;
  atmosphere: string[];
  temperature: { min: number; max: number };
  gravity: number;
  emoji: string;
}

export interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  twinkleDuration: number;
  twinkleDelay: number;
  brightness: number;
}

export interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

export interface MissionLog {
  id: number;
  timestamp: Date;
  message: string;
  type: 'info' | 'warning' | 'success' | 'critical';
}

export type ActiveView = 'dashboard' | 'explorer' | 'mission' | 'starmap';
