import { useState, useEffect } from 'react';
import { CalendarEvent } from '../types';
import { formatDate } from '../utils/dateUtils';

const STORAGE_KEY = 'calendar-events';

function seedEvents(): CalendarEvent[] {
  const today = new Date();
  const fmt = (d: Date) => formatDate(d);

  const offset = (days: number) => {
    const d = new Date(today);
    d.setDate(today.getDate() + days);
    return d;
  };

  return [
    {
      id: '1',
      title: 'Team standup',
      date: fmt(today),
      startTime: '09:00',
      endTime: '09:30',
      color: 'blue',
      description: 'Daily sync with the engineering team',
    },
    {
      id: '2',
      title: 'Lunch with Alex',
      date: fmt(offset(1)),
      startTime: '12:00',
      endTime: '13:00',
      color: 'green',
    },
    {
      id: '3',
      title: 'Product review',
      date: fmt(offset(2)),
      startTime: '14:00',
      endTime: '15:30',
      color: 'purple',
      description: 'Q2 roadmap discussion',
    },
    {
      id: '4',
      title: 'Project deadline',
      date: fmt(offset(5)),
      color: 'red',
      allDay: true,
      description: 'Final deliverables due',
    },
    {
      id: '5',
      title: 'Team offsite',
      date: fmt(offset(-2)),
      color: 'orange',
      allDay: true,
    },
  ];
}

export function useEvents() {
  const [events, setEvents] = useState<CalendarEvent[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) return JSON.parse(stored);
    } catch {
      // ignore
    }
    return seedEvents();
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  }, [events]);

  function addEvent(event: Omit<CalendarEvent, 'id'>) {
    const newEvent: CalendarEvent = { ...event, id: crypto.randomUUID() };
    setEvents(prev => [...prev, newEvent]);
    return newEvent;
  }

  function updateEvent(id: string, updates: Partial<CalendarEvent>) {
    setEvents(prev => prev.map(e => (e.id === id ? { ...e, ...updates } : e)));
  }

  function deleteEvent(id: string) {
    setEvents(prev => prev.filter(e => e.id !== id));
  }

  function getEventsForDate(dateStr: string): CalendarEvent[] {
    return events
      .filter(e => e.date === dateStr)
      .sort((a, b) => {
        if (a.allDay && !b.allDay) return -1;
        if (!a.allDay && b.allDay) return 1;
        return (a.startTime ?? '').localeCompare(b.startTime ?? '');
      });
  }

  return { events, addEvent, updateEvent, deleteEvent, getEventsForDate };
}
