export type TimerMode = 'work' | 'shortBreak' | 'longBreak';

export interface Settings {
  workDuration: number;       // minutes
  shortBreakDuration: number; // minutes
  longBreakDuration: number;  // minutes
  longBreakInterval: number;  // pomodoros before long break
  autoStartBreaks: boolean;
  autoStartPomodoros: boolean;
}

export interface Session {
  id: string;
  mode: TimerMode;
  completedAt: Date;
  duration: number; // seconds
}
