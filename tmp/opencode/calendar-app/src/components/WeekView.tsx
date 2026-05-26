import React, { useState } from 'react';
import type { CalendarEvent } from '../types';
import { formatDate, isToday, isSameDay } from '../utils/dateUtils';
import EventChip from './EventChip';

const HOURS = Array.from({ length: 24 }, (_, i) => i);

function hourLabel(h: number) {
  if (h === 0) return '12 AM';
  if (h < 12) return `${h} AM`;
  if (h === 12) return '12 PM';
  return `${h - 12} PM`;
}

interface Props {
  weekDays: Date[];
  events: CalendarEvent[];
  onAddEvent: (date: string) => void;
  onEditEvent: (event: CalendarEvent) => void;
  onMoveEvent: (eventId: string, newDate: string) => void;
}

export default function WeekView({
  weekDays,
  events,
  onAddEvent,
  onEditEvent,
  onMoveEvent,
}: Props) {
  const [dragOverDate, setDragOverDate] = useState<string | null>(null);

  const eventsForDay = (date: Date) =>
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

  return (
    <div className="week-view">
      {/* Header row */}
      <div className="week-header">
        <div className="week-time-gutter" />
        {weekDays.map((day, i) => {
          const today = isToday(day);
          return (
            <div key={i} className={`week-day-header ${today ? 'today' : ''}`}>
              <span className="week-day-name">
                {day.toLocaleDateString('default', { weekday: 'short' })}
              </span>
              <span className={`week-day-number ${today ? 'today-dot' : ''}`}>
                {day.getDate()}
              </span>
            </div>
          );
        })}
      </div>

      {/* All-day row */}
      <div className="week-allday-row">
        <div className="week-time-gutter allday-label">All-day</div>
        {weekDays.map((day, i) => {
          const dateStr = formatDate(day);
          const allDayEvents = eventsForDay(day).filter(e => !e.startTime);
          const isDragOver = dragOverDate === dateStr;
          return (
            <div
              key={i}
              className={`week-allday-cell ${isDragOver ? 'drag-over' : ''}`}
              onDragOver={e => handleDragOver(e, dateStr)}
              onDrop={e => handleDrop(e, dateStr)}
              onClick={() => onAddEvent(dateStr)}
            >
              {allDayEvents.map(ev => (
                <EventChip
                  key={ev.id}
                  event={ev}
                  onEdit={onEditEvent}
                  onDragStart={handleDragStart}
                />
              ))}
            </div>
          );
        })}
      </div>

      {/* Scrollable time grid */}
      <div className="week-grid-scroll">
        <div className="week-grid">
          {HOURS.map(hour => (
            <div key={hour} className="week-hour-row">
              <div className="week-time-gutter hour-label">{hourLabel(hour)}</div>
              {weekDays.map((day, i) => {
                const dateStr = formatDate(day);
                const isDragOver = dragOverDate === dateStr;
                const hourEvents = eventsForDay(day).filter(e => {
                  if (!e.startTime) return false;
                  const h = parseInt(e.startTime.split(':')[0], 10);
                  return h === hour;
                });
                return (
                  <div
                    key={i}
                    className={`week-hour-cell ${isDragOver ? 'drag-over' : ''} ${isToday(day) ? 'today-col' : ''}`}
                    onDragOver={e => handleDragOver(e, dateStr)}
                    onDrop={e => handleDrop(e, dateStr)}
                    onClick={() => onAddEvent(dateStr)}
                  >
                    {hourEvents.map(ev => (
                      <EventChip
                        key={ev.id}
                        event={ev}
                        onEdit={onEditEvent}
                        onDragStart={handleDragStart}
                      />
                    ))}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
