import { useState } from 'react';
import { Settings } from '../types';

interface SettingsModalProps {
  settings: Settings;
  onSave: (settings: Settings) => void;
  onClose: () => void;
}

function NumberInput({
  label,
  value,
  min,
  max,
  onChange,
  unit = 'min',
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (val: number) => void;
  unit?: string;
}) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-white/10">
      <span className="text-white/80 text-sm">{label}</span>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onChange(Math.max(min, value - 1))}
          className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors font-bold"
        >
          −
        </button>
        <span className="text-white font-semibold w-12 text-center">
          {value} <span className="text-white/50 font-normal text-xs">{unit}</span>
        </span>
        <button
          onClick={() => onChange(Math.min(max, value + 1))}
          className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors font-bold"
        >
          +
        </button>
      </div>
    </div>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (val: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-white/10">
      <span className="text-white/80 text-sm">{label}</span>
      <button
        onClick={() => onChange(!checked)}
        className={`w-12 h-6 rounded-full transition-colors relative ${
          checked ? 'bg-white/70' : 'bg-white/20'
        }`}
      >
        <span
          className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
            checked ? 'left-7' : 'left-1'
          }`}
        />
      </button>
    </div>
  );
}

export function SettingsModal({ settings, onSave, onClose }: SettingsModalProps) {
  const [draft, setDraft] = useState<Settings>({ ...settings });

  const update = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    setDraft(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
      <div className="bg-gray-900 rounded-2xl w-full max-w-sm shadow-2xl border border-white/10">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <h2 className="text-white font-bold text-lg">Settings</h2>
          <button
            onClick={onClose}
            className="text-white/50 hover:text-white transition-colors text-2xl leading-none"
          >
            ×
          </button>
        </div>

        <div className="px-6 py-4">
          <p className="text-white/40 text-xs uppercase tracking-wider mb-2">Durations</p>
          <NumberInput
            label="Focus"
            value={draft.workDuration}
            min={1}
            max={60}
            onChange={v => update('workDuration', v)}
          />
          <NumberInput
            label="Short Break"
            value={draft.shortBreakDuration}
            min={1}
            max={30}
            onChange={v => update('shortBreakDuration', v)}
          />
          <NumberInput
            label="Long Break"
            value={draft.longBreakDuration}
            min={1}
            max={60}
            onChange={v => update('longBreakDuration', v)}
          />
          <NumberInput
            label="Long Break Interval"
            value={draft.longBreakInterval}
            min={2}
            max={10}
            onChange={v => update('longBreakInterval', v)}
            unit="sessions"
          />

          <p className="text-white/40 text-xs uppercase tracking-wider mb-2 mt-4">Auto-start</p>
          <Toggle
            label="Auto-start breaks"
            checked={draft.autoStartBreaks}
            onChange={v => update('autoStartBreaks', v)}
          />
          <Toggle
            label="Auto-start pomodoros"
            checked={draft.autoStartPomodoros}
            onChange={v => update('autoStartPomodoros', v)}
          />
        </div>

        <div className="px-6 pb-4 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl text-white/60 hover:text-white border border-white/20 hover:border-white/40 transition-colors text-sm"
          >
            Cancel
          </button>
          <button
            onClick={() => { onSave(draft); onClose(); }}
            className="flex-1 py-3 rounded-xl bg-white text-gray-900 font-bold hover:bg-white/90 transition-colors text-sm"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
