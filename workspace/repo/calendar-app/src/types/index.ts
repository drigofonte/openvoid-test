export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // ISO date string YYYY-MM-DD
  time?: string; // HH:MM
  color: EventColor;
  description?: string;
}

export type EventColor = 'blue' | 'red' | 'green' | 'yellow' | 'purple' | 'pink';

export type ViewMode = 'month' | 'week' | 'day';
