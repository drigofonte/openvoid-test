import { Planet } from '../types';
import { MissionLog as MissionLogType } from '../types';
import LiveClock from '../components/LiveClock';
import StatCard from '../components/StatCard';
import MissionLog from '../components/MissionLog';
import SolarSystemMap from '../components/SolarSystemMap';

interface Props {
  logs: MissionLogType[];
  onSelectPlanet: (planet: Planet) => void;
}

export default function Dashboard({ logs, onSelectPlanet }: Props) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
      {/* Left column */}
      <div className="lg:col-span-2 space-y-6">
        {/* Hero header */}
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 overflow-hidden relative">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              background: 'radial-gradient(ellipse at top left, #7c3aed, transparent 60%), radial-gradient(ellipse at bottom right, #0ea5e9, transparent 60%)',
            }}
          />
          <div className="relative">
            <h1 className="text-4xl font-extrabold text-white tracking-tight">
              Welcome, <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Commander</span>
            </h1>
            <p className="text-gray-400 mt-2 max-w-xl">
              Your interstellar mission control center. Monitor planets, track anomalies, and navigate the cosmos in real time.
            </p>
            <div className="mt-4 flex gap-3 flex-wrap">
              <div className="flex items-center gap-2 text-xs bg-green-900/30 border border-green-500/30 text-green-400 px-3 py-1.5 rounded-full">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                All Systems Nominal
              </div>
              <div className="flex items-center gap-2 text-xs bg-blue-900/30 border border-blue-500/30 text-blue-400 px-3 py-1.5 rounded-full">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                8 Planets Tracked
              </div>
              <div className="flex items-center gap-2 text-xs bg-purple-900/30 border border-purple-500/30 text-purple-400 px-3 py-1.5 rounded-full">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
                Live Data Feed
              </div>
            </div>
          </div>
        </div>

        {/* Solar system map */}
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white">Solar System Map</h2>
            <span className="text-xs text-gray-500">Not to scale</span>
          </div>
          <SolarSystemMap onSelectPlanet={onSelectPlanet} />
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <StatCard label="Planets" value="8" sub="Solar System" color="#7c3aed" icon="🪐" />
          <StatCard label="Total Moons" value="293+" sub="Known moons" color="#0ea5e9" icon="🌙" />
          <StatCard label="Light-years" value="0.00" sub="From Sun" color="#10b981" icon="✦" />
          <StatCard label="Age" value="4.6B" sub="Solar years" color="#f59e0b" icon="☀️" />
        </div>
      </div>

      {/* Right column */}
      <div className="space-y-6">
        {/* Clock */}
        <div className="rounded-2xl border border-purple-500/30 bg-purple-900/10 backdrop-blur-sm p-5">
          <div className="text-xs text-gray-500 uppercase tracking-wider mb-3">Mission Time</div>
          <LiveClock />
        </div>

        {/* Space facts */}
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-5">
          <div className="text-xs text-gray-500 uppercase tracking-wider mb-3">Quick Facts</div>
          <div className="space-y-3">
            {[
              { label: 'Speed of Light', value: '299,792 km/s' },
              { label: 'Solar Mass', value: '1.989 × 10³⁰ kg' },
              { label: 'Solar Radius', value: '696,000 km' },
              { label: 'Earth-Sun Dist.', value: '149.6M km' },
            ].map(fact => (
              <div key={fact.label} className="flex justify-between text-sm">
                <span className="text-gray-400">{fact.label}</span>
                <span className="text-white font-mono text-xs">{fact.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Mission log */}
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="text-xs text-gray-500 uppercase tracking-wider">Mission Log</div>
            <div className="flex items-center gap-1.5 text-xs text-green-400">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Live
            </div>
          </div>
          <MissionLog logs={logs.slice(0, 8)} />
        </div>
      </div>
    </div>
  );
}
