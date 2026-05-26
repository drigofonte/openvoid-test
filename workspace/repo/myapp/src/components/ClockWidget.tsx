import { useClock } from '../hooks/useClock';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function ClockWidget() {
  const now = useClock();

  const hours = now.getHours().toString().padStart(2, '0');
  const minutes = now.getMinutes().toString().padStart(2, '0');
  const seconds = now.getSeconds().toString().padStart(2, '0');
  const day = DAYS[now.getDay()];
  const date = now.getDate();
  const month = MONTHS[now.getMonth()];
  const year = now.getFullYear();

  const greeting = () => {
    const h = now.getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    if (h < 21) return 'Good evening';
    return 'Good night';
  };

  return (
    <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-6 text-white shadow-lg">
      <p className="text-indigo-200 text-sm font-medium mb-1">{greeting()} ✨</p>
      <div className="text-5xl font-bold tracking-tight tabular-nums mb-2">
        {hours}<span className="animate-pulse">:</span>{minutes}
        <span className="text-2xl text-indigo-300 font-normal ml-1">:{seconds}</span>
      </div>
      <p className="text-indigo-200 text-sm">
        {day}, {month} {date}, {year}
      </p>
    </div>
  );
}
