import { useState } from 'react';
import type { Task } from '../types';

interface Props {
  tasks: Task[];
  onAdd: (text: string) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onIncrementPomodoro: (id: string) => void;
}

export function TaskList({ tasks, onAdd, onToggle, onDelete, onIncrementPomodoro }: Props) {
  const [input, setInput] = useState('');

  const handleAdd = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setInput('');
  };

  return (
    <div className="w-full max-w-md mx-auto mt-8">
      <h2 className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-4">Tasks</h2>

      {/* Add task */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          placeholder="Add a task..."
          className="flex-1 bg-white/10 text-white placeholder-white/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-white/30"
        />
        <button
          onClick={handleAdd}
          className="bg-white/20 hover:bg-white/30 text-white rounded-xl px-4 py-3 text-sm font-medium transition-colors"
        >
          Add
        </button>
      </div>

      {/* Task items */}
      <div className="space-y-2">
        {tasks.length === 0 && (
          <p className="text-white/40 text-sm text-center py-4">No tasks yet. Add one above.</p>
        )}
        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3 group"
          >
            <button
              onClick={() => onToggle(task.id)}
              className={`w-5 h-5 rounded-full border-2 flex-shrink-0 transition-colors ${
                task.completed
                  ? 'bg-white border-white'
                  : 'border-white/50 hover:border-white'
              }`}
            >
              {task.completed && (
                <svg viewBox="0 0 20 20" fill="currentColor" className="text-red-500 w-4 h-4 m-auto -mt-px">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 00-1.414 0L8 12.586 4.707 9.293a1 1 0 00-1.414 1.414l4 4a1 1 0 001.414 0l8-8a1 1 0 000-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </button>

            <span
              className={`flex-1 text-sm ${
                task.completed ? 'text-white/40 line-through' : 'text-white'
              }`}
            >
              {task.text}
            </span>

            {/* Pomodoro count */}
            <button
              onClick={() => onIncrementPomodoro(task.id)}
              title="Log a pomodoro for this task"
              className="text-white/50 hover:text-white text-xs flex items-center gap-1 transition-colors"
            >
              <span>🍅</span>
              <span>{task.pomodoros}</span>
            </button>

            <button
              onClick={() => onDelete(task.id)}
              className="text-white/30 hover:text-white/70 transition-colors opacity-0 group-hover:opacity-100 text-lg leading-none"
            >
              &times;
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
