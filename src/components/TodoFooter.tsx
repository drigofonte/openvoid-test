import type { FilterType } from '../types'

interface TodoFooterProps {
  activeCount: number
  completedCount: number
  filter: FilterType
  onFilterChange: (filter: FilterType) => void
  onClearCompleted: () => void
}

const FILTERS: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
]

export function TodoFooter({
  activeCount,
  completedCount,
  filter,
  onFilterChange,
  onClearCompleted,
}: TodoFooterProps) {
  return (
    <div className="flex items-center justify-between px-4 py-3 text-sm text-gray-500 border-t border-gray-100">
      <span>
        {activeCount} {activeCount === 1 ? 'item' : 'items'} left
      </span>

      <div className="flex gap-1">
        {FILTERS.map(f => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={`px-3 py-1 rounded transition-colors ${
              filter === f.value
                ? 'border border-indigo-400 text-indigo-600'
                : 'hover:border hover:border-gray-300'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {completedCount > 0 ? (
        <button
          onClick={onClearCompleted}
          className="hover:text-gray-700 transition-colors"
        >
          Clear completed
        </button>
      ) : (
        <span className="invisible">Clear completed</span>
      )}
    </div>
  )
}
