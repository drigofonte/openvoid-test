import { useState } from 'react';
import { ViewMode, CalendarEvent } from './types';
import { useEvents } from './hooks/useEvents';
import { MonthView } from './components/MonthView';
import { WeekView } from './components/WeekView';
import { DayView } from './components/DayView';
import { AgendaView } from './components/AgendaView';
import { EventModal } from './components/EventModal';
import { formatDate, MONTH_NAMES, parseDate } from './utils/dateUtils';

const VIEW_LABELS: Record<ViewMode, string> = {
  month: 'Month',
  week: 'Week',
  day: 'Day',
  agenda: 'Agenda',
};

export default function App() {
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(today);
  const [selectedDate, setSelectedDate] = useState(formatDate(today));
  const [view, setView] = useState<ViewMode>('month');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [modalDate, setModalDate] = useState<string>(formatDate(today));

  const { events, addEvent, updateEvent, deleteEvent, getEventsForDate } = useEvents();

  function navigate(direction: 'prev' | 'next') {
    setCurrentDate(prev => {
      const d = new Date(prev);
      switch (view) {
        case 'month':
          d.setMonth(d.getMonth() + (direction === 'next' ? 1 : -1));
          break;
        case 'week':
          d.setDate(d.getDate() + (direction === 'next' ? 7 : -7));
          break;
        case 'day':
          d.setDate(d.getDate() + (direction === 'next' ? 1 : -1));
          break;
        case 'agenda':
          d.setDate(d.getDate() + (direction === 'next' ? 30 : -30));
          break;
      }
      return d;
    });
  }

  function goToToday() {
    setCurrentDate(today);
    setSelectedDate(formatDate(today));
  }

  function handleSelectDate(dateStr: string) {
    setSelectedDate(dateStr);
    setCurrentDate(parseDate(dateStr));
  }

  function openNewEvent(date?: string) {
    setEditingEvent(null);
    setModalDate(date ?? selectedDate);
    setModalOpen(true);
  }

  function openEditEvent(event: CalendarEvent) {
    setEditingEvent(event);
    setModalOpen(true);
  }

  function handleSave(eventData: Omit<CalendarEvent, 'id'>) {
    if (editingEvent) {
      updateEvent(editingEvent.id, eventData);
    } else {
      addEvent(eventData);
    }
  }

  function getHeaderLabel() {
    switch (view) {
      case 'month':
        return `${MONTH_NAMES[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
      case 'week': {
        const start = new Date(currentDate);
        start.setDate(currentDate.getDate() - currentDate.getDay());
        const end = new Date(start);
        end.setDate(start.getDate() + 6);
        if (start.getMonth() === end.getMonth()) {
          return `${MONTH_NAMES[start.getMonth()]} ${start.getFullYear()}`;
        }
        return `${MONTH_NAMES[start.getMonth()]} – ${MONTH_NAMES[end.getMonth()]} ${end.getFullYear()}`;
      }
      case 'day':
        return `${MONTH_NAMES[currentDate.getMonth()]} ${currentDate.getDate()}, ${currentDate.getFullYear()}`;
      case 'agenda':
        return `${MONTH_NAMES[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top bar */}
      <header className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3 flex items-center gap-3 flex-wrap">
        {/* Logo */}
        <div className="flex items-center gap-2 mr-2">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <span className="font-semibold text-gray-900 hidden sm:block">Calendar</span>
        </div>

        {/* Today button */}
        <button
          onClick={goToToday}
          className="px-3 py-1.5 text-sm font-medium text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Today
        </button>

        {/* Navigation */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => navigate('prev')}
            className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => navigate('next')}
            className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Current date label */}
        <h1 className="text-lg font-semibold text-gray-900 flex-1 min-w-0 truncate">
          {getHeaderLabel()}
        </h1>

        {/* View switcher */}
        <div className="flex items-center bg-gray-100 rounded-lg p-0.5">
          {(Object.keys(VIEW_LABELS) as ViewMode[]).map(v => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors
                ${view === v ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}
              `}
            >
              {VIEW_LABELS[v]}
            </button>
          ))}
        </div>

        {/* New event */}
        <button
          onClick={() => openNewEvent()}
          className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          <span className="hidden sm:block">New event</span>
        </button>
      </header>

      {/* Main content */}
      <main className="flex-1 overflow-hidden">
        <div className="h-full" style={{ height: 'calc(100vh - 65px)' }}>
          {view === 'month' && (
            <MonthView
              year={currentDate.getFullYear()}
              month={currentDate.getMonth()}
              selectedDate={selectedDate}
              onSelectDate={dateStr => { handleSelectDate(dateStr); openNewEvent(dateStr); }}
              getEventsForDate={getEventsForDate}
              onEventClick={openEditEvent}
            />
          )}
          {view === 'week' && (
            <WeekView
              currentDate={currentDate}
              selectedDate={selectedDate}
              onSelectDate={dateStr => { handleSelectDate(dateStr); openNewEvent(dateStr); }}
              getEventsForDate={getEventsForDate}
              onEventClick={openEditEvent}
            />
          )}
          {view === 'day' && (
            <DayView
              currentDate={currentDate}
              getEventsForDate={getEventsForDate}
              onEventClick={openEditEvent}
            />
          )}
          {view === 'agenda' && (
            <AgendaView
              currentDate={currentDate}
              events={events}
              onEventClick={openEditEvent}
              onSelectDate={handleSelectDate}
            />
          )}
        </div>
      </main>

      {/* Event modal */}
      <EventModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        onDelete={deleteEvent}
        initialDate={modalDate}
        event={editingEvent}
      />
    </div>
  );
}
