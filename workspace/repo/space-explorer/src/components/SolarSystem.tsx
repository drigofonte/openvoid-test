import { useState, useEffect } from 'react';
import type { Planet } from '../types';

interface Props {
  planets: Planet[];
  selectedPlanet: string | null;
  onSelectPlanet: (id: string) => void;
}

export default function SolarSystem({ planets, selectedPlanet, onSelectPlanet }: Props) {
  const [time, setTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((t) => t + 0.5);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // Only show first 8 planets for orbital display
  const displayPlanets = planets.slice(0, 8);
  const centerX = 200;
  const centerY = 200;
  const minRadius = 30;
  const maxRadius = 170;

  return (
    <div className="glassmorphism rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xl">☀️</span>
        <h2 className="text-white font-bold text-lg">Solar System</h2>
        <span className="text-xs text-gray-500 ml-auto">Live simulation</span>
      </div>

      <div className="flex justify-center">
        <svg width="400" height="400" viewBox="0 0 400 400" className="w-full max-w-sm">
          {/* Orbital rings */}
          {displayPlanets.map((planet, i) => {
            const radius = minRadius + (i / (displayPlanets.length - 1)) * (maxRadius - minRadius);
            return (
              <circle
                key={`orbit-${planet.id}`}
                cx={centerX}
                cy={centerY}
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.07)"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
            );
          })}

          {/* Sun */}
          <defs>
            <radialGradient id="sunGlow" cx="40%" cy="40%">
              <stop offset="0%" stopColor="#fff7aa" />
              <stop offset="40%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f97316" />
            </radialGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <circle cx={centerX} cy={centerY} r={20} fill="url(#sunGlow)" filter="url(#glow)" />
          <circle cx={centerX} cy={centerY} r={26} fill="none" stroke="rgba(251,191,36,0.3)" strokeWidth="4" />

          {/* Planets */}
          {displayPlanets.map((planet, i) => {
            const radius = minRadius + (i / (displayPlanets.length - 1)) * (maxRadius - minRadius);
            const speed = 0.5 / (i + 1);
            const angle = (time * speed * Math.PI) / 180;
            const x = centerX + radius * Math.cos(angle);
            const y = centerY + radius * Math.sin(angle);
            const size = Math.max(5, 12 - i * 0.8);
            const isSelected = selectedPlanet === planet.id;

            return (
              <g key={planet.id}>
                {isSelected && (
                  <circle
                    cx={x}
                    cy={y}
                    r={size + 5}
                    fill="none"
                    stroke={planet.color}
                    strokeWidth="1.5"
                    opacity="0.8"
                  />
                )}
                <circle
                  cx={x}
                  cy={y}
                  r={size}
                  fill={planet.color}
                  filter="url(#glow)"
                  className="cursor-pointer"
                  onClick={() => onSelectPlanet(planet.id)}
                  style={{ opacity: isSelected ? 1 : 0.85 }}
                />
                <text
                  x={x}
                  y={y - size - 4}
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.7)"
                  fontSize="8"
                  className="pointer-events-none select-none"
                >
                  {planet.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
