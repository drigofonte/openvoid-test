import { useState } from 'react';
import type { Planet } from './types';
import Starfield from './components/Starfield';
import PlanetCard from './components/PlanetCard';
import PlanetDetail from './components/PlanetDetail';
import MissionTracker from './components/MissionTracker';
import SpaceStats from './components/SpaceStats';
import SolarSystem from './components/SolarSystem';

const PLANETS: Planet[] = [
  {
    id: 'mercury',
    name: 'Mercury',
    type: 'Terrestrial',
    distanceAU: 0.39,
    diameterKm: 4879,
    moons: 0,
    orbitalPeriodDays: 88,
    surfaceTemp: '-180°C to 430°C',
    atmosphere: ['Oxygen', 'Sodium', 'Hydrogen'],
    color: '#b5b5b5',
    emoji: '⚫',
    funFact: 'Mercury has no atmosphere to retain heat, causing extreme temperature swings of over 600°C between day and night.',
    discovered: 'Ancient times',
  },
  {
    id: 'venus',
    name: 'Venus',
    type: 'Terrestrial',
    distanceAU: 0.72,
    diameterKm: 12104,
    moons: 0,
    orbitalPeriodDays: 225,
    surfaceTemp: '465°C',
    atmosphere: ['CO₂', 'Nitrogen', 'Sulfuric Acid'],
    color: '#e8cda0',
    emoji: '🟡',
    funFact: 'Venus rotates backwards compared to most planets and a day on Venus is longer than its year.',
    discovered: 'Ancient times',
  },
  {
    id: 'earth',
    name: 'Earth',
    type: 'Terrestrial',
    distanceAU: 1.0,
    diameterKm: 12742,
    moons: 1,
    orbitalPeriodDays: 365,
    surfaceTemp: '-89°C to 58°C',
    atmosphere: ['Nitrogen', 'Oxygen', 'Argon', 'CO₂'],
    color: '#4fa3e0',
    emoji: '🌍',
    funFact: 'Earth is the only known planet with liquid water on its surface and the only confirmed place in the universe with life.',
    discovered: 'N/A',
  },
  {
    id: 'mars',
    name: 'Mars',
    type: 'Terrestrial',
    distanceAU: 1.52,
    diameterKm: 6779,
    moons: 2,
    orbitalPeriodDays: 687,
    surfaceTemp: '-140°C to 20°C',
    atmosphere: ['CO₂', 'Nitrogen', 'Argon'],
    color: '#c1440e',
    emoji: '🔴',
    funFact: 'Mars has the largest volcano in the solar system — Olympus Mons — which is 3x taller than Mount Everest.',
    discovered: 'Ancient times',
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    type: 'Gas Giant',
    distanceAU: 5.2,
    diameterKm: 139820,
    moons: 95,
    orbitalPeriodDays: 4333,
    surfaceTemp: '-145°C',
    atmosphere: ['Hydrogen', 'Helium', 'Methane', 'Ammonia'],
    color: '#c88b3a',
    emoji: '🟠',
    funFact: 'Jupiter\'s Great Red Spot is a storm that has been raging for over 350 years — and it\'s larger than Earth.',
    discovered: 'Ancient times',
  },
  {
    id: 'saturn',
    name: 'Saturn',
    type: 'Gas Giant',
    distanceAU: 9.58,
    diameterKm: 116460,
    moons: 146,
    orbitalPeriodDays: 10759,
    surfaceTemp: '-178°C',
    atmosphere: ['Hydrogen', 'Helium', 'Methane'],
    color: '#e4d191',
    ringColor: '#c9b36e',
    emoji: '🪐',
    funFact: 'Saturn is so light it would float in water — it\'s the least dense planet in our solar system.',
    discovered: 'Ancient times',
  },
  {
    id: 'uranus',
    name: 'Uranus',
    type: 'Ice Giant',
    distanceAU: 19.2,
    diameterKm: 50724,
    moons: 28,
    orbitalPeriodDays: 30687,
    surfaceTemp: '-224°C',
    atmosphere: ['Hydrogen', 'Helium', 'Methane'],
    color: '#7de8e8',
    emoji: '🔵',
    funFact: 'Uranus rotates on its side — its axial tilt is 98°, meaning it essentially rolls around the Sun.',
    discovered: '1781 (William Herschel)',
  },
  {
    id: 'neptune',
    name: 'Neptune',
    type: 'Ice Giant',
    distanceAU: 30.1,
    diameterKm: 49244,
    moons: 16,
    orbitalPeriodDays: 60190,
    surfaceTemp: '-218°C',
    atmosphere: ['Hydrogen', 'Helium', 'Methane'],
    color: '#3f54ba',
    emoji: '🌀',
    funFact: 'Neptune has the fastest winds in the solar system, reaching speeds of 2,100 km/h — faster than the speed of sound.',
    discovered: '1846 (Adams & Le Verrier)',
  },
];

type Tab = 'explore' | 'missions' | 'stats';

