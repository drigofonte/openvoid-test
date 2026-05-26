import { useState, useEffect, useCallback } from 'react';
import { MissionLog } from '../types';

const LOG_MESSAGES = [
  { message: 'Telemetry systems nominal. All sensors online.', type: 'info' as const },
  { message: 'Deep space signal detected at 14.2 parsecs.', type: 'info' as const },
  { message: 'Gravitational anomaly detected near sector 7-G.', type: 'warning' as const },
  { message: 'Oxygen recycling systems at 98% efficiency.', type: 'success' as const },
  { message: 'Solar wind intensity elevated — shields raised.', type: 'warning' as const },
  { message: 'Astronomical data sync complete: 1,204 new objects catalogued.', type: 'success' as const },
  { message: 'Navigation computer course correction: 0.002°.', type: 'info' as const },
  { message: 'Warp drive cooldown in progress. ETA 4 minutes.', type: 'warning' as const },
  { message: 'Life support systems: all green.', type: 'success' as const },
  { message: 'Unidentified object detected on long-range sensors!', type: 'critical' as const },
  { message: 'Fuel reserves at 87%. On schedule.', type: 'info' as const },
  { message: 'Communications array aligned with deep space network.', type: 'success' as const },
  { message: 'Micro-meteorite impact on hull sector B3 — minor damage.', type: 'warning' as const },
  { message: 'AI navigation system recalibrated.', type: 'success' as const },
  { message: 'Quantum entanglement link established.', type: 'info' as const },
];

let logIdCounter = 0;

export function useMissionLog() {
  const [logs, setLogs] = useState<MissionLog[]>(() => {
    return [
      { id: logIdCounter++, timestamp: new Date(), message: 'Mission Control connected. Welcome, Commander.', type: 'success' },
      { id: logIdCounter++, timestamp: new Date(), message: 'Cosmic Explorer systems initializing...', type: 'info' },
      { id: logIdCounter++, timestamp: new Date(), message: 'All systems nominal. Ready for exploration.', type: 'success' },
    ];
  });

  useEffect(() => {
    const addRandomLog = () => {
      const entry = LOG_MESSAGES[Math.floor(Math.random() * LOG_MESSAGES.length)];
      setLogs(prev => [
        { id: logIdCounter++, timestamp: new Date(), ...entry },
        ...prev.slice(0, 49),
      ]);
    };

    const interval = setInterval(addRandomLog, 3000 + Math.random() * 4000);
    return () => clearInterval(interval);
  }, []);

  const addLog = useCallback((message: string, type: MissionLog['type'] = 'info') => {
    setLogs(prev => [
      { id: logIdCounter++, timestamp: new Date(), message, type },
      ...prev.slice(0, 49),
    ]);
  }, []);

  return { logs, addLog };
}
