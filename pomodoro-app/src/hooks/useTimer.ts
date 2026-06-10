import { useState, useEffect, useRef, useCallback } from 'react';
import { TimerMode, Settings, Session } from '../types';

const DEFAULT_SETTINGS: Settings = {
  workDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  longBreakInterval: 4,
  autoStartBreaks: false,
  autoStartPomodoros: false,
};

function getDuration(mode: TimerMode, settings: Settings): number {
  switch (mode) {
    case 'work': return settings.workDuration * 60;
    case 'shortBreak': return settings.shortBreakDuration * 60;
    case 'longBreak': return settings.longBreakDuration * 60;
  }
}

export function useTimer() {
  const [settings, setSettings] = useState<Settings>(() => {
    try {
      const saved = localStorage.getItem('pomodoro-settings');
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [mode, setMode] = useState<TimerMode>('work');
  const [timeLeft, setTimeLeft] = useState(() => getDuration('work', settings));
  const [isRunning, setIsRunning] = useState(false);
  const [pomodoroCount, setPomodoroCount] = useState(0);
  const [sessions, setSessions] = useState<Session[]>([]);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const modeRef = useRef(mode);
  const settingsRef = useRef(settings);
  const pomodoroCountRef = useRef(pomodoroCount);

  modeRef.current = mode;
  settingsRef.current = settings;
  pomodoroCountRef.current = pomodoroCount;

  const playSound = useCallback((type: 'start' | 'end') => {
    try {
      const ctx = new AudioContext();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      if (type === 'end') {
        oscillator.frequency.setValueAtTime(880, ctx.currentTime);
        oscillator.frequency.setValueAtTime(660, ctx.currentTime + 0.1);
        oscillator.frequency.setValueAtTime(880, ctx.currentTime + 0.2);
        gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 0.5);
      } else {
        oscillator.frequency.setValueAtTime(440, ctx.currentTime);
        gainNode.gain.setValueAtTime(0.2, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 0.2);
      }
    } catch {
      // Audio not available
    }
  }, []);

  const switchMode = useCallback((newMode: TimerMode, auto = false) => {
    setMode(newMode);
    setTimeLeft(getDuration(newMode, settingsRef.current));
    setIsRunning(false);

    if (auto) {
      setTimeout(() => {
        if (newMode === 'work' && settingsRef.current.autoStartPomodoros) {
          setIsRunning(true);
        } else if (newMode !== 'work' && settingsRef.current.autoStartBreaks) {
          setIsRunning(true);
        }
      }, 300);
    }
  }, []);

  const handleComplete = useCallback(() => {
    const currentMode = modeRef.current;
    const count = pomodoroCountRef.current;

    playSound('end');

    setSessions(prev => [...prev, {
      id: crypto.randomUUID(),
      mode: currentMode,
      completedAt: new Date(),
      duration: getDuration(currentMode, settingsRef.current),
    }]);

    if (currentMode === 'work') {
      const newCount = count + 1;
      setPomodoroCount(newCount);

      if (newCount % settingsRef.current.longBreakInterval === 0) {
        switchMode('longBreak', true);
      } else {
        switchMode('shortBreak', true);
      }
    } else {
      switchMode('work', true);
    }
  }, [playSound, switchMode]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(intervalRef.current!);
            setIsRunning(false);
            handleComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, handleComplete]);

  // Update document title
  useEffect(() => {
    const mins = Math.floor(timeLeft / 60).toString().padStart(2, '0');
    const secs = (timeLeft % 60).toString().padStart(2, '0');
    const label = mode === 'work' ? 'Focus' : mode === 'shortBreak' ? 'Short Break' : 'Long Break';
    document.title = `${mins}:${secs} — ${label} | Pomodoro`;
  }, [timeLeft, mode]);

  const start = useCallback(() => {
    playSound('start');
    setIsRunning(true);
  }, [playSound]);

  const pause = useCallback(() => setIsRunning(false), []);

  const reset = useCallback(() => {
    setIsRunning(false);
    setTimeLeft(getDuration(modeRef.current, settingsRef.current));
  }, []);

  const skip = useCallback(() => {
    setIsRunning(false);
    handleComplete();
  }, [handleComplete]);

  const updateSettings = useCallback((newSettings: Settings) => {
    setSettings(newSettings);
    localStorage.setItem('pomodoro-settings', JSON.stringify(newSettings));
    // Reset timer if not running
    setTimeLeft(getDuration(modeRef.current, newSettings));
    setIsRunning(false);
  }, []);

  const progress = 1 - timeLeft / getDuration(mode, settings);

  return {
    mode,
    timeLeft,
    isRunning,
    pomodoroCount,
    sessions,
    settings,
    progress,
    start,
    pause,
    reset,
    skip,
    switchMode,
    updateSettings,
  };
}
