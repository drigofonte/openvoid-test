import { useClock } from '../hooks/useClock';
import { ThemeConfig } from '../types';

interface Props {
  themeConfig: ThemeConfig;
}

export default function Clock({ themeConfig }: Props) {
  const { formatted, dateFormatted, hourAngle, minuteAngle, secondAngle } = useClock();

  const size = 120;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 8;

  function hand(angle: number, length: number, width: number, color: string) {
    const rad = (angle - 90) * (Math.PI / 180);
    const x2 = cx + length * Math.cos(rad);
    const y2 = cy + length * Math.sin(rad);
    return (
      <line
        x1={cx} y1={cy} x2={x2} y2={y2}
        stroke={color} strokeWidth={width} strokeLinecap="round"
      />
    );
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <svg width={size} height={size} style={{ filter: `drop-shadow(0 0 12px ${themeConfig.glowColor})` }}>
        {/* Outer ring */}
        <circle cx={cx} cy={cy} r={r} fill="rgba(0,0,0,0.4)" stroke={themeConfig.accentColor} strokeWidth="1.5" strokeOpacity="0.5" />
        {/* Hour ticks */}
        {Array.from({ length: 12 }, (_, i) => {
          const angle = (i / 12) * Math.PI * 2 - Math.PI / 2;
          const inner = i % 3 === 0 ? r - 10 : r - 6;
          return (
            <line
              key={i}
              x1={cx + inner * Math.cos(angle)}
              y1={cy + inner * Math.sin(angle)}
              x2={cx + (r - 2) * Math.cos(angle)}
              y2={cy + (r - 2) * Math.sin(angle)}
              stroke={themeConfig.accentColor}
              strokeWidth={i % 3 === 0 ? 2 : 1}
              strokeOpacity={i % 3 === 0 ? 0.9 : 0.5}
            />
          );
        })}
        {hand(hourAngle, r * 0.5, 3, themeConfig.textColor)}
        {hand(minuteAngle, r * 0.7, 2, themeConfig.textColor)}
        {hand(secondAngle, r * 0.8, 1, themeConfig.accentColor)}
        {/* Center dot */}
        <circle cx={cx} cy={cy} r={4} fill={themeConfig.accentColor} />
      </svg>
      <div
        className="text-3xl font-mono font-bold tracking-widest"
        style={{ color: themeConfig.textColor, textShadow: `0 0 20px ${themeConfig.glowColor}` }}
      >
        {formatted}
      </div>
      <div
        className="text-sm font-light tracking-wider opacity-70"
        style={{ color: themeConfig.textColor }}
      >
        {dateFormatted}
      </div>
    </div>
  );
}
