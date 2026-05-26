import { useState } from 'react';
import { Planet } from '../types';
import { planets } from '../data/planets';
import PlanetCard from '../components/PlanetCard';
import PlanetDetail from '../components/PlanetDetail';

interface Props {
  initialPlanet?: Planet;
  onViewChange?: (planet: Planet) => void;
}

export default function Explorer({ initialPlanet }: Props) {
  const [selected, setSelected] = useState<Planet>(initialPlanet ?? planets[2]); // Earth by default
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<string>('All');

  const types = ['All', 'Terrestrial', 'Gas Giant', 'Ice Giant'];

  const filtered = planets.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchType = filterType === 'All' || p.type === filterType;
    return matchSearch && matchType;
  });

  return (
    <div className="flex h-full flex-col lg:flex-row gap-0">
      {/* Sidebar */}
      <div className="w-full lg:w-80 xl:w-96 flex-shrink-0 border-r border-white/10 flex flex-col">
        {/* Search & filter */}
        <div className="p-4 space-y-3 border-b border-white/10">
          <input
            type="text"
            placeholder="Search planets..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/60 focus:bg-white/8 transition-all"
          />
          <div className="flex gap-1 flex-wrap">
            {types.map(t => (
              <button
                key={t}
                onClick={() => setFilterType(t)}
                className={`text-xs px-3 py-1 rounded-full border transition-all cursor-pointer
                  ${filterType === t
                    ? 'bg-purple-600/30 border-purple-500/50 text-purple-300'
                    : 'border-white/10 text-gray-400 hover:border-white/30 hover:text-white'
                  }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Planet list */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {filtered.length === 0 ? (
            <div className="text-center text-gray-500 text-sm pt-8">No planets found</div>
          ) : (
            filtered.map(planet => (
              <PlanetCard
                key={planet.id}
                planet={planet}
                onClick={() => setSelected(planet)}
                isSelected={selected.id === planet.id}
              />
            ))
          )}
        </div>
      </div>

      {/* Detail pane */}
      <div className="flex-1 overflow-y-auto p-6">
        <PlanetDetail planet={selected} />
      </div>
    </div>
  );
}
