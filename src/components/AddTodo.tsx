import { useState, FormEvent } from 'react'

interface Props {
  onAdd: (text: string) => void
}

export function AddTodo({ onAdd }: Props) {
  const [value, setValue] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!value.trim()) return
    onAdd(value)
    setValue('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={value}
        onChange={e => setValue(e.target.value)}
        placeholder="What needs to be done?"
        className="flex-1 px-4 py-3 rounded-xl border border-gray-200 bg-white shadow-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent text-base"
        autoFocus
      />
      <button
        type="submit"
        disabled={!value.trim()}
        className="px-5 py-3 bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-200 text-white rounded-xl font-semibold shadow-sm transition-colors duration-150 text-base"
      >
        Add
      </button>
    </form>
  )
}
