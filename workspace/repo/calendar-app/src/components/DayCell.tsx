import React from 'react';
import { CalendarEvent, EventColor } from '../types';

interface DayCellProps {
  day: number | null;
  dateStr: string;
  isToday: boolean;
  isSelected: boolean;
  isCurrentMonth: boolean;
  events: CalendarEvent[];
  onClick: () => void;
  onEventClick: (event: CalendarEvent, e: React.MouseEvent) => void;
}

const COLOR_CLASSES: Record<EventColor, string> = {
  blue: 'bg-blue-500',
  red: 'bg-red-500',
  green: 'bg-green-500',
  yellow: 'bg-yellow-400',
  purple: 'bg-purple-500',
  pink: 'bg-pink-500',
};

export default function DayCell({
  day,
  dateStr,
  isToday,
  isSelected,
  isCurrentMonth,
  events,
  onClick,
  onEventClick,
}: DayCellProps) {
  if (day === null) {
    return <div className="h-24 sm:h-28 bg-gray-50/50 border border-gray-100" />;
  }

  const MAX_VISIBLE = 3;
  const visible = events.slice(0, MAX_VISIBLE);
  const overflow = events.length - MAX_VISIBLE;

  return (
    <div
      onClick={onClick}
      className={`h-24 sm:h-28 border border-gray-100 p-1 cursor-pointer transition-colors group
        ${isCurrentMonth ? 'bg-white hover:bg-indigo-50/40' : 'bg-gray-50/60'}
        ${isSelected ? 'bg-indigo-50 border-indigo-300' : ''}
      `}
    >
      {/* Day number */}
      <div className="flex justify-end mb-1">
        <span
          className={`w-6 h-6 flex items-center justify-center text-xs font-medium rounded-full transition-colors
            ${isToday ? 'bg-indigo-500 text-white' : isCurrentMonth ? 'text-gray-700' : 'text-gray-400'}
            ${isSelected && !isToday ? 'bg-indigo-100 text-indigo-700' : ''}
          `}
        >
          {day}
        </span>
      </div>

      {/* Events */}
      <div className="space-y-0.5 overflow-hidden">
        {visible.map(event => (
          <button
            key={event.id}
            onClick={e => { e.stopPropagation(); onEventClick(event, e); }}
            className={`w-full text-left flex items-center gap-1 px-1 py-0.5 rounded text-white text-xs truncate hover:opacity-80 transition-opacity ${COLOR_CLASSES[event.color]}`}
          >
            {event.time && (
              <span className="shrink-0 opacity-80">{event.time}</span>
            )}
            <span className="truncate">{event.title}</span>
          </button>
        ))}
        {overflow > 0 && (
          <p className="text-xs text-gray-500 px-1">+{overflow} more</p>
        )}
      </div>
    </div>
  );
}
