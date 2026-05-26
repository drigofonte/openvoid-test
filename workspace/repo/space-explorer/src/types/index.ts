export interface Planet {
  id: string;
  name: string;
  type: string;
  distanceAU: number;
  diameterKm: number;
  moons: number;
  orbitalPeriodDays: number;
  surfaceTemp: string;
  atmosphere: string[];
  color: string;
  ringColor?: string;
  emoji: string;
  funFact: string;
  discovered: string;
}

export interface Mission {
  id: string;
  name: string;
  target: string;
  status: 'active' | 'completed' | 'planned';
  launchYear: number;
  agency: string;
  distance: string;
}

export interface SpaceStat {
  label: string;
  value: string;
  unit: string;
  icon: string;
  color: string;
}
