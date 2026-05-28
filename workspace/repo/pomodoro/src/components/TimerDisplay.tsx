import type { Mode } from '../types';

interface Props {
  timeLeft: number;
  mode: Mode;
  isRunning: boolean;
  completedPomodoros: number;
  onToggle: () => void;
  onReset: () => void;
  onSwitchMode: (mode: Mode) => void;
}

const MODE_LABELS: Record<Mode, string> = {
  work: 'Focus',
  'short-break': 'Short Break',
  'long-break': 'Long Break',
};

const MODE_COLORS: Record<Mode, { bg: string; ring: string; btn: string; tab: string }> = {
  work: {
    bg: 'from-rose-950 via-rose-900 to-red-950',
    ring: 'ring-rose-400',
    btn: 'bg-rose-500 hover:bg-rose-400 shadow-rose-900',
    tab: 'bg-rose-500/30 text-rose-200',
  },
  'short-break': {
    bg: 'from-teal-950 via-teal-900 to-emerald-950',
    ring: 'ring-teal-400',
    btn: 'bg-teal-500 hover:bg-teal-400 shadow-teal-900',
    tab: 'bg-teal-500/30 text-teal-200',
  },
  'long-break': {
    bg: 'from-indigo-950 via-indigo-900 to-blue-950',
    ring: 'ring-indigo-400',
    btn: 'bg-indigo-500 hover:bg-indigo-400 shadow-indigo-900',
    tab: 'bg-indigo-500/30 text-indigo-200',
  },
};

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export function TimerDisplay({
  timeLeft,
  mode,
  isRunning,
  completedPomodoros,
  onToggle,
  onReset,
  onSwitchMode,
}: Props) {
  const colors = MODE_COLORS[mode];
  const modes: Mode[] = ['work', 'short-break', 'long-break'];

  return (
    <div className={`min-h-screen bg-gradient-to-br ${colors.bg} flex flex-col items-center justify-center transition-all duration-700`}>
      <div className="flex flex-col items-center gap-8 px-4 w-full max-w-md">
        {/* Title */}
        <h1 className="text-white/80 text-2xl font-semibold tracking-widest uppercase">
          Pomodoro
        </h1>

        {/* Mode tabs */}
        <div className="flex rounded-full bg-white/10 p-1 gap-1">
          {modes.map(m => (
            <button
              key={m}
              onClick={() => onSwitchMode(m)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer
                ${mode === m
                  ? `${colors.tab} shadow-sm`
                  : 'text-white/50 hover:text-white/80'
                }`}
            >
              {MODE_LABELS[m]}
            </button>
          ))}
        </div>

        {/* Timer circle */}
        <div className={`relative w-64 h-64 rounded-full ring-4 ${colors.ring} ring-opacity-40 bg-white/5 backdrop-blur flex items-center justify-center shadow-2xl`}>
          <div className="text-center">
            <div className="text-7xl font-mono font-bold text-white tabular-nums leading-none">
              {formatTime(timeLeft)}
            </div>
            <div className="mt-2 text-white/50 text-sm uppercase tracking-widest">
              {MODE_LABELS[mode]}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4">
          <button
            onClick={onReset}
            className="text-white/40 hover:text-white/80 transition-colors p-3 rounded-full hover:bg-white/10 cursor-pointer"
            title="Reset"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>

          <button
            onClick={onToggle}
            className={`${colors.btn} text-white font-bold text-lg px-10 py-4 rounded-full shadow-lg transition-all duration-200 active:scale-95 cursor-pointer`}
          >
            {isRunning ? 'PAUSE' : 'START'}
          </button>

          <div className="text-white/40 p-3 rounded-full w-11 h-11 flex items-center justify-center text-sm font-mono">
            #{completedPomodoros}
          </div>
        </div>

        {/* Pomodoro dots */}
        <div className="flex gap-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300
                ${i < completedPomodoros % 8
                  ? 'bg-white opacity-80 scale-110'
                  : 'bg-white/20'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
