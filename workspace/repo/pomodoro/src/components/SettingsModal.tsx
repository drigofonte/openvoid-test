import { useState } from 'react';
import type { Settings } from '../types';

interface Props {
  settings: Settings;
  onSave: (s: Settings) => void;
  onClose: () => void;
}

export function SettingsModal({ settings, onSave, onClose }: Props) {
  const [draft, setDraft] = useState<Settings>({ ...settings });

  function set<K extends keyof Settings>(key: K, value: Settings[K]) {
    setDraft(prev => ({ ...prev, [key]: value }));
  }

  function handleSave() {
    onSave(draft);
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-2xl shadow-2xl w-full max-w-sm text-white">
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <h2 className="text-lg font-semibold">Settings</h2>
          <button onClick={onClose} className="text-white/40 hover:text-white transition-colors cursor-pointer">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-5 space-y-5">
          <div>
            <h3 className="text-xs uppercase tracking-widest text-white/40 mb-3">Time (minutes)</h3>
            <div className="space-y-3">
              <NumberField label="Focus" value={draft.workDuration} min={1} max={90} onChange={v => set('workDuration', v)} />
              <NumberField label="Short Break" value={draft.shortBreakDuration} min={1} max={30} onChange={v => set('shortBreakDuration', v)} />
              <NumberField label="Long Break" value={draft.longBreakDuration} min={1} max={60} onChange={v => set('longBreakDuration', v)} />
            </div>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-widest text-white/40 mb-3">Long Break Interval</h3>
            <NumberField label="Sessions" value={draft.longBreakInterval} min={2} max={10} onChange={v => set('longBreakInterval', v)} />
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-widest text-white/40 mb-3">Auto-start</h3>
            <div className="space-y-2">
              <Toggle label="Auto-start Breaks" value={draft.autoStartBreaks} onChange={v => set('autoStartBreaks', v)} />
              <Toggle label="Auto-start Pomodoros" value={draft.autoStartPomodoros} onChange={v => set('autoStartPomodoros', v)} />
            </div>
          </div>
        </div>

        <div className="p-5 border-t border-white/10">
          <button
            onClick={handleSave}
            className="w-full bg-rose-500 hover:bg-rose-400 text-white font-semibold py-2.5 rounded-xl transition-colors cursor-pointer"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

function NumberField({ label, value, min, max, onChange }: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <label className="text-sm text-white/70">{label}</label>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onChange(Math.max(min, value - 1))}
          className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-sm cursor-pointer"
        >-</button>
        <span className="w-8 text-center text-sm tabular-nums">{value}</span>
        <button
          onClick={() => onChange(Math.min(max, value + 1))}
          className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-sm cursor-pointer"
        >+</button>
      </div>
    </div>
  );
}

function Toggle({ label, value, onChange }: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-white/70">{label}</span>
      <button
        onClick={() => onChange(!value)}
        className={`relative w-10 h-5 rounded-full transition-colors duration-200 cursor-pointer
          ${value ? 'bg-rose-500' : 'bg-white/20'}`}
      >
        <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200
          ${value ? 'translate-x-5' : 'translate-x-0'}`} />
      </button>
    </div>
  );
}
