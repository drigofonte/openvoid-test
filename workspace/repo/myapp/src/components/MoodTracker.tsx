import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { Mood, MoodEntry } from '../types';

const MOODS: { value: Mood; emoji: string; label: string; color: string }[] = [
  { value: 'great', emoji: '😄', label: 'Great', color: 'bg-green-100 border-green-400' },
  { value: 'good', emoji: '🙂', label: 'Good', color: 'bg-lime-100 border-lime-400' },
  { value: 'okay', emoji: '😐', label: 'Okay', color: 'bg-yellow-100 border-yellow-400' },
  { value: 'bad', emoji: '😕', label: 'Bad', color: 'bg-orange-100 border-orange-400' },
  { value: 'awful', emoji: '😞', label: 'Awful', color: 'bg-red-100 border-red-400' },
];

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function getLast7Days() {
  const days: string[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().slice(0, 10));
  }
  return days;
}

export function MoodTracker() {
  const [entries, setEntries] = useLocalStorage<MoodEntry[]>('mood-entries', []);
  const [selected, setSelected] = useState<Mood | null>(null);
  const [note, setNote] = useState('');

  const today = todayKey();
  const todayEntry = entries.find(e => e.date === today);

  const saveMood = () => {
    if (!selected) return;
    const entry: MoodEntry = { date: today, mood: selected, note };
    setEntries(prev => {
      const filtered = prev.filter(e => e.date !== today);
      return [entry, ...filtered];
    });
    setNote('');
  };

  const last7 = getLast7Days();

  const shortDay = (dateStr: string) => {
    const d = new Date(dateStr + 'T12:00:00');
    return d.toLocaleDateString('en-US', { weekday: 'short' });
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col gap-4">
      <h2 className="text-lg font-bold text-gray-800">Mood Tracker</h2>

      {todayEntry ? (
        <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
          <span className="text-3xl">{MOODS.find(m => m.value === todayEntry.mood)?.emoji}</span>
          <div>
            <p className="text-sm font-medium text-gray-700">
              Feeling {todayEntry.mood} today
            </p>
            {todayEntry.note && (
              <p className="text-xs text-gray-400 mt-0.5">{todayEntry.note}</p>
            )}
          </div>
          <button
            onClick={() => setEntries(prev => prev.filter(e => e.date !== today))}
            className="ml-auto text-xs text-gray-300 hover:text-gray-500 transition-colors"
          >
            Edit
          </button>
        </div>
      ) : (
        <>
          <p className="text-sm text-gray-500">How are you feeling today?</p>
          <div className="flex gap-2">
            {MOODS.map(m => (
              <button
                key={m.value}
                onClick={() => setSelected(m.value)}
                className={`flex-1 flex flex-col items-center py-2 rounded-xl border-2 text-sm transition-all ${
                  selected === m.value ? m.color + ' scale-105 shadow-sm' : 'border-gray-100 hover:border-gray-300'
                }`}
              >
                <span className="text-xl">{m.emoji}</span>
                <span className="text-xs text-gray-500 mt-0.5">{m.label}</span>
              </button>
            ))}
          </div>
          {selected && (
            <div className="flex gap-2">
              <input
                className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
                placeholder="Add a note... (optional)"
                value={note}
                onChange={e => setNote(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && saveMood()}
              />
              <button
                onClick={saveMood}
                className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-4 py-2 text-sm transition-colors"
              >
                Save
              </button>
            </div>
          )}
        </>
      )}

      {/* 7-day overview */}
      <div>
        <p className="text-xs text-gray-400 mb-2 font-medium uppercase tracking-wide">Last 7 days</p>
        <div className="flex gap-1.5">
          {last7.map(day => {
            const entry = entries.find(e => e.date === day);
            const moodDef = entry ? MOODS.find(m => m.value === entry.mood) : null;
            return (
              <div key={day} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-base">{moodDef ? moodDef.emoji : '·'}</span>
                <span className="text-xs text-gray-400">{shortDay(day)}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
