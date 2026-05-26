import { CalendarEvent } from '../types';
import { getWeekDates, formatDate, isToday, DAY_NAMES_LONG } from '../utils/dateUtils';
import { COLOR_CLASSES } from '../utils/eventColors';
import { formatTime } from '../utils/dateUtils';

const HOURS = Array.from({ length: 24 }, (_, i) => i);

interface Props {
  currentDate: Date;
  selectedDate: string;
  onSelectDate: (date: string) => void;
  getEventsForDate: (date: string) => CalendarEvent[];
  onEventClick: (event: CalendarEvent) => void;
}

export function WeekView({ currentDate, selectedDate, onSelectDate, getEventsForDate, onEventClick }: Props) {
  const weekDates = getWeekDates(currentDate);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header row */}
      <div className="grid grid-cols-8 border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="py-3" />
        {weekDates.map(date => {
          const today = isToday(date);
          const isSelected = formatDate(date) === selectedDate;
          return (
            <div
              key={date.toISOString()}
              className="py-3 text-center cursor-pointer hover:bg-gray-50"
              onClick={() => onSelectDate(formatDate(date))}
            >
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                {DAY_NAMES_LONG[date.getDay()].slice(0, 3)}
              </div>
              <div className="flex justify-center mt-1">
                <span className={`w-8 h-8 flex items-center justify-center text-sm font-semibold rounded-full
                  ${today ? 'bg-blue-500 text-white' : ''}
                  ${!today && isSelected ? 'bg-blue-100 text-blue-700' : ''}
                  ${!today && !isSelected ? 'text-gray-700' : ''}
                `}>
                  {date.getDate()}
                </span>
              </div>
              {/* All-day events */}
              <div className="mt-1 px-1 space-y-0.5">
                {getEventsForDate(formatDate(date))
                  .filter(e => e.allDay)
                  .map(event => (
                    <button
                      key={event.id}
                      onClick={e => { e.stopPropagation(); onEventClick(event); }}
                      className={`w-full text-left text-xs px-1 py-0.5 rounded truncate font-medium ${COLOR_CLASSES[event.color].bg} ${COLOR_CLASSES[event.color].text}`}
                    >
                      {event.title}
                    </button>
                  ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Time grid */}
      <div className="overflow-y-auto flex-1">
        <div className="grid grid-cols-8">
          {/* Hour labels */}
          <div className="border-r border-gray-100">
            {HOURS.map(h => (
              <div key={h} className="h-14 flex items-start justify-end pr-2 pt-1">
                <span className="text-xs text-gray-400">
                  {h === 0 ? '' : h < 12 ? `${h} AM` : h === 12 ? '12 PM' : `${h - 12} PM`}
                </span>
              </div>
            ))}
          </div>

          {/* Day columns */}
          {weekDates.map(date => {
            const dateStr = formatDate(date);
            const dayEvents = getEventsForDate(dateStr).filter(e => !e.allDay);
            return (
              <div
                key={dateStr}
                className="relative border-r border-gray-100 cursor-pointer"
                onClick={() => onSelectDate(dateStr)}
              >
                {HOURS.map(h => (
                  <div key={h} className="h-14 border-b border-gray-50 hover:bg-blue-50/30 transition-colors" />
                ))}
                {/* Events */}
                {dayEvents.map(event => {
                  if (!event.startTime) return null;
                  const [sh, sm] = event.startTime.split(':').map(Number);
                  const [eh, em] = (event.endTime ?? event.startTime).split(':').map(Number);
                  const top = (sh * 60 + sm) / 60 * 56;
                  const height = Math.max(((eh * 60 + em) - (sh * 60 + sm)) / 60 * 56, 28);
                  return (
                    <button
                      key={event.id}
                      onClick={e => { e.stopPropagation(); onEventClick(event); }}
                      style={{ top, height, left: 2, right: 2 }}
                      className={`absolute rounded text-xs font-medium px-1.5 py-0.5 text-left overflow-hidden transition-opacity hover:opacity-90 z-10
                        ${COLOR_CLASSES[event.color].bg} ${COLOR_CLASSES[event.color].text}
                      `}
                    >
                      <div className="font-semibold truncate">{event.title}</div>
                      <div className="opacity-80">{formatTime(event.startTime)}</div>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
