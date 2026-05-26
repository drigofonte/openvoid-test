import { useState, useCallback } from 'react';
import { CalendarEvent, EventColor } from '../types';

const COLOR_OPTIONS: EventColor[] = ['blue', 'red', 'green', 'yellow', 'purple', 'pink'];

function generateId(): string {
  return Math.random().toString(36).slice(2, 11);
}

function getSampleEvents(): CalendarEvent[] {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');

  return [
    {
      id: generateId(),
      title: 'Team Standup',
      date: `${year}-${month}-${String(today.getDate()).padStart(2, '0')}`,
      time: '09:00',
      color: 'blue',
      description: 'Daily team sync',
    },
    {
      id: generateId(),
      title: 'Lunch with Alex',
      date: `${year}-${month}-${String(Math.min(today.getDate() + 2, 28)).padStart(2, '0')}`,
      time: '12:30',
      color: 'green',
    },
    {
      id: generateId(),
      title: 'Project Review',
      date: `${year}-${month}-${String(Math.min(today.getDate() + 5, 28)).padStart(2, '0')}`,
      time: '14:00',
      color: 'purple',
      description: 'Q2 project status review',
    },
  ];
}

export function useCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [events, setEvents] = useState<CalendarEvent[]>(getSampleEvents());
  const [colorOptions] = useState<EventColor[]>(COLOR_OPTIONS);

  const goToPrevMonth = useCallback(() => {
    setCurrentDate(prev => {
      const d = new Date(prev);
      d.setMonth(d.getMonth() - 1);
      return d;
    });
  }, []);

  const goToNextMonth = useCallback(() => {
    setCurrentDate(prev => {
      const d = new Date(prev);
      d.setMonth(d.getMonth() + 1);
      return d;
    });
  }, []);

  const goToToday = useCallback(() => {
    setCurrentDate(new Date());
  }, []);

  const addEvent = useCallback((event: Omit<CalendarEvent, 'id'>) => {
    setEvents(prev => [...prev, { ...event, id: generateId() }]);
  }, []);

  const updateEvent = useCallback((id: string, updates: Partial<Omit<CalendarEvent, 'id'>>) => {
    setEvents(prev => prev.map(e => (e.id === id ? { ...e, ...updates } : e)));
  }, []);

  const deleteEvent = useCallback((id: string) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  }, []);

  const getEventsForDate = useCallback(
    (dateStr: string) => events.filter(e => e.date === dateStr),
    [events]
  );

  return {
    currentDate,
    selectedDate,
    setSelectedDate,
    events,
    colorOptions,
    goToPrevMonth,
    goToNextMonth,
    goToToday,
    addEvent,
    updateEvent,
    deleteEvent,
    getEventsForDate,
  };
}
