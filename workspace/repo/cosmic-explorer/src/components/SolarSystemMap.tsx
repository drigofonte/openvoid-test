import { useState } from 'react';
import { planets } from '../data/planets';
import { Planet } from '../types';

interface Props {
  onSelectPlanet: (planet: Planet) => void;
}

export default function SolarSystemMap({ onSelectPlanet }: Props) {
  const [hoveredPlanet, setHoveredPlanet] = useState<string | null>(null);

  // Map distances to visual orbit radii (px)
  const orbitRadii = [60, 85, 110, 140, 185, 235, 275, 310];
  // Map diameters to visual sizes
  const planetSizes = [6, 8, 9, 7, 18, 16, 12, 11];

  // Static angles for each planet
  const angles = [30, 80, 150, 220, 300, 45, 130, 250];

  return (
    <div className="relative flex items-center justify-center" style={{ height: '340px' }}>
      {/* Sun */}
      <div
        className="absolute z-10 rounded-full pulse-glow"
        style={{
          width: '36px',
          height: '36px',
          background: 'radial-gradient(circle at 35% 35%, #fff7aa, #fcd34d, #f97316)',
          boxShadow: '0 0 30px rgba(251,191,36,0.8), 0 0 60px rgba(251,191,36,0.4)',
          '--glow-color': 'rgba(251,191,36,0.6)',
          transform: 'translate(-50%, -50%)',
          top: '50%',
          left: '50%',
        } as React.CSSProperties}
      />

      {/* Orbit rings */}
      {orbitRadii.map((r, i) => (
        <div
          key={`orbit-${i}`}
          className="absolute rounded-full border border-white/5"
          style={{
            width: `${r * 2}px`,
            height: `${r * 2}px`,
            transform: 'translate(-50%, -50%)',
            top: '50%',
            left: '50%',
          }}
        />
      ))}

      {/* Planets */}
      {planets.map((planet, i) => {
        const r = orbitRadii[i];
        const angle = angles[i];
        const rad = (angle * Math.PI) / 180;
        const x = Math.cos(rad) * r;
        const y = Math.sin(rad) * r;
        const size = planetSizes[i];
        const isHovered = hoveredPlanet === planet.id;

        return (
          <div
            key={planet.id}
            className="absolute z-20 cursor-pointer"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
              top: '50%',
              left: '50%',
              transition: 'transform 0.2s',
            }}
            onMouseEnter={() => setHoveredPlanet(planet.id)}
            onMouseLeave={() => setHoveredPlanet(null)}
            onClick={() => onSelectPlanet(planet)}
          >
            <div
              className="w-full h-full rounded-full transition-all duration-200"
              style={{
                background: `radial-gradient(circle at 30% 30%, ${planet.color}ff, ${planet.color}88)`,
                boxShadow: isHovered ? `0 0 15px ${planet.glowColor}` : `0 0 6px ${planet.glowColor}`,
                transform: isHovered ? 'scale(1.8)' : 'scale(1)',
              }}
            />

            {/* Tooltip */}
            {isHovered && (
              <div
                className="absolute z-30 bg-gray-900/95 border border-white/20 rounded-lg px-3 py-2 text-xs whitespace-nowrap pointer-events-none"
                style={{
                  bottom: '140%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  boxShadow: `0 0 20px ${planet.glowColor}`,
                }}
              >
                <div className="text-white font-semibold">{planet.name}</div>
                <div className="text-gray-400">{planet.type} · {planet.moons} moon{planet.moons !== 1 ? 's' : ''}</div>
                <div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 rotate-45 bg-gray-900 border-r border-b border-white/20"
                />
              </div>
            )}
          </div>
        );
      })}

      {/* Legend */}
      <div className="absolute bottom-0 left-0 text-xs text-gray-600">
        click a planet to explore
      </div>
    </div>
  );
}
