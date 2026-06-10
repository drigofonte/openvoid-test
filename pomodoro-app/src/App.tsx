import { useState } from 'react';
import { useTimer } from './hooks/useTimer';
import { CircularProgress } from './components/CircularProgress';
import { SettingsModal } from './components/SettingsModal';
import { SessionHistory } from './components/SessionHistory';
import { TimerMode } from './types';

const MODE_CONFIG = {
  work: {
    label: 'Focus',
    gradient: 'from-red-900 via-rose-900 to-red-800',
    accent: '#f87171',
    trackColor: 'rgba(248,113,113,0.15)',
    tabBg: 'bg-red-500/20 text-red-200 hover:bg-red-500/30',
    tabActive: 'bg-red-500/40 text-white',
    btnBg: 'bg-red-400 hover:bg-red-300',
  },
  shortBreak: {
    label: 'Short Break',
    gradient: 'from-green-900 via-emerald-900 to-green-800',
    accent: '#4ade80',
    trackColor: 'rgba(74,222,128,0.15)',
    tabBg: 'bg-green-500/20 text-green-200 hover:bg-green-500/30',
    tabActive: 'bg-green-500/40 text-white',
    btnBg: 'bg-green-400 hover:bg-green-300',
  },
  longBreak: {
    label: 'Long Break',
    gradient: 'from-blue-900 via-indigo-900 to-blue-800',
    accent: '#60a5fa',
    trackColor: 'rgba(96,165,250,0.15)',
    tabBg: 'bg-blue-500/20 text-blue-200 hover:bg-blue-500/30',
    tabActive: 'bg-blue-500/40 text-white',
    btnBg: 'bg-blue-400 hover:bg-blue-300',
  },
};

export default function App() {
  const timer = useTimer();
  const [showSettings, setShowSettings] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const config = MODE_CONFIG[timer.mode];
  const mins = Math.floor(timer.timeLeft / 60).toString().padStart(2, '0');
  const secs = (timer.timeLeft % 60).toString().padStart(2, '0');

  const pomodoroIndicators = Array.from({ length: timer.settings.longBreakInterval }, (_, i) => (
    <div
      key={i}
      className={`w-2.5 h-2.5 rounded-full transition-colors ${
        i < timer.pomodoroCount % timer.settings.longBreakInterval
          ? 'bg-white/80'
          : 'bg-white/20'
      }`}
    />
  ));

  return (
    <div className={`min-h-screen bg-gradient-to-br ${config.gradient} transition-all duration-700`}>
      <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between w-full max-w-sm mb-8">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" />
              </svg>
            </div>
            <span className="text-white font-bold text-lg">Pomodoro</span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowHistory(!showHistory)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                showHistory ? 'bg-white/20 text-white' : 'bg-white/10 text-white/60 hover:bg-white/20 hover:text-white'
              }`}
            >
              History
            </button>
            <button
              onClick={() => setShowSettings(true)}
              className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white/60 hover:text-white transition-colors flex items-center justify-center"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
                <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mode Tabs */}
        <div className="flex gap-2 bg-black/20 rounded-xl p-1 mb-8 w-full max-w-sm">
          {(Object.entries(MODE_CONFIG) as [TimerMode, typeof MODE_CONFIG.work][]).map(([key, cfg]) => (
            <button
              key={key}
              onClick={() => timer.switchMode(key)}
              className={`flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-all ${
                timer.mode === key ? cfg.tabActive : 'text-white/50 hover:text-white/80'
              }`}
            >
              {cfg.label}
            </button>
          ))}
        </div>

        {/* Timer Circle */}
        <div className="mb-8">
          <CircularProgress
            progress={timer.progress}
            size={260}
            strokeWidth={6}
            color={config.accent}
            trackColor={config.trackColor}
          >
            <div className="text-center">
              <div className="text-7xl font-bold text-white tabular-nums tracking-tight">
                {mins}:{secs}
              </div>
              <div className="text-white/50 text-sm mt-1 uppercase tracking-widest font-medium">
                {config.label}
              </div>
            </div>
          </CircularProgress>
        </div>

        {/* Pomodoro Dots */}
        <div className="flex gap-2 mb-8">
          {pomodoroIndicators}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={timer.reset}
            className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white/60 hover:text-white transition-colors flex items-center justify-center"
            title="Reset"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth={2}>
              <path d="M3 12a9 9 0 109-9 9.75 9.75 0 00-6.74 2.74L3 8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M3 3v5h5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <button
            onClick={timer.isRunning ? timer.pause : timer.start}
            className={`w-20 h-20 rounded-full ${config.btnBg} text-white font-bold text-lg shadow-lg transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center`}
          >
            {timer.isRunning ? (
              <svg viewBox="0 0 24 24" className="w-8 h-8 fill-white">
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="w-8 h-8 fill-white translate-x-0.5">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          <button
            onClick={timer.skip}
            className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white/60 hover:text-white transition-colors flex items-center justify-center"
            title="Skip"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
              <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
            </svg>
          </button>
        </div>

        {/* Session count */}
        <div className="text-white/30 text-sm">
          {timer.pomodoroCount} pomodoro{timer.pomodoroCount !== 1 ? 's' : ''} completed today
        </div>

        {/* History Panel */}
        {showHistory && (
          <div className="mt-6 w-full max-w-sm bg-black/30 backdrop-blur-sm rounded-2xl p-5 border border-white/10">
            <h3 className="text-white/70 text-sm font-semibold uppercase tracking-wider mb-4">
              Today's Sessions
            </h3>
            <SessionHistory sessions={timer.sessions} />
          </div>
        )}
      </div>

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
