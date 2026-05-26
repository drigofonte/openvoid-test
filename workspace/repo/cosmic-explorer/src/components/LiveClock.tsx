import { useState, useEffect } from 'react';

export default function LiveClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  const hours = pad(time.getHours());
  const minutes = pad(time.getMinutes());
  const seconds = pad(time.getSeconds());
  const dateStr = time.toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });

  // Mission elapsed time (time since page load)
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const timer = setInterval(() => setElapsed(Math.floor((Date.now() - start) / 1000)), 1000);
    return () => clearInterval(timer);
  }, []);

  const elapsedH = pad(Math.floor(elapsed / 3600));
  const elapsedM = pad(Math.floor((elapsed % 3600) / 60));
  const elapsedS = pad(elapsed % 60);

  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-1 font-mono">
        <span className="text-3xl font-bold text-white">{hours}</span>
        <span className="text-2xl text-purple-400 animate-pulse">:</span>
        <span className="text-3xl font-bold text-white">{minutes}</span>
        <span className="text-2xl text-purple-400 animate-pulse">:</span>
        <span className="text-3xl font-bold text-cyan-400">{seconds}</span>
      </div>
      <div className="text-xs text-gray-400 mt-1">{dateStr} UTC</div>
      <div className="mt-2 text-xs font-mono">
        <span className="text-gray-500">MET </span>
        <span className="text-green-400">{elapsedH}:{elapsedM}:{elapsedS}</span>
      </div>
    </div>
  );
}
