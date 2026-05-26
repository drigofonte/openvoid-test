import { useState } from 'react';
import { Theme, ThemeConfig } from '../types';
import Clock from './Clock';
import ThemeSwitcher from './ThemeSwitcher';
import MoodMeter from './MoodMeter';

interface Props {
  theme: Theme;
  themeConfig: ThemeConfig;
  onThemeChange: (t: Theme) => void;
}

export default function Sidebar({ theme, themeConfig, onThemeChange }: Props) {
  const [open, setOpen] = useState(true);

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setOpen(o => !o)}
        className="fixed top-4 right-4 z-50 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
        style={{
          background: 'rgba(0,0,0,0.5)',
          border: `1px solid ${themeConfig.accentColor}`,
          color: themeConfig.textColor,
          boxShadow: `0 0 12px ${themeConfig.glowColor}`,
          backdropFilter: 'blur(8px)',
        }}
      >
        {open ? '✕' : '☰'}
      </button>

      {/* Sidebar panel */}
      <div
        className="fixed top-0 right-0 h-full z-40 flex flex-col gap-6 py-16 px-5 overflow-y-auto transition-transform duration-500"
        style={{
          width: '280px',
          background: 'rgba(0,0,0,0.55)',
          backdropFilter: 'blur(16px)',
          borderLeft: `1px solid rgba(255,255,255,0.08)`,
          transform: open ? 'translateX(0)' : 'translateX(100%)',
        }}
      >
        {/* Header */}
        <div>
          <div
            className="text-lg font-bold tracking-widest uppercase"
            style={{ color: themeConfig.accentColor, textShadow: `0 0 20px ${themeConfig.glowColor}` }}
          >
            Cosmic
          </div>
          <div
            className="text-xs opacity-50 tracking-wider"
            style={{ color: themeConfig.textColor }}
          >
            Universe Explorer
          </div>
        </div>

        <div className="w-full h-px" style={{ background: `linear-gradient(90deg, ${themeConfig.accentColor}44, transparent)` }} />

        <Clock themeConfig={themeConfig} />

        <div className="w-full h-px" style={{ background: `linear-gradient(90deg, ${themeConfig.accentColor}44, transparent)` }} />

        {/* Theme switcher */}
        <div className="flex flex-col gap-3">
          <div
            className="text-xs uppercase tracking-widest font-semibold opacity-60"
            style={{ color: themeConfig.textColor }}
          >
            Universe Theme
          </div>
          <ThemeSwitcher current={theme} onChange={onThemeChange} themeConfig={themeConfig} />
        </div>

        <div className="w-full h-px" style={{ background: `linear-gradient(90deg, ${themeConfig.accentColor}44, transparent)` }} />

        <MoodMeter themeConfig={themeConfig} />

        <div className="w-full h-px" style={{ background: `linear-gradient(90deg, ${themeConfig.accentColor}44, transparent)` }} />

        {/* Instructions */}
        <div className="flex flex-col gap-2">
          <div
            className="text-xs uppercase tracking-widest font-semibold opacity-60"
            style={{ color: themeConfig.textColor }}
          >
            Controls
          </div>
          {[
            ['Click', 'Burst of particles'],
            ['Click & Drag', 'Draw constellation'],
            ['Right Click', 'Clear constellations'],
          ].map(([key, desc]) => (
            <div key={key} className="flex items-start gap-2">
              <span
                className="text-xs px-2 py-0.5 rounded font-mono shrink-0"
                style={{ background: `${themeConfig.accentColor}22`, color: themeConfig.accentColor, border: `1px solid ${themeConfig.accentColor}44` }}
              >
                {key}
              </span>
              <span className="text-xs opacity-60" style={{ color: themeConfig.textColor }}>{desc}</span>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-auto text-xs opacity-30 text-center" style={{ color: themeConfig.textColor }}>
          Made with stardust
        </div>
      </div>
    </>
  );
}
