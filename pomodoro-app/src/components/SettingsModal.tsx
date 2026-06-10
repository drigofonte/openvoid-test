import { useState } from 'react';
import type { Settings } from '../types';

interface Props {
  settings: Settings;
  onSave: (s: Settings) => void;
  onClose: () => void;
}

export function SettingsModal({ settings, onSave, onClose }: Props) {
  const [draft, setDraft] = useState<Settings>({ ...settings });

  const handleChange = (key: keyof Settings, value: number | boolean) => {
    setDraft((d) => ({ ...d, [key]: value }));
  };

  const handleSave = () => {
    onSave(draft);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800">Settings</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors text-2xl leading-none"
          >
            &times;
          </button>
        </div>

        <div className="px-6 py-5 space-y-6">
          {/* Time section */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
              Time (minutes)
            </h3>
            <div className="grid grid-cols-3 gap-4">
              {(['pomodoro', 'shortBreak', 'longBreak'] as const).map((key) => (
                <div key={key}>
                  <label className="block text-sm text-gray-600 mb-1 capitalize">
                    {key === 'shortBreak' ? 'Short Break' : key === 'longBreak' ? 'Long Break' : 'Pomodoro'}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={99}
                    value={draft[key]}
                    onChange={(e) => handleChange(key, Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-center text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-400"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Long break interval */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
              Long Break Interval
            </h3>
            <input
              type="number"
              min={1}
              max={10}
              value={draft.longBreakInterval}
              onChange={(e) =>
                handleChange('longBreakInterval', Math.max(1, parseInt(e.target.value) || 1))
              }
              className="w-24 border border-gray-300 rounded-lg px-3 py-2 text-center text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-400"
            />
            <span className="ml-2 text-sm text-gray-500">pomodoros</span>
          </div>

          {/* Auto-start */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
              Auto Start
            </h3>
            <div className="space-y-2">
              {(
                [
                  { key: 'autoStartBreaks', label: 'Auto start breaks' },
                  { key: 'autoStartPomodoros', label: 'Auto start pomodoros' },
                ] as { key: keyof Settings; label: string }[]
              ).map(({ key, label }) => (
                <label key={key} className="flex items-center gap-3 cursor-pointer">
                  <div
                    onClick={() => handleChange(key, !draft[key])}
                    className={`w-10 h-6 rounded-full transition-colors flex items-center px-1 ${
                      draft[key] ? 'bg-red-500' : 'bg-gray-300'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 bg-white rounded-full shadow transition-transform ${
                        draft[key] ? 'translate-x-4' : 'translate-x-0'
                      }`}
                    />
                  </div>
                  <span className="text-sm text-gray-700">{label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="px-6 pb-5 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors text-sm font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors text-sm font-medium"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
