import { Session } from '../types';

interface SessionHistoryProps {
  sessions: Session[];
}

const MODE_LABELS = {
  work: 'Focus',
  shortBreak: 'Short Break',
  longBreak: 'Long Break',
};

const MODE_COLORS = {
  work: 'bg-red-500/20 text-red-300',
  shortBreak: 'bg-green-500/20 text-green-300',
  longBreak: 'bg-blue-500/20 text-blue-300',
};

function formatTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  return `${m}m`;
}

export function SessionHistory({ sessions }: SessionHistoryProps) {
  if (sessions.length === 0) {
    return (
      <div className="text-center text-white/30 text-sm py-6">
        No sessions yet. Start your first pomodoro!
      </div>
    );
  }

  const focusSessions = sessions.filter(s => s.mode === 'work').length;
  const totalFocusMin = Math.round(
    sessions.filter(s => s.mode === 'work').reduce((acc, s) => acc + s.duration, 0) / 60
  );

  return (
    <div>
      <div className="flex gap-4 mb-4">
        <div className="flex-1 bg-white/5 rounded-xl p-3 text-center">
          <div className="text-2xl font-bold text-white">{focusSessions}</div>
          <div className="text-white/40 text-xs">Pomodoros</div>
        </div>
        <div className="flex-1 bg-white/5 rounded-xl p-3 text-center">
          <div className="text-2xl font-bold text-white">{totalFocusMin}m</div>
          <div className="text-white/40 text-xs">Focus Time</div>
        </div>
      </div>

      <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
        {[...sessions].reverse().map(session => (
          <div
            key={session.id}
            className="flex items-center justify-between bg-white/5 rounded-lg px-3 py-2"
          >
            <div className="flex items-center gap-2">
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${MODE_COLORS[session.mode]}`}>
                {MODE_LABELS[session.mode]}
              </span>
              <span className="text-white/40 text-xs">
                {formatDuration(session.duration)}
              </span>
            </div>
            <span className="text-white/30 text-xs">
              {formatTime(session.completedAt)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
