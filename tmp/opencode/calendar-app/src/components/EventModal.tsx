import React, { useState, useEffect } from 'react';
import type { CalendarEvent, EventColor } from '../types';

const COLORS: { value: EventColor; label: string; bg: string }[] = [
  { value: 'blue', label: 'Blue', bg: '#3b82f6' },
  { value: 'green', label: 'Green', bg: '#22c55e' },
  { value: 'red', label: 'Red', bg: '#ef4444' },
  { value: 'purple', label: 'Purple', bg: '#a855f7' },
  { value: 'orange', label: 'Orange', bg: '#f97316' },
  { value: 'pink', label: 'Pink', bg: '#ec4899' },
  { value: 'teal', label: 'Teal', bg: '#14b8a6' },
];

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (event: Omit<CalendarEvent, 'id'>) => void;
  onUpdate: (event: CalendarEvent) => void;
  onDelete: (id: string) => void;
  editEvent: CalendarEvent | null;
  defaultDate: string;
}

export default function EventModal({
  isOpen,
  onClose,
  onSave,
  onUpdate,
  onDelete,
  editEvent,
  defaultDate,
}: Props) {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(defaultDate);
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('10:00');
  const [color, setColor] = useState<EventColor>('blue');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (editEvent) {
      setTitle(editEvent.title);
      setDate(editEvent.date);
      setStartTime(editEvent.startTime || '09:00');
      setEndTime(editEvent.endTime || '10:00');
      setColor(editEvent.color);
      setDescription(editEvent.description || '');
    } else {
      setTitle('');
      setDate(defaultDate);
      setStartTime('09:00');
      setEndTime('10:00');
      setColor('blue');
      setDescription('');
    }
  }, [editEvent, defaultDate, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const payload = { title: title.trim(), date, color, startTime, endTime, description };
    if (editEvent) {
      onUpdate({ ...payload, id: editEvent.id });
    } else {
      onSave(payload);
    }
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{editEvent ? 'Edit Event' : 'Add Event'}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label>Title *</label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Event title"
              autoFocus
              required
            />
          </div>

          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Start</label>
              <input
                type="time"
                value={startTime}
                onChange={e => setStartTime(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>End</label>
              <input
                type="time"
                value={endTime}
                onChange={e => setEndTime(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Color</label>
            <div className="color-picker">
              {COLORS.map(c => (
                <button
                  key={c.value}
                  type="button"
                  className={`color-swatch ${color === c.value ? 'selected' : ''}`}
                  style={{ background: c.bg }}
                  onClick={() => setColor(c.value)}
                  title={c.label}
                />
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Optional description"
              rows={2}
            />
          </div>

          <div className="modal-actions">
            {editEvent && (
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => { onDelete(editEvent.id); onClose(); }}
              >
                Delete
              </button>
            )}
            <div className="modal-actions-right">
              <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-primary">
                {editEvent ? 'Update' : 'Add Event'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
