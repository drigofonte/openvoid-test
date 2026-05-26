import { useState } from 'react';
import { MissionLog } from '../types';
import MissionLogComponent from '../components/MissionLog';

interface Props {
  logs: MissionLog[];
  addLog: (message: string, type: MissionLog['type']) => void;
}

export default function MissionLogPage({ logs, addLog }: Props) {
  const [input, setInput] = useState('');
  const [msgType, setMsgType] = useState<MissionLog['type']>('info');

  const typeColors = {
    info: 'border-cyan-500/50 text-cyan-400',
    warning: 'border-yellow-500/50 text-yellow-400',
    success: 'border-green-500/50 text-green-400',
    critical: 'border-red-500/50 text-red-400',
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    addLog(input.trim(), msgType);
    setInput('');
  };

  const counts = {
    info: logs.filter(l => l.type === 'info').length,
    warning: logs.filter(l => l.type === 'warning').length,
    success: logs.filter(l => l.type === 'success').length,
    critical: logs.filter(l => l.type === 'critical').length,
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Mission Log</h1>
        <p className="text-gray-400 text-sm mt-1">Real-time telemetry and mission events</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        {(['info', 'success', 'warning', 'critical'] as const).map(type => (
          <div
            key={type}
            className={`rounded-xl p-3 border bg-white/5 text-center ${typeColors[type]}`}
          >
            <div className="text-xl font-bold">{counts[type]}</div>
            <div className="text-xs uppercase tracking-wider opacity-70 mt-0.5">{type}</div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="rounded-xl border border-white/10 bg-white/5 p-4">
        <h3 className="text-sm font-semibold text-gray-300 mb-3">Transmit Message</h3>
        <form onSubmit={handleSubmit} className="flex gap-2">
          <select
            value={msgType}
            onChange={e => setMsgType(e.target.value as MissionLog['type'])}
            className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500/60 cursor-pointer"
          >
            <option value="info">INFO</option>
            <option value="success">OK</option>
            <option value="warning">WARN</option>
            <option value="critical">CRIT</option>
          </select>
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Enter mission log entry..."
            className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/60 transition-all"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium transition-colors cursor-pointer"
          >
            Transmit
          </button>
        </form>
      </div>

      {/* Full log */}
      <div className="rounded-xl border border-white/10 bg-white/5 p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-300">All Transmissions ({logs.length})</h3>
          <div className="flex items-center gap-1.5 text-xs text-green-400">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Auto-updating
          </div>
        </div>
        <MissionLogComponent logs={logs} />
      </div>
    </div>
  );
}
