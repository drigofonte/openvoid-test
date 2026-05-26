import { Planet } from '../types';

interface Props {
  planet: Planet;
}

function StatBar({ label, value, max, unit, color }: { label: string; value: number; max: number; unit: string; color: string }) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-gray-400">{label}</span>
        <span className="text-white font-mono">{value.toLocaleString()} {unit}</span>
      </div>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
    </div>
  );
}

export default function PlanetDetail({ planet }: Props) {
  return (
    <div className="slide-in-up space-y-6">
      {/* Header */}
      <div className="flex items-center gap-5">
        <div
          className="relative w-24 h-24 rounded-full flex-shrink-0 planet-float"
          style={{
            background: `radial-gradient(circle at 30% 30%, ${planet.color}ff, ${planet.color}88, ${planet.color}44)`,
            boxShadow: `0 0 30px ${planet.glowColor}, 0 0 60px ${planet.glowColor}`,
          }}
        >
          {planet.rings && (
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 opacity-50"
              style={{ width: '140px', height: '24px', borderColor: planet.color }}
            />
          )}
        </div>
        <div>
          <h2 className="text-3xl font-bold text-white">{planet.name}</h2>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm px-3 py-1 rounded-full font-medium"
              style={{ background: `${planet.color}33`, color: planet.color, border: `1px solid ${planet.color}66` }}>
              {planet.type}
            </span>
            {planet.rings && (
              <span className="text-sm px-3 py-1 rounded-full bg-yellow-900/40 text-yellow-300 border border-yellow-700/40">
                Ringed
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-300 text-sm leading-relaxed">{planet.description}</p>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: 'Diameter', value: `${planet.diameter.toLocaleString()} km` },
          { label: 'Moons', value: planet.moons.toString() },
          { label: 'Distance from Sun', value: `${planet.distanceFromSun} AU` },
          { label: 'Orbital Period', value: `${planet.orbitalPeriod.toLocaleString()} days` },
          { label: 'Surface Gravity', value: `${planet.gravity} m/s²` },
          { label: 'Avg Temp', value: `${Math.round((planet.temperature.min + planet.temperature.max) / 2)}°C` },
        ].map(stat => (
          <div key={stat.label} className="bg-white/5 rounded-lg p-3 border border-white/10">
            <div className="text-xs text-gray-400">{stat.label}</div>
            <div className="text-white font-semibold mt-0.5">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Scale bars */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">Comparative Scale</h3>
        <StatBar label="Diameter" value={planet.diameter} max={150000} unit="km" color={planet.color} />
        <StatBar label="Distance from Sun" value={planet.distanceFromSun * 100} max={3100} unit="× 0.01 AU" color="#7c3aed" />
        <StatBar label="Surface Gravity" value={planet.gravity} max={28} unit="m/s²" color="#0ea5e9" />
      </div>

      {/* Temperature range */}
      <div>
        <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">Temperature Range</h3>
        <div className="bg-gradient-to-r from-blue-900/40 to-red-900/40 rounded-lg p-3 border border-white/10">
          <div className="flex justify-between text-sm">
            <div>
              <div className="text-blue-400 font-mono font-bold">{planet.temperature.min}°C</div>
              <div className="text-xs text-gray-500">Minimum</div>
            </div>
            <div className="text-center">
              <div className="text-gray-400 text-xs">Range</div>
              <div className="text-white font-semibold">{Math.abs(planet.temperature.max - planet.temperature.min)}°</div>
            </div>
            <div className="text-right">
              <div className="text-red-400 font-mono font-bold">{planet.temperature.max}°C</div>
              <div className="text-xs text-gray-500">Maximum</div>
            </div>
          </div>
        </div>
      </div>

      {/* Atmosphere */}
      <div>
        <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">Atmosphere</h3>
        <div className="flex flex-wrap gap-2">
          {planet.atmosphere.map(compound => (
            <span key={compound} className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/15 text-gray-300">
              {compound}
            </span>
          ))}
          {planet.atmosphere.length === 0 && (
            <span className="text-xs text-gray-500 italic">No significant atmosphere</span>
          )}
        </div>
      </div>
    </div>
  );
}
