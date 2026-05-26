import React, { useState } from 'react';
import type { CalendarEvent } from '../types';
import {
  getDaysInMonth,
  getFirstDayOfMonth,
  formatDate,
  isToday,
  isSameDay,
} from '../utils/dateUtils';
import EventChip from './EventChip';

const WEEK_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

interface Props {
  currentDate: Date;
  events: CalendarEvent[];
  onAddEvent: (date: string) => void;
  onEditEvent: (event: CalendarEvent) => void;
  onMoveEvent: (eventId: string, newDate: string) => void;
}

export default function MonthView({
  currentDate,
  events,
  onAddEvent,
  onEditEvent,
  onMoveEvent,
}: Props) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = getFirstDayOfMonth(year, month);
  const daysInMonth = getDaysInMonth(year, month);
  const prevMonthDays = getDaysInMonth(year, month - 1);

  const [dragOverDate, setDragOverDate] = useState<string | null>(null);

  // Build grid: 6 rows × 7 cols
  const cells: { date: Date; isCurrentMonth: boolean }[] = [];

  for (let i = 0; i < firstDay; i++) {
    const d = prevMonthDays - firstDay + 1 + i;
    cells.push({ date: new Date(year, month - 1, d), isCurrentMonth: false });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ date: new Date(year, month, d), isCurrentMonth: true });
  }
  const remaining = 42 - cells.length;
  for (let d = 1; d <= remaining; d++) {
    cells.push({ date: new Date(year, month + 1, d), isCurrentMonth: false });
  }

  const eventsForDate = (date: Date) =>
    events.filter(e => isSameDay(new Date(e.date + 'T00:00:00'), date));

  const handleDragStart = (e: React.DragEvent, event: CalendarEvent) => {
    e.dataTransfer.setData('eventId', event.id);
  };

  const handleDragOver = (e: React.DragEvent, dateStr: string) => {
    e.preventDefault();
    setDragOverDate(dateStr);
  };

  const handleDrop = (e: React.DragEvent, dateStr: string) => {
    e.preventDefault();
    const eventId = e.dataTransfer.getData('eventId');
    if (eventId) onMoveEvent(eventId, dateStr);
    setDragOverDate(null);
  };

  const handleDragEnd = () => {
    setDragOverDate(null);
  };

  return (
    <div className="month-view">
      <div className="weekday-header">
        {WEEK_DAYS.map(d => (
          <div key={d} className="weekday-label">{d}</div>
        ))}
      </div>
      <div className="month-grid">
        {cells.map(({ date, isCurrentMonth }, idx) => {
          const dateStr = formatDate(date);
          const dayEvents = eventsForDate(date);
          const isDragOver = dragOverDate === dateStr;
          const today = isToday(date);

          return (
            <div
              key={idx}
              className={[
                'day-cell',
                !isCurrentMonth ? 'other-month' : '',
                isDragOver ? 'drag-over' : '',
                today ? 'today' : '',
              ].filter(Boolean).join(' ')}
              onDragOver={e => handleDragOver(e, dateStr)}
              onDrop={e => handleDrop(e, dateStr)}
              onDragEnd={handleDragEnd}
              onClick={() => isCurrentMonth && onAddEvent(dateStr)}
            >
              <div className={`day-number ${today ? 'today-dot' : ''}`}>
                {date.getDate()}
              </div>
              <div className="day-events">
                {dayEvents.map(ev => (
                  <EventChip
                    key={ev.id}
                    event={ev}
                    onEdit={onEditEvent}
                    onDragStart={handleDragStart}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
