import React from 'react';

interface TimerRingProps {
  progress: number; // 0 to 1
  mode: 'work' | 'short-break' | 'long-break';
  timeLeft: number; // seconds
}

// All modes use the ZDS blue family — tonal variation only
const MODE_STROKE = {
  work:          'var(--mode-focus-primary)',
  'short-break': 'var(--mode-short-primary)',
  'long-break':  'var(--mode-long-primary)',
};

const MODE_TRACK = {
  work:          'var(--mode-focus-track)',
  'short-break': 'var(--mode-short-track)',
  'long-break':  'var(--mode-long-track)',
};

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

const SIZE = 260;
const STROKE = 12;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export const TimerRing: React.FC<TimerRingProps> = ({ progress, mode, timeLeft }) => {
  const strokeColor = MODE_STROKE[mode];
  const trackColor  = MODE_TRACK[mode];
  const offset = CIRCUMFERENCE * (1 - progress);

  return (
    <div
      style={{
        position: 'relative',
        width: SIZE,
        height: SIZE,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg
        width={SIZE}
        height={SIZE}
        role="img"
        aria-label={`Timer: ${formatTime(timeLeft)} remaining`}
        style={{ position: 'absolute', top: 0, left: 0, transform: 'rotate(-90deg)' }}
      >
        {/* Background track */}
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke={trackColor}
          strokeWidth={STROKE}
        />
        {/* Progress arc */}
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke={strokeColor}
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.5s ease, stroke 0.3s ease' }}
        />
      </svg>

      {/* Centre time display */}
      <span
        aria-live="off"
        style={{
          position: 'relative',
          font: '300 56px/1 var(--z-sans)',
          color: strokeColor,
          letterSpacing: '-2px',
          transition: 'color 0.3s ease',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {formatTime(timeLeft)}
      </span>
    </div>
  );
};
