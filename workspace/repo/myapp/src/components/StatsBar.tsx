import { useLocalStorage } from '../hooks/useLocalStorage';
import type { Task } from '../types';
import { CheckCircle, Circle, Zap } from 'lucide-react';

export function StatsBar() {
  const [tasks] = useLocalStorage<Task[]>('tasks', []);

  const total = tasks.length;
  const done = tasks.filter(t => t.completed).length;
  const active = total - done;
  const highPriority = tasks.filter(t => !t.completed && t.priority === 'high').length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="bg-white rounded-2xl shadow-sm p-4 flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
          <Circle size={20} className="text-indigo-600" />
        </div>
        <div>
          <p className="text-2xl font-bold text-gray-800">{active}</p>
          <p className="text-xs text-gray-400">Active tasks</p>
        </div>
      </div>
      <div className="bg-white rounded-2xl shadow-sm p-4 flex items-center gap-3">
        <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
          <CheckCircle size={20} className="text-green-600" />
        </div>
        <div>
          <p className="text-2xl font-bold text-gray-800">{pct}%</p>
          <p className="text-xs text-gray-400">Completed</p>
        </div>
      </div>
      <div className="bg-white rounded-2xl shadow-sm p-4 flex items-center gap-3">
        <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
          <Zap size={20} className="text-red-500" />
        </div>
        <div>
          <p className="text-2xl font-bold text-gray-800">{highPriority}</p>
          <p className="text-xs text-gray-400">High priority</p>
        </div>
      </div>
    </div>
  );
}
