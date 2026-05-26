import React from 'react';
import { CalendarEvent, EventColor } from '../types';
import { formatDisplayDate } from '../utils/dateUtils';

interface MiniEventPanelProps {
  dateStr: string;
  events: CalendarEvent[];
  onAddEvent: () => void;
  onEventClick: (event: CalendarEvent) => void;
  onClose: () => void;
}

const COLOR_CLASSES: Record<EventColor, string> = {
  blue: 'bg-blue-500',
  red: 'bg-red-500',
  green: 'bg-green-500',
  yellow: 'bg-yellow-400',
  purple: 'bg-purple-500',
  pink: 'bg-pink-500',
};

const COLOR_TEXT: Record<EventColor, string> = {
  blue: 'text-blue-700 bg-blue-50 border-blue-200',
  red: 'text-red-700 bg-red-50 border-red-200',
  green: 'text-green-700 bg-green-50 border-green-200',
  yellow: 'text-yellow-700 bg-yellow-50 border-yellow-200',
  purple: 'text-purple-700 bg-purple-50 border-purple-200',
  pink: 'text-pink-700 bg-pink-50 border-pink-200',
};

export default function MiniEventPanel({
  dateStr,
  events,
  onAddEvent,
  onEventClick,
  onClose,
}: MiniEventPanelProps) {
  return (
    <div className="w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-indigo-500 to-purple-600">
        <span className="text-white font-medium text-sm">{formatDisplayDate(dateStr)}</span>
        <button onClick={onClose} className="text-white/80 hover:text-white text-lg leading-none">×</button>
      </div>

      {/* Events list */}
      <div className="p-3 max-h-64 overflow-y-auto">
        {events.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-4">No events</p>
        ) : (
          <div className="space-y-2">
            {events.map(event => (
              <button
                key={event.id}
                onClick={() => onEventClick(event)}
                className={`w-full text-left border rounded-lg px-3 py-2 text-xs hover:opacity-80 transition-opacity ${COLOR_TEXT[event.color]}`}
              >
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full shrink-0 ${COLOR_CLASSES[event.color]}`} />
                  <span className="font-medium truncate">{event.title}</span>
                  {event.time && <span className="ml-auto shrink-0 opacity-70">{event.time}</span>}
                </div>
                {event.description && (
                  <p className="mt-1 ml-4 opacity-70 truncate">{event.description}</p>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Add button */}
      <div className="p-3 border-t border-gray-100">
        <button
          onClick={onAddEvent}
          className="w-full bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium py-2 rounded-lg transition-colors"
        >
          + Add Event
        </button>
      </div>
    </div>
  );
}
