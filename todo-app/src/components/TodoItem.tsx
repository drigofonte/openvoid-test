import { useState, useRef, useEffect, KeyboardEvent } from 'react'
import { Todo } from '../types'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, text: string) => void
}

const priorityConfig = {
  low: { label: 'Low', classes: 'bg-emerald-100 text-emerald-700' },
  medium: { label: 'Med', classes: 'bg-amber-100 text-amber-700' },
  high: { label: 'High', classes: 'bg-rose-100 text-rose-700' },
}

export function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (editing) inputRef.current?.focus()
  }, [editing])

  const commitEdit = () => {
    const trimmed = editText.trim()
    if (trimmed && trimmed !== todo.text) {
      onEdit(todo.id, trimmed)
    } else {
      setEditText(todo.text)
    }
    setEditing(false)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') commitEdit()
    if (e.key === 'Escape') {
      setEditText(todo.text)
      setEditing(false)
    }
  }

  const pCfg = priorityConfig[todo.priority]

  return (
    <li className="flex items-center gap-3 px-4 py-3 bg-white rounded-xl shadow-sm border border-slate-100 group transition hover:shadow-md">
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
        className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition ${
          todo.completed
            ? 'bg-indigo-500 border-indigo-500'
            : 'border-slate-300 hover:border-indigo-400'
        }`}
      >
        {todo.completed && (
          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* Text / Edit input */}
      <div className="flex-1 min-w-0">
        {editing ? (
          <input
            ref={inputRef}
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={commitEdit}
            onKeyDown={handleKeyDown}
            className="w-full px-2 py-0.5 rounded border border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-slate-800 text-sm"
          />
        ) : (
          <span
            onDoubleClick={() => !todo.completed && setEditing(true)}
            title={todo.completed ? '' : 'Double-click to edit'}
            className={`block text-sm truncate cursor-default select-none transition ${
              todo.completed ? 'line-through text-slate-400' : 'text-slate-700'
            }`}
          >
            {todo.text}
          </span>
        )}
      </div>

      {/* Priority badge */}
      <span className={`flex-shrink-0 text-xs font-medium px-2 py-0.5 rounded-full ${pCfg.classes}`}>
        {pCfg.label}
      </span>

      {/* Actions */}
      {!editing && (
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition">
          {!todo.completed && (
            <button
              onClick={() => setEditing(true)}
              aria-label="Edit"
              className="p-1 rounded text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 transition"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M9 13l6.586-6.586a2 2 0 112.828 2.828L11.828 15.828a2 2 0 01-1.414.586H9v-2a2 2 0 01.586-1.414z" />
              </svg>
            </button>
          )}
          <button
            onClick={() => onDelete(todo.id)}
            aria-label="Delete"
            className="p-1 rounded text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7h6m2 0a1 1 0 00-1-1h-4a1 1 0 00-1 1H5" />
            </svg>
          </button>
        </div>
      )}
    </li>
  )
}
