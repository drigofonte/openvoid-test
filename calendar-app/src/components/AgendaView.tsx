import { CalendarEvent } from '../types';
import { formatDate, parseDate, isToday, MONTH_NAMES, DAY_NAMES_LONG } from '../utils/dateUtils';
import { COLOR_CLASSES } from '../utils/eventColors';
import { formatTime } from '../utils/dateUtils';

interface Props {
  currentDate: Date;
  events: CalendarEvent[];
  onEventClick: (event: CalendarEvent) => void;
  onSelectDate: (date: string) => void;
}

export function AgendaView({ currentDate, events, onEventClick, onSelectDate }: Props) {
  // Show 60 days from current date
  const days: Date[] = [];
  for (let i = 0; i < 60; i++) {
    const d = new Date(currentDate);
    d.setDate(currentDate.getDate() + i);
    days.push(d);
  }

  const upcomingDays = days.filter(day => {
    const dateStr = formatDate(day);
    const dayEvents = events.filter(e => e.date === dateStr);
    return dayEvents.length > 0;
  });

  if (upcomingDays.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400">
        <div className="text-center">
          <svg className="w-16 h-16 mx-auto mb-4 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p className="text-lg font-medium">No upcoming events</p>
          <p className="text-sm mt-1">Create an event to get started</p>
        </div>
      </div>
    );
  }

  let lastMonth = -1;

  return (
    <div className="overflow-y-auto h-full">
      <div className="max-w-2xl mx-auto px-6 py-6 space-y-1">
        {upcomingDays.map(day => {
          const dateStr = formatDate(day);
          const dayEvents = events
            .filter(e => e.date === dateStr)
            .sort((a, b) => {
              if (a.allDay && !b.allDay) return -1;
              if (!a.allDay && b.allDay) return 1;
              return (a.startTime ?? '').localeCompare(b.startTime ?? '');
            });
          const showMonth = day.getMonth() !== lastMonth;
          lastMonth = day.getMonth();
          const today = isToday(day);

          return (
            <div key={dateStr}>
              {showMonth && (
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest pt-6 pb-2 first:pt-0">
                  {MONTH_NAMES[day.getMonth()]} {day.getFullYear()}
                </div>
              )}
              <div
                className="flex gap-4 py-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50 rounded-lg px-3 -mx-3 transition-colors"
                onClick={() => onSelectDate(dateStr)}
              >
                {/* Date */}
                <div className="w-16 flex-shrink-0 text-right">
                  <div className="text-xs text-gray-400 font-medium">
                    {DAY_NAMES_LONG[day.getDay()].slice(0, 3).toUpperCase()}
                  </div>
                  <div className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold mt-0.5
                    ${today ? 'bg-blue-500 text-white' : 'text-gray-700'}
                  `}>
                    {day.getDate()}
                  </div>
                </div>

                {/* Events */}
                <div className="flex-1 space-y-2">
                  {dayEvents.map(event => (
                    <button
                      key={event.id}
                      onClick={e => { e.stopPropagation(); onEventClick(event); }}
                      className="w-full text-left group"
                    >
                      <div className="flex items-start gap-2.5">
                        <div className={`w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0 ${COLOR_CLASSES[event.color].dot}`} />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors truncate">
                              {event.title}
                            </span>
                            {event.allDay && (
                              <span className="text-xs bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">All day</span>
                            )}
                          </div>
                          {!event.allDay && event.startTime && (
                            <div className="text-xs text-gray-400 mt-0.5">
                              {formatTime(event.startTime)}
                              {event.endTime && ` – ${formatTime(event.endTime)}`}
                            </div>
                          )}
                          {event.description && (
                            <div className="text-xs text-gray-400 mt-0.5 truncate">{event.description}</div>
                          )}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
