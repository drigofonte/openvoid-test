import { useState, useEffect } from 'react';
import { useTimer } from './hooks/useTimer';
import { CircularProgress } from './components/CircularProgress';
import { SettingsModal } from './components/SettingsModal';
import { TaskList } from './components/TaskList';
import type { Mode, Task } from './types';

const MODE_LABELS: Record<Mode, string> = {
  pomodoro: 'Focus',
  shortBreak: 'Short Break',
  longBreak: 'Long Break',
};

const MODE_COLORS: Record<Mode, string> = {
  pomodoro: '#ef4444',
  shortBreak: '#22c55e',
  longBreak: '#3b82f6',
};

const BG_GRADIENTS: Record<Mode, string> = {
  pomodoro: 'from-red-600 via-red-500 to-rose-600',
  shortBreak: 'from-green-600 via-green-500 to-emerald-600',
  longBreak: 'from-blue-600 via-blue-500 to-indigo-600',
};

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function App() {
  const timer = useTimer();
  const [showSettings, setShowSettings] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);

  // Request notification permission on mount
  useEffect(() => {
    if (Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  // Update page title
  useEffect(() => {
    const label = MODE_LABELS[timer.mode];
    document.title = `${formatTime(timer.secondsLeft)} — ${label} | Pomodoro`;
  }, [timer.secondsLeft, timer.mode]);

  const addTask = (text: string) => {
    setTasks((t) => [
      ...t,
      { id: crypto.randomUUID(), text, completed: false, pomodoros: 0 },
    ]);
  };

  const toggleTask = (id: string) => {
    setTasks((t) =>
      t.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((t) => t.filter((task) => task.id !== id));
  };

  const incrementPomodoro = (id: string) => {
    setTasks((t) =>
      t.map((task) => (task.id === id ? { ...task, pomodoros: task.pomodoros + 1 } : task))
    );
  };

  const dots = Array.from({ length: timer.settings.longBreakInterval }, (_, i) => i);

  return (
    <div
      className={`min-h-screen bg-gradient-to-br ${BG_GRADIENTS[timer.mode]} transition-all duration-700`}
    >
      <div className="max-w-lg mx-auto px-4 py-8 flex flex-col items-center">
        {/* Header */}
        <div className="w-full flex items-center justify-between mb-10">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🍅</span>
            <h1 className="text-white font-bold text-xl tracking-tight">Pomodoro</h1>
          </div>
          <button
            onClick={() => setShowSettings(true)}
            className="text-white/70 hover:text-white transition-colors p-2 rounded-xl hover:bg-white/10"
            title="Settings"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
          </button>
        </div>

        {/* Mode switcher */}
        <div className="flex bg-white/10 rounded-2xl p-1 gap-1 mb-10">
          {(['pomodoro', 'shortBreak', 'longBreak'] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => timer.switchMode(m)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                timer.mode === m
                  ? 'bg-white text-gray-800 shadow-sm'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              {MODE_LABELS[m]}
            </button>
          ))}
        </div>

        {/* Timer */}
        <CircularProgress
          progress={timer.progress}
          size={280}
          strokeWidth={6}
          color={MODE_COLORS[timer.mode]}
        >
          <div className="text-center">
            <div className="text-7xl font-bold text-white tabular-nums tracking-tight">
              {formatTime(timer.secondsLeft)}
            </div>
            <div className="text-white/60 text-sm mt-1">{MODE_LABELS[timer.mode]}</div>
          </div>
        </CircularProgress>

        {/* Controls */}
        <div className="flex items-center gap-4 mt-8">
          <button
            onClick={timer.reset}
            className="text-white/60 hover:text-white transition-colors p-3 rounded-xl hover:bg-white/10"
            title="Reset"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="1 4 1 10 7 10" />
              <path d="M3.51 15a9 9 0 1 0 .49-4.47" />
            </svg>
          </button>

          <button
            onClick={timer.toggle}
            className="bg-white text-gray-800 hover:bg-white/90 active:scale-95 transition-all font-bold text-lg px-14 py-4 rounded-2xl shadow-lg"
          >
            {timer.isRunning ? 'PAUSE' : 'START'}
          </button>

          <button
            onClick={() => {
              const modes: Mode[] = ['pomodoro', 'shortBreak', 'longBreak'];
              const next = modes[(modes.indexOf(timer.mode) + 1) % modes.length];
              timer.switchMode(next);
            }}
            className="text-white/60 hover:text-white transition-colors p-3 rounded-xl hover:bg-white/10"
            title="Skip"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="5 4 15 12 5 20 5 4" />
              <line x1="19" y1="5" x2="19" y2="19" />
            </svg>
          </button>
        </div>

        {/* Pomodoro dots */}
        <div className="flex gap-2 mt-6 items-center">
          {dots.map((i) => (
            <div
              key={i}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                i < timer.completedPomodoros % timer.settings.longBreakInterval
                  ? 'bg-white'
                  : 'bg-white/25'
              }`}
            />
          ))}
          <span className="text-white/50 text-xs ml-2">
            #{Math.floor(timer.completedPomodoros / timer.settings.longBreakInterval) + 1}
          </span>
        </div>

        {/* Stats */}
        <div className="mt-3 text-white/50 text-xs">
          {timer.completedPomodoros} pomodoro{timer.completedPomodoros !== 1 ? 's' : ''} completed today
        </div>

        {/* Task list */}
        <div className="w-full">
          <TaskList
            tasks={tasks}
            onAdd={addTask}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onIncrementPomodoro={incrementPomodoro}
          />
        </div>
      </div>

      {/* Settings modal */}
      {showSettings && (
        <SettingsModal
          settings={timer.settings}
          onSave={timer.updateSettings}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}
