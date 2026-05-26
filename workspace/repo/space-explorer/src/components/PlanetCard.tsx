import { useState } from 'react';
import type { Planet } from '../types';

interface Props {
  planet: Planet;
  isSelected: boolean;
  onClick: () => void;
}

export default function PlanetCard({ planet, isSelected, onClick }: Props) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`card-hover glassmorphism rounded-2xl p-4 cursor-pointer transition-all duration-300 ${
        isSelected ? 'ring-2 ring-indigo-400 ring-offset-1 ring-offset-transparent' : ''
      }`}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center text-2xl flex-shrink-0 planet-float"
          style={{
            background: `radial-gradient(circle at 35% 35%, ${planet.color}dd, ${planet.color}44)`,
            boxShadow: `0 0 20px ${planet.color}66`,
            animationDelay: `${Math.random() * 2}s`,
          }}
        >
          {planet.emoji}
        </div>
        <div>
          <h3 className="text-white font-bold text-lg leading-tight">{planet.name}</h3>
          <span className="text-xs text-indigo-300 font-medium uppercase tracking-wider">{planet.type}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="bg-white/5 rounded-lg p-2">
          <div className="text-gray-400 mb-0.5">Distance</div>
          <div className="text-white font-semibold">{planet.distanceAU} AU</div>
        </div>
        <div className="bg-white/5 rounded-lg p-2">
          <div className="text-gray-400 mb-0.5">Moons</div>
          <div className="text-white font-semibold">{planet.moons}</div>
        </div>
      </div>

      {(hovered || isSelected) && (
        <div className="mt-3 pt-3 border-t border-white/10 text-xs text-gray-300 leading-relaxed">
          {planet.funFact}
        </div>
      )}
    </div>
  );
}