export default function App() {
  const [selectedPlanetId, setSelectedPlanetId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('explore');
  const [searchQuery, setSearchQuery] = useState('');

  const selectedPlanet = PLANETS.find((p) => p.id === selectedPlanetId) ?? null;
  const filteredPlanets = PLANETS.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: 'explore', label: 'Explore', icon: '🔭' },
    { id: 'missions', label: 'Missions', icon: '🛸' },
    { id: 'stats', label: 'Universe Stats', icon: '📊' },
  ];

  return (
    <div className="min-h-screen text-white" style={{ background: 'linear-gradient(135deg, #020617 0%, #0f0c29 50%, #030303 100%)' }}>
      <Starfield />

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xl pulse-glow">
                  🚀
                </div>
                <h1 className="text-3xl font-black tracking-tight bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Space Explorer
                </h1>
              </div>
              <p className="text-gray-400 text-sm ml-13">
                Your interactive guide to the cosmos
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-3 py-1.5">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 text-xs font-semibold">LIVE</span>
              </div>
              <div className="text-gray-400 text-xs">
                {new Date().toUTCString().slice(0, -4)} UTC
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mt-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
                    : 'glassmorphism text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <span>{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </header>

        {/* Explore Tab */}
        {activeTab === 'explore' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Planet Grid */}
            <div className="lg:col-span-2 space-y-4">
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
                <input
                  type="text"
                  placeholder="Search planets..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full glassmorphism rounded-xl pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredPlanets.map((planet) => (
                  <PlanetCard
                    key={planet.id}
                    planet={planet}
                    isSelected={selectedPlanetId === planet.id}
                    onClick={() => setSelectedPlanetId(selectedPlanetId === planet.id ? null : planet.id)}
                  />
                ))}
                {filteredPlanets.length === 0 && (
                  <div className="col-span-2 text-center py-12 text-gray-500">
                    No planets found matching "{searchQuery}"
                  </div>
                )}
              </div>
            </div>

            {/* Right: Detail + Solar System */}
            <div className="space-y-6">
              {selectedPlanet ? (
                <PlanetDetail
                  planet={selectedPlanet}
                  onClose={() => setSelectedPlanetId(null)}
                />
              ) : (
                <SolarSystem
                  planets={PLANETS}
                  selectedPlanet={selectedPlanetId}
                  onSelectPlanet={(id) => setSelectedPlanetId(id)}
                />
              )}

              {selectedPlanet && (
                <SolarSystem
                  planets={PLANETS}
                  selectedPlanet={selectedPlanetId}
                  onSelectPlanet={(id) => setSelectedPlanetId(selectedPlanetId === id ? null : id)}
                />
              )}
            </div>
          </div>
        )}

        {/* Missions Tab */}
        {activeTab === 'missions' && (
          <div className="max-w-2xl mx-auto">
            <MissionTracker />
            <div className="mt-6 glassmorphism rounded-2xl p-5">
              <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                <span>📡</span> Deep Space Network Status
              </h3>
              <div className="space-y-3">
                {['Goldstone, CA', 'Madrid, Spain', 'Canberra, Australia'].map((station, i) => (
                  <div key={station} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" style={{ animationDelay: `${i * 0.3}s` }} />
                      <span className="text-gray-300 text-sm">{station}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-emerald-400 text-xs font-semibold">ONLINE</div>
                      <div className="text-gray-500 text-xs">{(Math.random() * 100 + 20).toFixed(1)} kbps</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Stats Tab */}
        {activeTab === 'stats' && (
          <div className="space-y-6">
            <SpaceStats />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glassmorphism rounded-2xl p-5">
                <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                  <span>🌡️</span> Planetary Temperature Range
                </h3>
                <div className="space-y-3">
                  {PLANETS.map((planet) => {
                    const temp = parseInt(planet.surfaceTemp.replace(/[^\d-]/g, '')) || 0;
                    const normalized = Math.min(100, Math.max(0, (temp + 230) / 700 * 100));
                    return (
                      <div key={planet.id}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-gray-300">{planet.name}</span>
                          <span className="text-gray-400">{planet.surfaceTemp}</span>
                        </div>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-1000"
                            style={{
                              width: `${normalized}%`,
                              background: `linear-gradient(to right, #3b82f6, #f97316)`,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="glassmorphism rounded-2xl p-5">
                <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                  <span>🌙</span> Moon Count Comparison
                </h3>
                <div className="space-y-3">
                  {PLANETS.filter((p) => p.moons > 0).map((planet) => {
                    const pct = (planet.moons / 146) * 100;
                    return (
                      <div key={planet.id}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-gray-300">{planet.name}</span>
                          <span className="text-gray-400">{planet.moons} moons</span>
                        </div>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-1000"
                            style={{
                              width: `${pct}%`,
                              background: planet.color,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="glassmorphism rounded-2xl p-6 text-center">
              <div className="text-6xl mb-4">🌌</div>
              <h3 className="text-2xl font-bold text-white mb-2">The Observable Universe</h3>
              <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
                The observable universe spans approximately <span className="text-indigo-400 font-semibold">93 billion light-years</span> in diameter,
                containing an estimated <span className="text-purple-400 font-semibold">2 trillion galaxies</span>, each with hundreds of billions of stars.
                Our solar system is one tiny spec in one arm of one of those galaxies.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 text-gray-500 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                You are here
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-600 text-xs">
          Space Explorer · Built with React + Vite · Data based on NASA/ESA records
        </footer>
      </div>
    </div>
  );
}
