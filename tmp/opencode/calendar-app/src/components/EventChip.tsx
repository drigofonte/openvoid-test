import React from 'react';
import type { CalendarEvent } from '../types';

const COLOR_MAP: Record<string, string> = {
  blue: '#3b82f6',
  green: '#22c55e',
  red: '#ef4444',
  purple: '#a855f7',
  orange: '#f97316',
  pink: '#ec4899',
  teal: '#14b8a6',
};

interface Props {
  event: CalendarEvent;
  onEdit: (event: CalendarEvent) => void;
  onDragStart: (e: React.DragEvent, event: CalendarEvent) => void;
}

export default function EventChip({ event, onEdit, onDragStart }: Props) {
  const bg = COLOR_MAP[event.color] || '#3b82f6';

  return (
    <div
      className="event-chip"
      style={{ background: bg }}
      draggable
      onDragStart={e => onDragStart(e, event)}
      onClick={e => { e.stopPropagation(); onEdit(event); }}
      title={`${event.title}${event.startTime ? ` · ${event.startTime}` : ''}`}
    >
      {event.startTime && <span className="event-time">{event.startTime}</span>}
      <span className="event-title">{event.title}</span>
    </div>
  );
}
