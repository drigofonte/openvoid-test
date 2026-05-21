import React from 'react';

export type Mode = 'work' | 'short-break' | 'long-break';

interface ModeSelectorProps {
  mode: Mode;
  onChange: (mode: Mode) => void;
}

const MODES: { value: Mode; label: string }[] = [
  { value: 'work',        label: 'Focus'       },
  { value: 'short-break', label: 'Short Break' },
  { value: 'long-break',  label: 'Long Break'  },
];

export const ModeSelector: React.FC<ModeSelectorProps> = ({ mode, onChange }) => {
  return (
    <div
      role="tablist"
      aria-label="Timer mode"
      style={{
        display: 'flex',
        gap: 8,
        background: 'var(--zg-white)',
        border: '1px solid var(--zc-dove-light)',
        borderRadius: 12,
        padding: 4,
      }}
    >
      {MODES.map((m) => (
        <button
          key={m.value}
          role="tab"
          className="mode-tab"
          aria-selected={m.value === mode}
          onClick={() => onChange(m.value)}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
};
