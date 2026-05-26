interface Props {
  label: string;
  value: string;
  sub?: string;
  color?: string;
  icon?: string;
}

export default function StatCard({ label, value, sub, color = '#7c3aed', icon }: Props) {
  return (
    <div
      className="rounded-xl p-4 border border-white/10 bg-white/5 hover:bg-white/8 transition-colors"
      style={{ borderColor: `${color}33` }}
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs text-gray-400 uppercase tracking-wider">{label}</div>
          <div className="text-xl font-bold text-white mt-1" style={{ textShadow: `0 0 20px ${color}` }}>
            {value}
          </div>
          {sub && <div className="text-xs text-gray-500 mt-0.5">{sub}</div>}
        </div>
        {icon && <span className="text-2xl">{icon}</span>}
      </div>
      <div className="mt-3 h-px" style={{ background: `linear-gradient(to right, ${color}66, transparent)` }} />
    </div>
  );
}
