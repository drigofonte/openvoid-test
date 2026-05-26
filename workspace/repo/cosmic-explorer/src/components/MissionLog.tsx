import { MissionLog as MissionLogType } from '../types';

interface Props {
  logs: MissionLogType[];
}

const typeConfig = {
  info: { color: 'text-cyan-400', bg: 'bg-cyan-400/10', border: 'border-cyan-400/20', prefix: 'INFO' },
  warning: { color: 'text-yellow-400', bg: 'bg-yellow-400/10', border: 'border-yellow-400/20', prefix: 'WARN' },
  success: { color: 'text-green-400', bg: 'bg-green-400/10', border: 'border-green-400/20', prefix: 'OK  ' },
  critical: { color: 'text-red-400', bg: 'bg-red-400/10', border: 'border-red-400/20', prefix: 'CRIT' },
};

function formatTime(d: Date) {
  return d.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

export default function MissionLog({ logs }: Props) {
  return (
    <div className="space-y-1 max-h-80 overflow-y-auto pr-1">
      {logs.map((log, i) => {
        const cfg = typeConfig[log.type];
        return (
          <div
            key={log.id}
            className={`flex gap-2 text-xs p-2 rounded-lg border ${cfg.bg} ${cfg.border} slide-in-up`}
            style={{ animationDelay: `${i === 0 ? 0 : 0}ms` }}
          >
            <span className="text-gray-500 font-mono flex-shrink-0">{formatTime(log.timestamp)}</span>
            <span className={`font-mono font-bold flex-shrink-0 ${cfg.color}`}>[{cfg.prefix}]</span>
            <span className="text-gray-300">{log.message}</span>
          </div>
        );
      })}
    </div>
  );
}
