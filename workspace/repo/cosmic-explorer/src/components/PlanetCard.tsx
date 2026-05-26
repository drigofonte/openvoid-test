import { Planet } from '../types';

interface Props {
  planet: Planet;
  onClick: () => void;
  isSelected: boolean;
}

export default function PlanetCard({ planet, onClick, isSelected }: Props) {
  return (
    <button
      onClick={onClick}
      className={`relative w-full text-left rounded-xl p-4 border transition-all duration-300 cursor-pointer group
        ${isSelected
          ? 'border-purple-500 bg-purple-900/30 shadow-lg shadow-purple-500/20'
          : 'border-white/10 bg-white/5 hover:border-purple-400/50 hover:bg-white/10'
        }`}
    >
      <div className="flex items-center gap-3">
        {/* Planet visual */}
        <div
          className={`relative w-12 h-12 rounded-full flex-shrink-0 transition-transform duration-300 group-hover:scale-110 ${isSelected ? 'planet-float' : ''}`}
          style={{
            background: `radial-gradient(circle at 30% 30%, ${planet.color}dd, ${planet.color}66)`,
            boxShadow: `0 0 15px ${planet.glowColor}`,
          }}
        >
          {planet.rings && (
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 opacity-60"
              style={{
                width: '70px',
                height: '12px',
                borderColor: planet.color,
              }}
            />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-white font-semibold">{planet.name}</span>
            <span className="text-xs px-2 py-0.5 rounded-full text-gray-300"
              style={{ background: `${planet.color}33`, border: `1px solid ${planet.color}66` }}>
              {planet.type}
            </span>
          </div>
          <div className="text-xs text-gray-400 mt-0.5 flex gap-3">
            <span>{planet.moons} moon{planet.moons !== 1 ? 's' : ''}</span>
            <span>{planet.distanceFromSun} AU</span>
          </div>
        </div>

        {isSelected && (
          <div className="w-2 h-2 rounded-full bg-purple-400 flex-shrink-0 pulse-glow"
            style={{ '--glow-color': 'rgba(167,139,250,0.8)' } as React.CSSProperties} />
        )}
      </div>
    </button>
  );
}
