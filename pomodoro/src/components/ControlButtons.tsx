import React from 'react';
import type { Mode } from './ModeSelector';

interface ControlButtonsProps {
  running: boolean;
  mode: Mode;
  onToggle: () => void;
  onReset: () => void;
  onSkip: () => void;
}

const IconPlay = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M8 5v14l11-7z" />
  </svg>
);

const IconPause = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
  </svg>
);

const IconReset = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" />
  </svg>
);

const IconSkip = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6 18l8.5-6L6 6v12zm2-8.14L11.03 12 8 14.14V9.86zM16 6h2v12h-2z" />
  </svg>
);

export const ControlButtons: React.FC<ControlButtonsProps> = ({
  running,
  mode,
  onToggle,
  onReset,
  onSkip,
}) => {
  return (
    // data-mode attribute lets the CSS select mode-specific button colours
    <div data-mode={mode} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <button
        className="btn-icon btn-secondary"
        onClick={onReset}
        aria-label="Reset timer"
        title="Reset"
      >
        <IconReset />
      </button>

      <button
        className="btn-icon btn-primary"
        onClick={onToggle}
        aria-label={running ? 'Pause timer' : 'Start timer'}
      >
        {running ? <IconPause /> : <IconPlay />}
      </button>

      <button
        className="btn-icon btn-secondary"
        onClick={onSkip}
        aria-label="Skip to next session"
        title="Skip"
      >
        <IconSkip />
      </button>
    </div>
  );
};
