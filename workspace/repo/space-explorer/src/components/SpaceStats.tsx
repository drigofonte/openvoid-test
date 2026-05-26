import { useCounter } from '../hooks/useCounter';

interface StatCardProps {
  label: string;
  target: number;
  suffix: string;
  prefix?: string;
  icon: string;
  gradientFrom: string;
  gradientTo: string;
  description: string;
}

function StatCard({ label, target, suffix, prefix = '', icon, gradientFrom, gradientTo, description }: StatCardProps) {
  const value = useCounter(target, 2500);

  return (
    <div className="glassmorphism rounded-2xl p-5 card-hover">
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-3"
        style={{ background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})` }}
      >
        {icon}
      </div>
      <div className="text-2xl font-black text-white mb-1">
        {prefix}{value.toLocaleString()}{suffix}
      </div>
      <div className="text-sm font-semibold text-gray-300 mb-1">{label}</div>
      <div className="text-xs text-gray-500 leading-relaxed">{description}</div>
    </div>
  );
}

export default function SpaceStats() {
  const stats = [
    {
      label: 'Known Exoplanets',
      target: 5700,
      suffix: '+',
      icon: '🪐',
      gradientFrom: '#6366f1',
      gradientTo: '#8b5cf6',
      description: 'Confirmed planets orbiting other stars',
    },
    {
      label: 'Light Years Wide',
      target: 100000,
      suffix: '',
      icon: '🌌',
      gradientFrom: '#0ea5e9',
      gradientTo: '#06b6d4',
      description: 'Diameter of the Milky Way galaxy',
    },
    {
      label: 'Stars in Milky Way',
      target: 400,
      suffix: 'B',
      icon: '⭐',
      gradientFrom: '#f59e0b',
      gradientTo: '#f97316',
      description: 'Estimated stellar population of our galaxy',
    },
    {
      label: 'Speed of Light',
      target: 299792,
      suffix: ' km/s',
      icon: '⚡',
      gradientFrom: '#10b981',
      gradientTo: '#059669',
      description: 'Fastest speed achievable in the universe',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </div>
  );
}
