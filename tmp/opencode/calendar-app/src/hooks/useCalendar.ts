import { useState, useCallback } from 'react';
import type { CalendarEvent, ViewMode } from '../types';
import { formatDate, addMonths, addDays, getWeekDays } from '../utils/dateUtils';

const INITIAL_EVENTS: CalendarEvent[] = [
  {
    id: '1',
    title: 'Team Standup',
    date: formatDate(new Date()),
    color: 'blue',
    startTime: '09:00',
    endTime: '09:30',
  },
  {
    id: '2',
    title: 'Design Review',
    date: formatDate(addDays(new Date(), 2)),
    color: 'purple',
    startTime: '14:00',
    endTime: '15:00',
  },
  {
    id: '3',
    title: 'Sprint Planning',
    date: formatDate(addDays(new Date(), 5)),
    color: 'green',
    startTime: '10:00',
    endTime: '11:30',
  },
  {
    id: '4',
    title: 'Client Call',
    date: formatDate(addDays(new Date(), -2)),
    color: 'orange',
    startTime: '11:00',
    endTime: '11:45',
  },
  {
    id: '5',
    title: 'Lunch with Team',
    date: formatDate(addDays(new Date(), 1)),
    color: 'teal',
    startTime: '12:30',
    endTime: '13:30',
  },
];

let nextId = 100;

export function useCalendar() {
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(today);
  const [viewMode, setViewMode] = useState<ViewMode>('month');
  const [events, setEvents] = useState<CalendarEvent[]>(INITIAL_EVENTS);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalDate, setModalDate] = useState<string>('');

  const goToPrev = useCallback(() => {
    if (viewMode === 'month') {
      setCurrentDate(prev => addMonths(prev, -1));
    } else {
      setCurrentDate(prev => addDays(prev, -7));
    }
  }, [viewMode]);

  const goToNext = useCallback(() => {
    if (viewMode === 'month') {
      setCurrentDate(prev => addMonths(prev, 1));
    } else {
      setCurrentDate(prev => addDays(prev, 7));
    }
  }, [viewMode]);

  const goToToday = useCallback(() => {
    setCurrentDate(new Date());
  }, []);

  const moveEvent = useCallback((eventId: string, newDate: string) => {
    setEvents(prev =>
      prev.map(e => (e.id === eventId ? { ...e, date: newDate } : e))
    );
  }, []);

  const addEvent = useCallback((event: Omit<CalendarEvent, 'id'>) => {
    const newEvent: CalendarEvent = { ...event, id: String(nextId++) };
    setEvents(prev => [...prev, newEvent]);
  }, []);

  const updateEvent = useCallback((updated: CalendarEvent) => {
    setEvents(prev => prev.map(e => (e.id === updated.id ? updated : e)));
  }, []);

  const deleteEvent = useCallback((id: string) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  }, []);

  const openAddModal = useCallback((date: string) => {
    setSelectedEvent(null);
    setModalDate(date);
    setIsModalOpen(true);
  }, []);

  const openEditModal = useCallback((event: CalendarEvent) => {
    setSelectedEvent(event);
    setModalDate(event.date);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  }, []);

  const weekDays = getWeekDays(currentDate);

  return {
    currentDate,
    viewMode,
    setViewMode,
    events,
    selectedEvent,
    isModalOpen,
    modalDate,
    goToPrev,
    goToNext,
    goToToday,
    moveEvent,
    addEvent,
    updateEvent,
    deleteEvent,
    openAddModal,
    openEditModal,
    closeModal,
    weekDays,
  };
}
