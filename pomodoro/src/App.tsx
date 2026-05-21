import React, { useEffect, useRef, useState } from 'react';
import { TimerRing } from './components/TimerRing';
import { ModeSelector, type Mode } from './components/ModeSelector';
import { ControlButtons } from './components/ControlButtons';
import { SessionDots } from './components/SessionDots';
import { SettingsPanel, type TimerSettings } from './components/SettingsPanel';

// ── Persistence helpers ──────────────────────────────────────────────────────

const STORAGE_KEY_SETTINGS = 'pomodoro:settings';
const STORAGE_KEY_SESSIONS = 'pomodoro:sessions';

function loadSettings(): TimerSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SETTINGS);
    if (raw) return JSON.parse(raw) as TimerSettings;
  } catch { /* ignore */ }
  return {
    workMinutes: 25,
    shortBreakMinutes: 5,
    longBreakMinutes: 15,
    sessionsBeforeLongBreak: 4,
  };
}

function loadSessions(): number {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SESSIONS);
    if (raw) return parseInt(raw, 10) || 0;
  } catch { /* ignore */ }
  return 0;
}

// ── Audio feedback ───────────────────────────────────────────────────────────

function playCompletionChime() {
  try {
    const ctx = new AudioContext();
    // Three ascending tones
    const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.value = freq;
      const start = ctx.currentTime + i * 0.18;
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.18, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.5);
      osc.start(start);
      osc.stop(start + 0.5);
    });
  } catch { /* AudioContext unavailable — silently ignore */ }
}

// ── Domain logic ─────────────────────────────────────────────────────────────

function getDuration(mode: Mode, settings: TimerSettings): number {
  if (mode === 'work') return settings.workMinutes * 60;
  if (mode === 'short-break') return settings.shortBreakMinutes * 60;
  return settings.longBreakMinutes * 60;
}

function getNextMode(mode: Mode, completedCount: number, settings: TimerSettings): Mode {
  if (mode !== 'work') return 'work';
  if ((completedCount + 1) % settings.sessionsBeforeLongBreak === 0) return 'long-break';
  return 'short-break';
}

// ── Page background per mode (ZDS blue family throughout) ────────────────────

const MODE_BG_PAGE: Record<Mode, string> = {
  work:          'var(--mode-focus-bg)',
  'short-break': 'var(--mode-short-bg)',
  'long-break':  'var(--mode-long-bg)',
};

const MODE_LABELS: Record<Mode, string> = {
  work:          'Time to focus',
  'short-break': 'Take a short break',
  'long-break':  'Take a long break',
};

// ── Component ────────────────────────────────────────────────────────────────

