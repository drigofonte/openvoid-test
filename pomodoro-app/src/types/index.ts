export type Mode = 'pomodoro' | 'shortBreak' | 'longBreak';

export interface Settings {
  pomodoro: number;
  shortBreak: number;
  longBreak: number;
  longBreakInterval: number;
  autoStartBreaks: boolean;
  autoStartPomodoros: boolean;
}

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  pomodoros: number;
}
