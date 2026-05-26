import { useState } from 'react';
import CosmicCanvas from './components/CosmicCanvas';
import Sidebar from './components/Sidebar';
import { Theme } from './types';
import { themes } from './utils/themes';

export default function App() {
  const [theme, setTheme] = useState<Theme>('cosmic');
  const themeConfig = themes[theme];

  return (
    <div
      className="w-screen h-screen overflow-hidden"
      style={{ background: themeConfig.background }}
    >
      <CosmicCanvas themeConfig={themeConfig} />
      <Sidebar theme={theme} themeConfig={themeConfig} onThemeChange={setTheme} />
    </div>
  );
}
