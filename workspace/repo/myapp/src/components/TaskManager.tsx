import { useState } from 'react';
import { Plus, Trash2, Check, Flag } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { Task } from '../types';

const PRIORITY_COLORS = {
  low: 'text-green-500',
  medium: 'text-yellow-500',
  high: 'text-red-500',
};

const PRIORITY_BG = {
  low: 'bg-green-100 text-green-700',
  medium: 'bg-yellow-100 text-yellow-700',
  high: 'bg-red-100 text-red-700',
};

function generateId() {
  return Math.random().toString(36).slice(2, 11);
}

export function TaskManager() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('tasks', []);
  const [input, setInput] = useState('');
  const [priority, setPriority] = useState<Task['priority']>('medium');
  const [filter, setFilter] = useState<'all' | 'active' | 'done'>('all');

  const addTask = () => {
    const text = input.trim();
    if (!text) return;
    setTasks(prev => [
      { id: generateId(), text, completed: false, priority, createdAt: Date.now() },
      ...prev,
    ]);
    setInput('');
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const clearCompleted = () => {
    setTasks(prev => prev.filter(t => !t.completed));
  };

  const filtered = tasks.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'done') return t.completed;
    return true;
  });

  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-800">Tasks</h2>
        <span className="text-xs text-gray-400">{completedCount}/{tasks.length} done</span>
      </div>

      {/* Add task */}
      <div className="flex gap-2">
        <input
          className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          placeholder="Add a task..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addTask()}
        />
        <select
          className="border border-gray-200 rounded-xl px-2 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-300"
          value={priority}
          onChange={e => setPriority(e.target.value as Task['priority'])}
        >
          <option value="low">Low</option>
          <option value="medium">Med</option>
          <option value="high">High</option>
        </select>
        <button
          onClick={addTask}
          className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-3 py-2 transition-colors"
        >
          <Plus size={16} />
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
        {(['all', 'active', 'done'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`flex-1 text-xs py-1.5 rounded-lg font-medium capitalize transition-colors ${
              filter === f ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Task list */}
      <ul className="flex flex-col gap-2 min-h-[120px] max-h-64 overflow-y-auto">
        {filtered.length === 0 && (
          <li className="text-center text-gray-300 text-sm py-8">No tasks here</li>
        )}
        {filtered.map(task => (
          <li
            key={task.id}
            className="flex items-center gap-2 p-2 rounded-xl hover:bg-gray-50 group transition-colors"
          >
            <button
              onClick={() => toggleTask(task.id)}
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                task.completed
                  ? 'bg-indigo-600 border-indigo-600 text-white'
                  : 'border-gray-300 hover:border-indigo-400'
              }`}
            >
              {task.completed && <Check size={10} strokeWidth={3} />}
            </button>
            <span className={`flex-1 text-sm ${task.completed ? 'line-through text-gray-400' : 'text-gray-700'}`}>
              {task.text}
            </span>
            <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${PRIORITY_BG[task.priority]}`}>
              <Flag size={10} className={`inline mr-0.5 ${PRIORITY_COLORS[task.priority]}`} />
              {task.priority}
            </span>
            <button
              onClick={() => deleteTask(task.id)}
              className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-400 transition-all"
            >
              <Trash2 size={14} />
            </button>
          </li>
        ))}
      </ul>

      {completedCount > 0 && (
        <button
          onClick={clearCompleted}
          className="text-xs text-gray-400 hover:text-red-400 text-right transition-colors"
        >
          Clear {completedCount} completed
        </button>
      )}
    </div>
  );
}
