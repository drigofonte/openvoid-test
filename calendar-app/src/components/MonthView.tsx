import { CalendarEvent } from '../types';
import { getDaysInMonth, getFirstDayOfMonth, formatDate, isToday, DAY_NAMES } from '../utils/dateUtils';
import { COLOR_CLASSES } from '../utils/eventColors';

interface Props {
  year: number;
  month: number;
  selectedDate: string;
  onSelectDate: (date: string) => void;
  getEventsForDate: (date: string) => CalendarEvent[];
  onEventClick: (event: CalendarEvent) => void;
}

export function MonthView({ year, month, selectedDate, onSelectDate, getEventsForDate, onEventClick }: Props) {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  // Days from previous month to fill the grid
  const prevMonthDays = getDaysInMonth(year, month - 1);
  const totalCells = Math.ceil((firstDay + daysInMonth) / 7) * 7;

  const cells: { date: Date; isCurrentMonth: boolean }[] = [];

  for (let i = 0; i < firstDay; i++) {
    const d = new Date(year, month - 1, prevMonthDays - firstDay + 1 + i);
    cells.push({ date: d, isCurrentMonth: false });
  }
  for (let i = 1; i <= daysInMonth; i++) {
    cells.push({ date: new Date(year, month, i), isCurrentMonth: true });
  }
  const remaining = totalCells - cells.length;
  for (let i = 1; i <= remaining; i++) {
    cells.push({ date: new Date(year, month + 1, i), isCurrentMonth: false });
  }

  return (
    <div className="flex flex-col h-full">
      {/* Day headers */}
      <div className="grid grid-cols-7 border-b border-gray-200">
        {DAY_NAMES.map(d => (
          <div key={d} className="py-3 text-center text-xs font-semibold text-gray-400 uppercase tracking-wide">
            {d}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 flex-1 divide-x divide-y divide-gray-100">
        {cells.map(({ date, isCurrentMonth }, idx) => {
          const dateStr = formatDate(date);
          const dayEvents = getEventsForDate(dateStr);
          const today = isToday(date);
          const isSelected = dateStr === selectedDate;
          const isWeekend = date.getDay() === 0 || date.getDay() === 6;

          return (
            <div
              key={idx}
              className={`min-h-[100px] p-1.5 cursor-pointer transition-colors group
                ${isCurrentMonth ? 'bg-white' : 'bg-gray-50'}
                ${isSelected ? 'ring-inset ring-2 ring-blue-400' : 'hover:bg-blue-50/40'}
              `}
              onClick={() => onSelectDate(dateStr)}
            >
              {/* Day number */}
              <div className="flex justify-end mb-1">
                <span
                  className={`w-7 h-7 flex items-center justify-center text-sm rounded-full font-medium transition-colors
                    ${today ? 'bg-blue-500 text-white' : ''}
                    ${!today && isCurrentMonth ? (isWeekend ? 'text-gray-400' : 'text-gray-700') : ''}
                    ${!isCurrentMonth ? 'text-gray-300' : ''}
                    ${!today && isSelected ? 'bg-blue-100 text-blue-700' : ''}
                  `}
                >
                  {date.getDate()}
                </span>
              </div>

              {/* Events */}
              <div className="space-y-0.5">
                {dayEvents.slice(0, 3).map(event => (
                  <button
                    key={event.id}
                    onClick={e => { e.stopPropagation(); onEventClick(event); }}
                    className={`w-full text-left text-xs px-1.5 py-0.5 rounded truncate font-medium transition-opacity hover:opacity-80
                      ${COLOR_CLASSES[event.color].bg} ${COLOR_CLASSES[event.color].text}
                    `}
                  >
                    {event.allDay ? (
                      <span>{event.title}</span>
                    ) : (
                      <span>
                        {event.startTime && <span className="opacity-80 mr-1 font-normal">{event.startTime}</span>}
                        {event.title}
                      </span>
                    )}
                  </button>
                ))}
                {dayEvents.length > 3 && (
                  <div className="text-xs text-gray-400 px-1">+{dayEvents.length - 3} more</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
