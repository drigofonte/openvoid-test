import type { Planet } from '../types';

interface Props {
  planet: Planet;
  onClose: () => void;
}

export default function PlanetDetail({ planet, onClose }: Props) {
  const stats = [
    { label: 'Diameter', value: `${planet.diameterKm.toLocaleString()} km` },
    { label: 'Distance from Sun', value: `${planet.distanceAU} AU` },
    { label: 'Orbital Period', value: `${planet.orbitalPeriodDays.toLocaleString()} days` },
    { label: 'Moons', value: planet.moons.toString() },
    { label: 'Surface Temp', value: planet.surfaceTemp },
    { label: 'Discovered', value: planet.discovered },
  ];

  return (
    <div className="glassmorphism rounded-3xl p-6 pulse-glow">
      <button
        onClick={onClose}
        className="float-right text-gray-400 hover:text-white transition-colors text-xl leading-none"
        aria-label="Close"
      >
        ×
      </button>

      <div className="text-center mb-6">
        <div
          className="w-28 h-28 rounded-full mx-auto mb-4 flex items-center justify-center text-5xl planet-float"
          style={{
            background: `radial-gradient(circle at 30% 30%, ${planet.color}ee, ${planet.color}33)`,
            boxShadow: `0 0 60px ${planet.color}88, 0 0 120px ${planet.color}33`,
          }}
        >
          {planet.emoji}
        </div>
        <h2 className="text-3xl font-bold text-white">{planet.name}</h2>
        <p className="text-indigo-300 uppercase tracking-widest text-sm mt-1">{planet.type}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-5">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white/5 rounded-xl p-3">
            <div className="text-gray-400 text-xs mb-1">{stat.label}</div>
            <div className="text-white font-semibold text-sm">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="mb-4">
        <div className="text-gray-400 text-xs mb-2 uppercase tracking-wider">Atmosphere</div>
        <div className="flex flex-wrap gap-2">
          {planet.atmosphere.map((gas) => (
            <span
              key={gas}
              className="px-3 py-1 rounded-full text-xs font-medium"
              style={{
                background: `${planet.color}33`,
                border: `1px solid ${planet.color}66`,
                color: planet.color,
              }}
            >
              {gas}
            </span>
          ))}
        </div>
      </div>

      <div className="bg-white/5 rounded-xl p-4 border-l-4" style={{ borderColor: planet.color }}>
        <div className="text-gray-400 text-xs mb-1 uppercase tracking-wider">Fun Fact</div>
        <p className="text-gray-200 text-sm leading-relaxed">{planet.funFact}</p>
      </div>
    </div>
  );
}
