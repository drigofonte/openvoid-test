export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  color: EventColor;
  description?: string;
  startTime?: string; // HH:MM
  endTime?: string;   // HH:MM
}

export type EventColor =
  | 'blue'
  | 'green'
  | 'red'
  | 'purple'
  | 'orange'
  | 'pink'
  | 'teal';

export type ViewMode = 'month' | 'week';