export default function App() {
  const [settings, setSettings] = useState<TimerSettings>(loadSettings);
  const [mode, setMode] = useState<Mode>('work');
  const [running, setRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(() => getDuration('work', loadSettings()));
  const [completedSessions, setCompletedSessions] = useState<number>(loadSessions);
  const [showSettings, setShowSettings] = useState(false);

  const totalDuration = getDuration(mode, settings);

  // Use a ref to hold the "on session complete" callback so the interval
  // never captures a stale closure — this avoids the bug where setInterval
  // is repeatedly cleared and restarted every render.
  const onCompleteRef = useRef<() => void>(() => {});

  useEffect(() => {
    onCompleteRef.current = () => {
      playCompletionChime();
      setRunning(false);

      setCompletedSessions((prev) => {
        const next = mode === 'work' ? prev + 1 : prev;
        localStorage.setItem(STORAGE_KEY_SESSIONS, String(next));
        const nextMode = getNextMode(mode, prev, settings);
        setMode(nextMode);
        setTimeLeft(getDuration(nextMode, settings));
        return next;
      });

      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(mode === 'work' ? 'Break time!' : 'Focus time!', {
          body: mode === 'work'
            ? 'Well done — take a break.'
            : 'Break over, time to focus!',
        });
      }
    };
  });

  // Stable interval — only depends on `running`; reads latest callback via ref
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(id);
          onCompleteRef.current();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  // Page title
  useEffect(() => {
    const m = Math.floor(timeLeft / 60);
    const s = timeLeft % 60;
    const prefix = running ? '▶ ' : '';
    document.title = `${prefix}${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')} — Pomodoro`;
  }, [timeLeft, running]);

  const handleToggle = () => {
    if (!running && 'Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
    setRunning((r) => !r);
  };

  const handleReset = () => {
    setRunning(false);
    setTimeLeft(getDuration(mode, settings));
  };

  const handleSkip = () => {
    setRunning(false);
    const next = getNextMode(mode, completedSessions, settings);
    if (mode === 'work') {
      const updated = completedSessions + 1;
      setCompletedSessions(updated);
      localStorage.setItem(STORAGE_KEY_SESSIONS, String(updated));
    }
    setMode(next);
    setTimeLeft(getDuration(next, settings));
  };

  const handleModeChange = (newMode: Mode) => {
    setRunning(false);
    setMode(newMode);
    setTimeLeft(getDuration(newMode, settings));
  };

  const handleSaveSettings = (newSettings: TimerSettings) => {
    setSettings(newSettings);
    localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(newSettings));
    setRunning(false);
    setTimeLeft(getDuration(mode, newSettings));
  };

  const progress = timeLeft / totalDuration;
  const displayedCompleted = completedSessions % settings.sessionsBeforeLongBreak;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: MODE_BG_PAGE[mode],
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'background 0.5s ease',
        padding: 16,
      }}
    >
      <div
        style={{
          background: 'var(--zg-white)',
          borderRadius: 24,
          boxShadow: '0 4px 40px rgba(0, 30, 90, 0.08)',
          padding: '40px 48px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 32,
          width: '100%',
          maxWidth: 440,
        }}
      >
        {/* Header */}
        <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1
            style={{
              font: 'var(--zf-body-16--600)',
              color: 'var(--zc-blue-dark)',
              letterSpacing: '0.5px',
              textTransform: 'uppercase',
              fontSize: 13,
            }}
          >
            Pomodoro
          </h1>
          <button
            className="btn-icon btn-secondary"
            onClick={() => setShowSettings(true)}
            aria-label="Open settings"
            title="Settings"
            style={{ width: 36, height: 36, borderRadius: 8 }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M19.14 12.94c.04-.3.06-.61.06-.94s-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96a7.02 7.02 0 0 0-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.48.48 0 0 0-.59.22L2.74 8.87a.47.47 0 0 0 .12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.47.47 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.37 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.57 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.47.47 0 0 0-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z" />
            </svg>
          </button>
        </div>

        {/* Mode selector — wrapped in data-mode so CSS can target active tab colour */}
        <div data-mode={mode} style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
          <ModeSelector mode={mode} onChange={handleModeChange} />
        </div>

        {/* Timer ring */}
        <TimerRing progress={progress} mode={mode} timeLeft={timeLeft} />

        {/* Mode label */}
        <p style={{ font: 'var(--zf-body-16)', color: 'var(--zg-2)', marginTop: -16 }}>
          {MODE_LABELS[mode]}
        </p>

        {/* Controls — data-mode drives button colour via CSS */}
        <ControlButtons
          running={running}
          mode={mode}
          onToggle={handleToggle}
          onReset={handleReset}
          onSkip={handleSkip}
        />

        {/* Session progress */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <SessionDots
            completed={displayedCompleted}
            total={settings.sessionsBeforeLongBreak}
            mode={mode}
          />
          <span style={{ font: 'var(--zf-capt-12)', color: 'var(--zg-3)' }}>
            {completedSessions} session{completedSessions !== 1 ? 's' : ''} completed today
          </span>
        </div>
      </div>

      {showSettings && (
        <SettingsPanel
          settings={settings}
          onSave={handleSaveSettings}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}
