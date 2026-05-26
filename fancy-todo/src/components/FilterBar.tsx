import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import type { Filter } from '../types';

interface Props {
  filter: Filter;
  onFilter: (f: Filter) => void;
  search: string;
  onSearch: (s: string) => void;
  stats: { total: number; active: number; completed: number };
  onClearCompleted: () => void;
}

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Done' },
];

export function FilterBar({ filter, onFilter, search, onSearch, stats, onClearCompleted }: Props) {
  return (
    <div className="flex flex-col gap-3">
      {/* Search */}
      <div className="relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
        <input
          type="text"
          value={search}
          onChange={e => onSearch(e.target.value)}
          placeholder="Search tasks..."
          className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-9 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-purple-500/50 transition-colors"
        />
        {search && (
          <button
            onClick={() => onSearch('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Filter tabs + clear */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1 bg-white/5 rounded-xl p-1">
          {FILTERS.map(f => (
            <button
              key={f.value}
              onClick={() => onFilter(f.value)}
              className={`relative px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filter === f.value ? 'text-white' : 'text-white/40 hover:text-white/70'
              }`}
            >
              {filter === f.value && (
                <motion.div
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-lg bg-gradient-to-r from-violet-600 to-purple-600"
                  style={{ zIndex: 0 }}
                />
              )}
              <span className="relative z-10">{f.label}</span>
              {f.value !== 'all' && (
                <span className={`relative z-10 ml-1.5 text-xs ${filter === f.value ? 'text-white/70' : 'text-white/30'}`}>
                  {f.value === 'active' ? stats.active : stats.completed}
                </span>
              )}
            </button>
          ))}
        </div>

        {stats.completed > 0 && (
          <button
            onClick={onClearCompleted}
            className="text-xs text-white/30 hover:text-red-400 transition-colors"
          >
            Clear done ({stats.completed})
          </button>
        )}
      </div>
    </div>
  );
}
