import { useMemo } from 'react';
import { Star } from '../types';

export function useStarfield(count: number = 200): Star[] {
  return useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2.5 + 0.5,
      twinkleDuration: Math.random() * 4 + 2,
      twinkleDelay: Math.random() * 5,
      brightness: Math.random() * 0.5 + 0.5,
    }));
  }, [count]);
}
