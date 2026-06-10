import { useState, useEffect, useCallback, useRef } from 'react';
import type { Mode, Settings } from '../types';

const DEFAULT_SETTINGS: Settings = {
  pomodoro: 25,
  shortBreak: 5,
  longBreak: 15,
  longBreakInterval: 4,
  autoStartBreaks: false,
  autoStartPomodoros: false,
};

export function useTimer() {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [mode, setMode] = useState<Mode>('pomodoro');
  const [secondsLeft, setSecondsLeft] = useState(settings.pomodoro * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [completedPomodoros, setCompletedPomodoros] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const justFinishedRef = useRef(false);

  const getDuration = useCallback(
    (m: Mode) => {
      if (m === 'pomodoro') return settings.pomodoro * 60;
      if (m === 'shortBreak') return settings.shortBreak * 60;
      return settings.longBreak * 60;
    },
    [settings]
  );

  // When mode changes, reset timer
  useEffect(() => {
    setSecondsLeft(getDuration(mode));
    setIsRunning(false);
  }, [mode, getDuration]);

  const handleFinish = useCallback(() => {
    setIsRunning(false);
    justFinishedRef.current = true;

    if (mode === 'pomodoro') {
      const next = completedPomodoros + 1;
      setCompletedPomodoros(next);
      const nextMode: Mode =
        next % settings.longBreakInterval === 0 ? 'longBreak' : 'shortBreak';
      setMode(nextMode);
      if (settings.autoStartBreaks) {
        setTimeout(() => setIsRunning(true), 300);
      }
    } else {
      setMode('pomodoro');
      if (settings.autoStartPomodoros) {
        setTimeout(() => setIsRunning(true), 300);
      }
    }

    // Browser notification
    if (Notification.permission === 'granted') {
      new Notification(
        mode === 'pomodoro' ? 'Pomodoro complete! Time for a break.' : 'Break over! Back to work.'
      );
    }
  }, [mode, completedPomodoros, settings]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft((s) => {
          if (s <= 1) {
            clearInterval(intervalRef.current!);
            handleFinish();
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, handleFinish]);

  const toggle = useCallback(() => setIsRunning((r) => !r), []);

  const reset = useCallback(() => {
    setIsRunning(false);
    setSecondsLeft(getDuration(mode));
  }, [mode, getDuration]);

  const switchMode = useCallback((m: Mode) => {
    setMode(m);
  }, []);

  const updateSettings = useCallback((s: Settings) => {
    setSettings(s);
  }, []);

  const progress = 1 - secondsLeft / getDuration(mode);

  return {
    mode,
    secondsLeft,
    isRunning,
    completedPomodoros,
    settings,
    progress,
    toggle,
    reset,
    switchMode,
    updateSettings,
  };
}
