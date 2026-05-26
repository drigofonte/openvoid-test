import { CalendarEvent } from '../types';
import { formatDate, isToday, MONTH_NAMES, DAY_NAMES_LONG } from '../utils/dateUtils';
import { COLOR_CLASSES } from '../utils/eventColors';
import { formatTime } from '../utils/dateUtils';

const HOURS = Array.from({ length: 24 }, (_, i) => i);

interface Props {
  currentDate: Date;
  getEventsForDate: (date: string) => CalendarEvent[];
  onEventClick: (event: CalendarEvent) => void;
}

export function DayView({ currentDate, getEventsForDate, onEventClick }: Props) {
  const dateStr = formatDate(currentDate);
  const dayEvents = getEventsForDate(dateStr);
  const timedEvents = dayEvents.filter(e => !e.allDay);
  const allDayEvents = dayEvents.filter(e => e.allDay);
  const today = isToday(currentDate);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="border-b border-gray-200 px-6 py-4 bg-white">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold
            ${today ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'}
          `}>
            {currentDate.getDate()}
          </div>
          <div>
            <div className="text-lg font-semibold text-gray-900">
              {DAY_NAMES_LONG[currentDate.getDay()]}
            </div>
            <div className="text-sm text-gray-500">
              {MONTH_NAMES[currentDate.getMonth()]} {currentDate.getFullYear()}
            </div>
          </div>
        </div>

        {/* All-day events */}
        {allDayEvents.length > 0 && (
          <div className="mt-3 space-y-1">
            {allDayEvents.map(event => (
              <button
                key={event.id}
                onClick={() => onEventClick(event)}
                className={`w-full text-left px-3 py-1.5 rounded-lg text-sm font-medium
                  ${COLOR_CLASSES[event.color].bg} ${COLOR_CLASSES[event.color].text}
                `}
              >
                {event.title}
                {event.description && <span className="opacity-80 ml-2 font-normal">{event.description}</span>}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Time grid */}
      <div className="overflow-y-auto flex-1">
        <div className="grid grid-cols-[64px_1fr] relative">
          {/* Hours */}
          <div>
            {HOURS.map(h => (
              <div key={h} className="h-16 flex items-start justify-end pr-3 pt-1 border-r border-gray-100">
                <span className="text-xs text-gray-400">
                  {h === 0 ? '' : h < 12 ? `${h} AM` : h === 12 ? '12 PM' : `${h - 12} PM`}
                </span>
              </div>
            ))}
          </div>

          {/* Events column */}
          <div className="relative">
            {HOURS.map(h => (
              <div key={h} className="h-16 border-b border-gray-50" />
            ))}
            {/* Current time indicator */}
            {today && (() => {
              const now = new Date();
              const top = (now.getHours() * 60 + now.getMinutes()) / 60 * 64;
              return (
                <div style={{ top }} className="absolute left-0 right-0 flex items-center z-20 pointer-events-none">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500 -ml-1.5" />
                  <div className="flex-1 h-px bg-red-500" />
                </div>
              );
            })()}

            {timedEvents.map(event => {
              if (!event.startTime) return null;
              const [sh, sm] = event.startTime.split(':').map(Number);
              const [eh, em] = (event.endTime ?? event.startTime).split(':').map(Number);
              const top = (sh * 60 + sm) / 60 * 64;
              const height = Math.max(((eh * 60 + em) - (sh * 60 + sm)) / 60 * 64, 36);
              return (
                <button
                  key={event.id}
                  onClick={() => onEventClick(event)}
                  style={{ top, height, left: 4, right: 4 }}
                  className={`absolute rounded-lg px-3 py-1.5 text-left overflow-hidden hover:opacity-90 transition-opacity z-10
                    ${COLOR_CLASSES[event.color].bg} ${COLOR_CLASSES[event.color].text}
                  `}
                >
                  <div className="font-semibold text-sm truncate">{event.title}</div>
                  <div className="text-xs opacity-80">
                    {formatTime(event.startTime)}
                    {event.endTime && ` – ${formatTime(event.endTime)}`}
                  </div>
                  {event.description && height > 60 && (
                    <div className="text-xs opacity-70 mt-0.5 truncate">{event.description}</div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
