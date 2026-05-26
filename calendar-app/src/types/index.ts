export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  startTime?: string; // HH:MM
  endTime?: string; // HH:MM
  color: EventColor;
  description?: string;
  allDay?: boolean;
}

export type EventColor =
  | 'blue'
  | 'red'
  | 'green'
  | 'purple'
  | 'yellow'
  | 'pink'
  | 'indigo'
  | 'orange';

export type ViewMode = 'month' | 'week' | 'day' | 'agenda';
