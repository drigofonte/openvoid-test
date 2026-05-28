import type { Session } from '../types';

interface Props {
  sessions: Session[];
  onClear: () => void;
  onClose: () => void;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) +
    ' ' + d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
}

const MODE_LABEL: Record<string, string> = {
  work: 'Focus',
  'short-break': 'Short Break',
  'long-break': 'Long Break',
};

const MODE_COLOR: Record<string, string> = {
  work: 'text-rose-400',
  'short-break': 'text-teal-400',
  'long-break': 'text-indigo-400',
};

export function StatsPanel({ sessions, onClear, onClose }: Props) {
  const todaySessions = sessions.filter(s => {
    const d = new Date(s.completedAt);
    const now = new Date();
    return d.toDateString() === now.toDateString();
  });
  const focusToday = todaySessions.filter(s => s.mode === 'work');
  const totalFocusMin = focusToday.reduce((acc, s) => acc + s.durationMinutes, 0);

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-2xl shadow-2xl w-full max-w-sm text-white flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <h2 className="text-lg font-semibold">Stats</h2>
          <button onClick={onClose} className="text-white/40 hover:text-white transition-colors cursor-pointer">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Summary */}
        <div className="p-5 grid grid-cols-2 gap-3 border-b border-white/10">
          <div className="bg-white/5 rounded-xl p-3 text-center">
            <div className="text-2xl font-bold text-rose-400">{focusToday.length}</div>
            <div className="text-xs text-white/40 mt-0.5">Focus sessions today</div>
          </div>
          <div className="bg-white/5 rounded-xl p-3 text-center">
            <div className="text-2xl font-bold text-rose-400">{totalFocusMin}</div>
            <div className="text-xs text-white/40 mt-0.5">Focus minutes today</div>
          </div>
        </div>

        {/* Session list */}
        <div className="flex-1 overflow-y-auto p-5 space-y-2 min-h-0">
          <h3 className="text-xs uppercase tracking-widest text-white/40 mb-3">History</h3>
          {sessions.length === 0 ? (
            <p className="text-white/30 text-sm text-center py-8">No sessions yet</p>
          ) : (
            sessions.map(s => (
              <div key={s.id} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                <div>
                  <span className={`text-sm font-medium ${MODE_COLOR[s.mode]}`}>{MODE_LABEL[s.mode]}</span>
                  <div className="text-xs text-white/30">{formatDate(s.completedAt)}</div>
                </div>
                <span className="text-sm text-white/50">{s.durationMinutes}m</span>
              </div>
            ))
          )}
        </div>

        {sessions.length > 0 && (
          <div className="p-5 border-t border-white/10">
            <button
              onClick={onClear}
              className="w-full bg-white/10 hover:bg-white/20 text-white/60 hover:text-white font-medium py-2.5 rounded-xl transition-colors text-sm cursor-pointer"
            >
              Clear History
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
