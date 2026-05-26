import { useState, type KeyboardEvent } from 'react'

interface AddTodoProps {
  onAdd: (text: string) => void
  onToggleAll: () => void
  hasItems: boolean
  allCompleted: boolean
}

export function AddTodo({ onAdd, onToggleAll, hasItems, allCompleted }: AddTodoProps) {
  const [value, setValue] = useState('')

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onAdd(value)
      setValue('')
    }
  }

  return (
    <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-200">
      {hasItems && (
        <button
          onClick={onToggleAll}
          className={`w-8 h-8 flex items-center justify-center rounded-full border-2 transition-colors ${
            allCompleted
              ? 'border-indigo-500 bg-indigo-500 text-white'
              : 'border-gray-300 text-gray-300 hover:border-gray-400'
          }`}
          title="Toggle all"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </button>
      )}
      <input
        type="text"
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="What needs to be done?"
        className="flex-1 text-lg outline-none placeholder-gray-400 bg-transparent"
        autoFocus
      />
    </div>
  )
}
