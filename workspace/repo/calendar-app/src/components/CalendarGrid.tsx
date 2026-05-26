import React from 'react';
import DayCell from './DayCell';
import { CalendarEvent } from '../types';
import {
  getDaysInMonth,
  getFirstDayOfMonth,
  toDateString,
  todayString,
  DAY_NAMES,
} from '../utils/dateUtils';

interface CalendarGridProps {
  currentDate: Date;
  selectedDate: string | null;
  getEventsForDate: (dateStr: string) => CalendarEvent[];
  onDayClick: (dateStr: string) => void;
  onEventClick: (event: CalendarEvent, e: React.MouseEvent) => void;
}

export default function CalendarGrid({
  currentDate,
  selectedDate,
  getEventsForDate,
  onDayClick,
  onEventClick,
}: CalendarGridProps) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const today = todayString();

  // Build grid cells: leading nulls + days of month
  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  // Pad to complete final row
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <div className="flex-1 overflow-auto">
      {/* Day headers */}
      <div className="grid grid-cols-7 border-b border-gray-200 bg-gray-50">
        {DAY_NAMES.map(d => (
          <div key={d} className="py-2 text-center text-xs font-semibold text-gray-500 uppercase tracking-wide">
            {d}
          </div>
        ))}
      </div>

      {/* Calendar cells */}
      <div className="grid grid-cols-7">
        {cells.map((day, idx) => {
          const dateStr = day ? toDateString(year, month, day) : '';
          return (
            <DayCell
              key={idx}
              day={day}
              dateStr={dateStr}
              isToday={dateStr === today}
              isSelected={dateStr === selectedDate}
              isCurrentMonth={day !== null}
              events={day ? getEventsForDate(dateStr) : []}
              onClick={() => day && onDayClick(dateStr)}
              onEventClick={onEventClick}
            />
          );
        })}
      </div>
    </div>
  );
}
