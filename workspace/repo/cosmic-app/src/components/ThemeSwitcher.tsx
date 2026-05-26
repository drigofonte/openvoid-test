import { Theme, ThemeConfig } from '../types';
import { themes } from '../utils/themes';

interface Props {
  current: Theme;
  onChange: (t: Theme) => void;
  themeConfig: ThemeConfig;
}

const themeKeys: Theme[] = ['cosmic', 'aurora', 'nebula', 'solar'];

export default function ThemeSwitcher({ current, onChange, themeConfig }: Props) {
  return (
    <div className="flex gap-2">
      {themeKeys.map((t) => {
        const tc = themes[t];
        const isActive = t === current;
        return (
          <button
            key={t}
            onClick={() => onChange(t)}
            title={tc.name}
            className="relative w-8 h-8 rounded-full transition-all duration-300 flex items-center justify-center"
            style={{
              background: tc.accentColor,
              boxShadow: isActive ? `0 0 16px 4px ${tc.glowColor}` : 'none',
              transform: isActive ? 'scale(1.2)' : 'scale(1)',
              border: isActive ? `2px solid ${themeConfig.textColor}` : '2px solid transparent',
            }}
          >
            {isActive && (
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: themeConfig.textColor }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
