import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Edit2, Check, X, Calendar } from 'lucide-react';
import type { Todo } from '../types';

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
  index: number;
}

const PRIORITY_COLORS = {
  low: { dot: '#22c55e', glow: 'rgba(34,197,94,0.3)', label: 'Low' },
  medium: { dot: '#f59e0b', glow: 'rgba(245,158,11,0.3)', label: 'Med' },
  high: { dot: '#ef4444', glow: 'rgba(239,68,68,0.3)', label: 'High' },
};

function isOverdue(dueDate?: string) {
  if (!dueDate) return false;
  return new Date(dueDate) < new Date(new Date().toDateString());
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function TodoItem({ todo, onToggle, onDelete, onEdit, index }: Props) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const pc = PRIORITY_COLORS[todo.priority];
  const overdue = !todo.completed && isOverdue(todo.dueDate);

  const saveEdit = () => {
    if (editText.trim()) onEdit(todo.id, editText.trim());
    setEditing(false);
  };

  const cancelEdit = () => {
    setEditText(todo.text);
    setEditing(false);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 20, scale: 0.95 }}
      transition={{ duration: 0.2, delay: index * 0.03 }}
      className={`group relative rounded-xl border transition-all duration-200 ${
        todo.completed
          ? 'border-white/5 bg-white/2'
          : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/8'
      }`}
    >
      {/* Priority indicator strip */}
      <div
        className="absolute left-0 top-3 bottom-3 w-0.5 rounded-full"
        style={{ backgroundColor: pc.dot, boxShadow: `0 0 8px ${pc.glow}` }}
      />

      <div className="flex items-start gap-3 px-4 py-3 pl-5">
        {/* Checkbox */}
        <button
          onClick={() => onToggle(todo.id)}
          className={`flex-shrink-0 mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
            todo.completed
              ? 'bg-gradient-to-br from-violet-500 to-purple-600 border-transparent'
              : 'border-white/20 hover:border-purple-400'
          }`}
        >
          {todo.completed && <Check size={11} className="text-white" strokeWidth={3} />}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {editing ? (
            <div className="flex items-center gap-2">
              <input
                autoFocus
                value={editText}
                onChange={e => setEditText(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') saveEdit(); if (e.key === 'Escape') cancelEdit(); }}
                className="flex-1 bg-white/10 rounded-lg px-2 py-1 text-sm text-white focus:outline-none focus:ring-1 focus:ring-purple-500"
              />
              <button onClick={saveEdit} className="text-green-400 hover:text-green-300"><Check size={16} /></button>
              <button onClick={cancelEdit} className="text-red-400 hover:text-red-300"><X size={16} /></button>
            </div>
          ) : (
            <>
              <p className={`text-sm leading-snug ${
                todo.completed ? 'line-through text-white/30' : 'text-white/90'
              }`}>
                {todo.text}
              </p>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                {/* Category badge */}
                <span className="text-xs px-1.5 py-0.5 rounded bg-white/5 text-white/40 border border-white/5">
                  {todo.category}
                </span>
                {/* Priority badge */}
                <span
                  className="text-xs px-1.5 py-0.5 rounded font-medium"
                  style={{ color: pc.dot, backgroundColor: pc.glow }}
                >
                  {pc.label}
                </span>
                {/* Due date */}
                {todo.dueDate && (
                  <span className={`flex items-center gap-1 text-xs ${overdue ? 'text-red-400' : 'text-white/40'}`}>
                    <Calendar size={11} />
                    {formatDate(todo.dueDate)}
                    {overdue && <span className="font-medium">Overdue</span>}
                  </span>
                )}
              </div>
            </>
          )}
        </div>

        {/* Actions */}
        <AnimatePresence>
          {!editing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <button
                onClick={() => setEditing(true)}
                className="w-7 h-7 rounded-lg flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all"
              >
                <Edit2 size={13} />
              </button>
              <button
                onClick={() => onDelete(todo.id)}
                className="w-7 h-7 rounded-lg flex items-center justify-center text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-all"
              >
                <Trash2 size={13} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
