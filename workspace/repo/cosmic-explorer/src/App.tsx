import { useState } from 'react';
import { ActiveView, Planet } from './types';
import Starfield from './components/Starfield';
import NavBar from './components/NavBar';
import Dashboard from './pages/Dashboard';
import Explorer from './pages/Explorer';
import StarMap from './pages/StarMap';
import MissionLogPage from './pages/MissionLogPage';
import { useMissionLog } from './hooks/useMissionLog';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [selectedPlanet, setSelectedPlanet] = useState<Planet | undefined>(undefined);
  const { logs, addLog } = useMissionLog();

  const handleSelectPlanet = (planet: Planet) => {
    setSelectedPlanet(planet);
    setActiveView('explorer');
    addLog(`Navigating to ${planet.name} data feed...`, 'info');
  };

  const handleNavigate = (view: ActiveView) => {
    setActiveView(view);
    const msgs: Record<ActiveView, string> = {
      dashboard: 'Returning to Mission Control dashboard.',
      explorer: 'Planet Explorer module activated.',
      starmap: 'Star Map navigation system online.',
      mission: 'Accessing mission log archive.',
    };
    addLog(msgs[view], 'info');
  };

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* Animated starfield background */}
      <Starfield />

      {/* Main layout */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <NavBar activeView={activeView} onNavigate={handleNavigate} />

        <main className="flex-1 overflow-y-auto">
          {activeView === 'dashboard' && (
            <Dashboard logs={logs} onSelectPlanet={handleSelectPlanet} />
          )}
          {activeView === 'explorer' && (
            <div className="flex flex-col h-[calc(100vh-65px)]">
              <Explorer initialPlanet={selectedPlanet} />
            </div>
          )}
          {activeView === 'starmap' && (
            <div className="flex flex-col h-[calc(100vh-65px)]">
              <StarMap />
            </div>
          )}
          {activeView === 'mission' && (
            <MissionLogPage logs={logs} addLog={addLog} />
          )}
        </main>
      </div>
    </div>
  );
}
