import { ActiveView } from '../types';

interface Props {
  activeView: ActiveView;
  onNavigate: (view: ActiveView) => void;
}

const navItems: { view: ActiveView; label: string; icon: string }[] = [
  { view: 'dashboard', label: 'Dashboard', icon: '◈' },
  { view: 'explorer', label: 'Explorer', icon: '◉' },
  { view: 'starmap', label: 'Star Map', icon: '✦' },
  { view: 'mission', label: 'Mission Log', icon: '▣' },
];

export default function NavBar({ activeView, onNavigate }: Props) {
  return (
    <nav className="relative z-50 flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black/40 backdrop-blur-xl">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center text-sm pulse-glow"
          style={{
            background: 'linear-gradient(135deg, #7c3aed, #0ea5e9)',
            '--glow-color': 'rgba(124,58,237,0.5)',
          } as React.CSSProperties}
        >
          ✦
        </div>
        <div>
          <div className="text-white font-bold text-sm tracking-widest uppercase">Cosmic Explorer</div>
          <div className="text-xs text-purple-400/80">Mission Control v2.4.1</div>
        </div>
      </div>

      {/* Nav items */}
      <div className="flex items-center gap-1">
        {navItems.map(item => (
          <button
            key={item.view}
            onClick={() => onNavigate(item.view)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 cursor-pointer
              ${activeView === item.view
                ? 'bg-purple-600/30 text-purple-300 border border-purple-500/40'
                : 'text-gray-400 hover:text-white hover:bg-white/10'
              }`}
          >
            <span className="text-xs">{item.icon}</span>
            <span className="hidden sm:inline">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Status indicator */}
      <div className="flex items-center gap-2 text-xs">
        <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
        <span className="text-green-400 hidden sm:inline">Systems Online</span>
      </div>
    </nav>
  );
}
