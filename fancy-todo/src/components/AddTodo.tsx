import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Tag, Flag, Calendar, ChevronDown } from 'lucide-react';
import type { Priority } from '../types';

interface Props {
  onAdd: (text: string, priority: Priority, category: string, dueDate?: string) => void;
  categories: string[];
}

const PRIORITIES: { value: Priority; label: string; color: string }[] = [
  { value: 'low', label: 'Low', color: '#22c55e' },
  { value: 'medium', label: 'Medium', color: '#f59e0b' },
  { value: 'high', label: 'High', color: '#ef4444' },
];

export function AddTodo({ onAdd, categories }: Props) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [expanded, setExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text, priority, category || 'General', dueDate || undefined);
    setText('');
    setDueDate('');
    setExpanded(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden"
    >
      <form onSubmit={handleSubmit}>
        {/* Main input row */}
        <div className="flex items-center gap-3 p-4">
          <button
            type="submit"
            className="flex-shrink-0 w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center hover:scale-110 transition-transform shadow-lg shadow-purple-500/30"
          >
            <Plus size={18} className="text-white" />
          </button>
          <input
            type="text"
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Add a new task..."
            className="flex-1 bg-transparent text-white placeholder-white/30 text-base focus:outline-none"
            onFocus={() => setExpanded(true)}
          />
          <button
            type="button"
            onClick={() => setExpanded(v => !v)}
            className="text-white/40 hover:text-white/80 transition-colors"
          >
            <ChevronDown
              size={18}
              className={`transition-transform ${expanded ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        {/* Expanded options */}
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-white/10 px-4 pb-4 pt-3 flex flex-wrap gap-3"
          >
            {/* Priority */}
            <div className="flex items-center gap-2">
              <Flag size={14} className="text-white/40" />
              <span className="text-xs text-white/40">Priority:</span>
              <div className="flex gap-1">
                {PRIORITIES.map(p => (
                  <button
                    key={p.value}
                    type="button"
                    onClick={() => setPriority(p.value)}
                    className={`px-2 py-1 rounded-md text-xs font-medium transition-all border ${
                      priority === p.value
                        ? 'border-transparent text-white'
                        : 'border-white/10 text-white/40 bg-transparent hover:text-white/70'
                    }`}
                    style={priority === p.value ? { backgroundColor: p.color } : {}}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Category */}
            <div className="flex items-center gap-2">
              <Tag size={14} className="text-white/40" />
              <input
                type="text"
                value={category}
                onChange={e => setCategory(e.target.value)}
                placeholder="Category"
                list="category-suggestions"
                className="bg-white/5 border border-white/10 rounded-md px-2 py-1 text-xs text-white placeholder-white/30 focus:outline-none focus:border-purple-500 w-28"
              />
              <datalist id="category-suggestions">
                {categories.map(c => <option key={c} value={c} />)}
              </datalist>
            </div>

            {/* Due Date */}
            <div className="flex items-center gap-2">
              <Calendar size={14} className="text-white/40" />
              <input
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-md px-2 py-1 text-xs text-white focus:outline-none focus:border-purple-500 [color-scheme:dark]"
              />
            </div>
          </motion.div>
        )}
      </form>
    </motion.div>
  );
}
