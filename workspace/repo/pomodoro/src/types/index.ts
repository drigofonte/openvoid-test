export type Mode = 'work' | 'short-break' | 'long-break';

export interface Settings {
  workDuration: number;       // minutes
  shortBreakDuration: number; // minutes
  longBreakDuration: number;  // minutes
  longBreakInterval: number;  // sessions before long break
  autoStartBreaks: boolean;
  autoStartPomodoros: boolean;
}

export interface Session {
  id: string;
  mode: Mode;
  completedAt: string; // ISO string
  durationMinutes: number;
}
