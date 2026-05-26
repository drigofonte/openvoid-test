import React, { useState } from 'react';
import { useCalendar } from './hooks/useCalendar';
import CalendarGrid from './components/CalendarGrid';
import EventModal from './components/EventModal';
import MiniEventPanel from './components/MiniEventPanel';
import { CalendarEvent } from './types';
import { MONTH_NAMES } from './utils/dateUtils';

export default function App() {
  const {
    currentDate,
    selectedDate,
    setSelectedDate,
    colorOptions,
    goToPrevMonth,
    goToNextMonth,
    goToToday,
    addEvent,
    updateEvent,
    deleteEvent,
    getEventsForDate,
  } = useCalendar();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);

  function openNewEvent(dateStr?: string) {
    if (dateStr) setSelectedDate(dateStr);
    setEditingEvent(null);
    setModalOpen(true);
    setPanelOpen(false);
  }

  function openEditEvent(event: CalendarEvent) {
    setEditingEvent(event);
    setModalOpen(true);
    setPanelOpen(false);
  }

  function handleDayClick(dateStr: string) {
    setSelectedDate(dateStr);
    setPanelOpen(true);
  }

  function handleEventClick(event: CalendarEvent, e: React.MouseEvent) {
    e.stopPropagation();
    openEditEvent(event);
  }

  function handleSave(data: Omit<CalendarEvent, 'id'>) {
    if (editingEvent) {
      updateEvent(editingEvent.id, data);
    } else {
      addEvent(data);
    }
  }

  const panelEvents = selectedDate ? getEventsForDate(selectedDate) : [];
  const month = currentDate.getMonth();
  const year = currentDate.getFullYear();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-indigo-50 flex flex-col">
      {/* Top bar */}
      <header className="bg-white border-b border-gray-200 shadow-sm px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center gap-3">
          {/* Logo */}
          <div className="flex items-center gap-2 mr-4">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="font-bold text-gray-900 text-lg hidden sm:block">Calendar</span>
          </div>

          {/* Navigation */}
          <button
            onClick={goToPrevMonth}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-600"
            aria-label="Previous month"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <h1 className="text-base sm:text-lg font-semibold text-gray-900 min-w-36 text-center">
            {MONTH_NAMES[month]} {year}
          </h1>

          <button
            onClick={goToNextMonth}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-600"
            aria-label="Next month"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <button
            onClick={goToToday}
            className="ml-1 px-3 py-1.5 text-sm font-medium text-indigo-600 border border-indigo-300 rounded-lg hover:bg-indigo-50 transition-colors"
          >
            Today
          </button>

          <div className="flex-1" />

          {/* Add event */}
          <button
            onClick={() => openNewEvent(selectedDate ?? undefined)}
            className="flex items-center gap-1.5 bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span className="hidden sm:inline">New Event</span>
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 max-w-6xl w-full mx-auto flex flex-col px-2 py-4 relative">
        <div className="flex-1 bg-white rounded-2xl shadow-md overflow-hidden flex flex-col">
          <CalendarGrid
            currentDate={currentDate}
            selectedDate={selectedDate}
            getEventsForDate={getEventsForDate}
            onDayClick={handleDayClick}
            onEventClick={handleEventClick}
          />
        </div>

        {/* Day events panel */}
        {panelOpen && selectedDate && (
          <div className="absolute top-8 right-4 z-30">
            <MiniEventPanel
              dateStr={selectedDate}
              events={panelEvents}
              onAddEvent={() => openNewEvent(selectedDate)}
              onEventClick={openEditEvent}
              onClose={() => setPanelOpen(false)}
            />
          </div>
        )}
      </main>

      {/* Event Modal */}
      <EventModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        onDelete={editingEvent ? deleteEvent : undefined}
        editingEvent={editingEvent}
        defaultDate={selectedDate ?? undefined}
        colorOptions={colorOptions}
      />
    </div>
  );
}
