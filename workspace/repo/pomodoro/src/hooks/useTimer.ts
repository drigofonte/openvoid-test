import { useState, useEffect, useRef, useCallback } from 'react';
import type { Mode, Settings, Session } from '../types';

const DEFAULT_SETTINGS: Settings = {
  workDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  longBreakInterval: 4,
  autoStartBreaks: false,
  autoStartPomodoros: false,
};

function getDuration(mode: Mode, settings: Settings): number {
  switch (mode) {
    case 'work':
      return settings.workDuration * 60;
    case 'short-break':
      return settings.shortBreakDuration * 60;
    case 'long-break':
      return settings.longBreakDuration * 60;
  }
}

function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem('pomodoro-settings');
    if (raw) return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {}
  return DEFAULT_SETTINGS;
}

function loadSessions(): Session[] {
  try {
    const raw = localStorage.getItem('pomodoro-sessions');
    if (raw) return JSON.parse(raw);
  } catch {}
  return [];
}

export function useTimer() {
  const [settings, setSettings] = useState<Settings>(loadSettings);
  const [mode, setMode] = useState<Mode>('work');
  const [timeLeft, setTimeLeft] = useState(() => getDuration('work', loadSettings()));
  const [isRunning, setIsRunning] = useState(false);
  const [completedPomodoros, setCompletedPomodoros] = useState(0);
  const [sessions, setSessions] = useState<Session[]>(loadSessions);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const modeRef = useRef(mode);
  const settingsRef = useRef(settings);
  const completedRef = useRef(completedPomodoros);

  modeRef.current = mode;
  settingsRef.current = settings;
  completedRef.current = completedPomodoros;

  // Persist settings
  useEffect(() => {
    localStorage.setItem('pomodoro-settings', JSON.stringify(settings));
  }, [settings]);

  // Persist sessions
  useEffect(() => {
    localStorage.setItem('pomodoro-sessions', JSON.stringify(sessions));
  }, [sessions]);

  const advanceMode = useCallback(() => {
    const current = modeRef.current;
    const s = settingsRef.current;
    const completed = completedRef.current;

    // Record session
    const session: Session = {
      id: crypto.randomUUID(),
      mode: current,
      completedAt: new Date().toISOString(),
      durationMinutes: current === 'work'
        ? s.workDuration
        : current === 'short-break'
        ? s.shortBreakDuration
        : s.longBreakDuration,
    };
    setSessions(prev => [session, ...prev].slice(0, 200));

    let nextMode: Mode;
    let nextCompleted = completed;

    if (current === 'work') {
      nextCompleted = completed + 1;
      setCompletedPomodoros(nextCompleted);
      if (nextCompleted % s.longBreakInterval === 0) {
        nextMode = 'long-break';
      } else {
        nextMode = 'short-break';
      }
    } else {
      nextMode = 'work';
    }

    setMode(nextMode);
    setTimeLeft(getDuration(nextMode, s));

    const shouldAutoStart =
      (nextMode !== 'work' && s.autoStartBreaks) ||
      (nextMode === 'work' && s.autoStartPomodoros);

    setIsRunning(shouldAutoStart);
  }, []);

  useEffect(() => {
    if (!isRunning) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(intervalRef.current!);
          // Play notification sound via browser
          try {
            const ctx = new AudioContext();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.frequency.setValueAtTime(880, ctx.currentTime);
            gain.gain.setValueAtTime(0.3, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
            osc.start();
            osc.stop(ctx.currentTime + 0.8);
          } catch {}
          advanceMode();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isRunning, advanceMode]);

  const toggle = useCallback(() => setIsRunning(r => !r), []);

  const reset = useCallback(() => {
    setIsRunning(false);
    setTimeLeft(getDuration(modeRef.current, settingsRef.current));
  }, []);

  const switchMode = useCallback((newMode: Mode) => {
    setIsRunning(false);
    setMode(newMode);
    setTimeLeft(getDuration(newMode, settingsRef.current));
  }, []);

  const updateSettings = useCallback((newSettings: Settings) => {
    setSettings(newSettings);
    setIsRunning(false);
    setTimeLeft(getDuration(modeRef.current, newSettings));
  }, []);

  const clearSessions = useCallback(() => {
    setSessions([]);
    setCompletedPomodoros(0);
  }, []);

  return {
    mode,
    timeLeft,
    isRunning,
    completedPomodoros,
    sessions,
    settings,
    toggle,
    reset,
    switchMode,
    updateSettings,
    clearSessions,
  };
}
