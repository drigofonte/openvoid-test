import React from 'react';

export interface TimerSettings {
  workMinutes: number;
  shortBreakMinutes: number;
  longBreakMinutes: number;
  sessionsBeforeLongBreak: number;
}

interface SettingsPanelProps {
  settings: TimerSettings;
  onSave: (settings: TimerSettings) => void;
  onClose: () => void;
}

const Field: React.FC<{
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}> = ({ label, value, min, max, onChange }) => (
  <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
    <span style={{ font: 'var(--zf-body-14--600)', color: 'var(--zg-1)' }}>{label}</span>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          border: '1px solid var(--zc-dove-light)',
          background: 'var(--zg-white-zurich)',
          cursor: 'pointer',
          font: 'var(--zf-body-18)',
          color: 'var(--zg-1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        −
      </button>
      <span
        style={{
          width: 36,
          textAlign: 'center',
          font: 'var(--zf-body-16--600)',
          color: 'var(--zg-1)',
        }}
      >
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          border: '1px solid var(--zc-dove-light)',
          background: 'var(--zg-white-zurich)',
          cursor: 'pointer',
          font: 'var(--zf-body-18)',
          color: 'var(--zg-1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        +
      </button>
    </div>
  </label>
);

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ settings, onSave, onClose }) => {
  const [local, setLocal] = React.useState(settings);

  const handleSave = () => {
    onSave(local);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Timer settings"
      style={{
        position: 'fixed',
        inset: 0,
        background: 'var(--zo-black)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100,
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        style={{
          background: 'var(--zg-white)',
          borderRadius: 16,
          padding: 32,
          width: 360,
          boxShadow: '0 8px 40px rgba(0,0,0,0.18)',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ font: 'var(--zf-h-24)', color: 'var(--zc-blue-dark)' }}>Settings</h2>
          <button
            onClick={onClose}
            aria-label="Close settings"
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              font: 'var(--zf-body-18)',
              color: 'var(--zg-2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ✕
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Field
            label="Focus duration (min)"
            value={local.workMinutes}
            min={1}
            max={60}
            onChange={(v) => setLocal((s) => ({ ...s, workMinutes: v }))}
          />
          <Field
            label="Short break (min)"
            value={local.shortBreakMinutes}
            min={1}
            max={30}
            onChange={(v) => setLocal((s) => ({ ...s, shortBreakMinutes: v }))}
          />
          <Field
            label="Long break (min)"
            value={local.longBreakMinutes}
            min={1}
            max={60}
            onChange={(v) => setLocal((s) => ({ ...s, longBreakMinutes: v }))}
          />
          <Field
            label="Sessions before long break"
            value={local.sessionsBeforeLongBreak}
            min={2}
            max={8}
            onChange={(v) => setLocal((s) => ({ ...s, sessionsBeforeLongBreak: v }))}
          />
        </div>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
          <button
            type="button"
            onClick={onClose}
            style={{
              padding: '10px 20px',
              borderRadius: 8,
              border: '1px solid var(--zc-dove-light)',
              background: 'var(--zg-white)',
              color: 'var(--zg-2)',
              font: 'var(--zf-body-14--600)',
              cursor: 'pointer',
            }}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            style={{
              padding: '10px 20px',
              borderRadius: 8,
              border: 'none',
              background: 'var(--zc-blue-zurich)',
              color: 'var(--zg-white)',
              font: 'var(--zf-body-14--600)',
              cursor: 'pointer',
            }}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};
