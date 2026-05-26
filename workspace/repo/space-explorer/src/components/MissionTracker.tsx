import type { Mission } from '../types';

const missions: Mission[] = [
  { id: '1', name: 'Voyager 1', target: 'Interstellar Space', status: 'active', launchYear: 1977, agency: 'NASA', distance: '23.5B km' },
  { id: '2', name: 'James Webb', target: 'L2 Orbit', status: 'active', launchYear: 2021, agency: 'NASA/ESA', distance: '1.5M km' },
  { id: '3', name: 'Perseverance', target: 'Mars', status: 'active', launchYear: 2020, agency: 'NASA', distance: '225M km' },
  { id: '4', name: 'New Horizons', target: 'Kuiper Belt', status: 'active', launchYear: 2006, agency: 'NASA', distance: '7.5B km' },
  { id: '5', name: 'Cassini', target: 'Saturn', status: 'completed', launchYear: 1997, agency: 'NASA/ESA', distance: '1.4B km' },
  { id: '6', name: 'Artemis III', target: 'Moon', status: 'planned', launchYear: 2026, agency: 'NASA', distance: '384K km' },
];

const statusConfig = {
  active: { color: '#10b981', bg: 'rgba(16,185,129,0.15)', label: 'ACTIVE', dot: 'bg-emerald-400' },
  completed: { color: '#6b7280', bg: 'rgba(107,114,128,0.15)', label: 'COMPLETE', dot: 'bg-gray-400' },
  planned: { color: '#f59e0b', bg: 'rgba(245,158,11,0.15)', label: 'PLANNED', dot: 'bg-amber-400' },
};

export default function MissionTracker() {
  return (
    <div className="glassmorphism rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xl">🛸</span>
        <h2 className="text-white font-bold text-lg">Active Missions</h2>
      </div>

      <div className="space-y-2">
        {missions.map((mission) => {
          const cfg = statusConfig[mission.status];
          return (
            <div
              key={mission.id}
              className="flex items-center justify-between rounded-xl px-4 py-3 card-hover"
              style={{ background: cfg.bg, border: `1px solid ${cfg.color}33` }}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-2 h-2 rounded-full ${cfg.dot} ${mission.status === 'active' ? 'animate-pulse' : ''}`}
                />
                <div>
                  <div className="text-white font-semibold text-sm">{mission.name}</div>
                  <div className="text-gray-400 text-xs">{mission.agency} · {mission.launchYear}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs font-bold" style={{ color: cfg.color }}>{cfg.label}</div>
                <div className="text-gray-400 text-xs">{mission.distance}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
