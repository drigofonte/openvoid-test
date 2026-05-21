import React from 'react';
import type { Mode } from './ModeSelector';

interface SessionDotsProps {
  completed: number;
  total?: number;
  mode: Mode;
}

const MODE_COLORS: Record<Mode, string> = {
  work:          'var(--mode-focus-primary)',
  'short-break': 'var(--mode-short-primary)',
  'long-break':  'var(--mode-long-primary)',
};

export const SessionDots: React.FC<SessionDotsProps> = ({ completed, total = 4, mode }) => {
  return (
    <div
      role="status"
      aria-label={`${completed} of ${total} pomodoros completed`}
      style={{ display: 'flex', gap: 8, alignItems: 'center' }}
    >
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          style={{
            width: 10,
            height: 10,
            borderRadius: '50%',
            background: i < completed ? MODE_COLORS[mode] : 'var(--zc-dove-light)',
            transition: 'background 0.3s ease',
          }}
        />
      ))}
    </div>
  );
};
