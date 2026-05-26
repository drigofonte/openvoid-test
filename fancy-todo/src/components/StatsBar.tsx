import { motion } from 'framer-motion';
import { CheckCircle2, Circle, LayoutList } from 'lucide-react';

interface Props {
  stats: { total: number; active: number; completed: number };
}

export function StatsBar({ stats }: Props) {
  const pct = stats.total === 0 ? 0 : Math.round((stats.completed / stats.total) * 100);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      {/* Progress bar */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-white/40">Overall progress</span>
        <span className="text-xs font-medium text-white/60">{pct}%</span>
      </div>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden mb-4">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-500"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>

      {/* Stat chips */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { icon: LayoutList, label: 'Total', value: stats.total, color: 'text-white/60' },
          { icon: Circle, label: 'Active', value: stats.active, color: 'text-amber-400' },
          { icon: CheckCircle2, label: 'Done', value: stats.completed, color: 'text-emerald-400' },
        ].map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="flex flex-col items-center gap-1 rounded-xl bg-white/5 py-2">
            <Icon size={16} className={color} />
            <span className="text-lg font-bold text-white leading-none">{value}</span>
            <span className="text-xs text-white/30">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
