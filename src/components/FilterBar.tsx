import type { FilterType } from '../types'

interface Props {
  filter: FilterType
  onFilter: (f: FilterType) => void
  activeCount: number
  completedCount: number
  onClearCompleted: () => void
}

export function FilterBar({ filter, onFilter, activeCount, completedCount, onClearCompleted }: Props) {
  const filters: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'all' },
    { label: 'Active', value: 'active' },
    { label: 'Completed', value: 'completed' },
  ]

  return (
    <div className="flex items-center justify-between text-sm text-gray-500">
      <span className="font-medium">
        {activeCount} {activeCount === 1 ? 'item' : 'items'} left
      </span>

      <div className="flex gap-1">
        {filters.map(f => (
          <button
            key={f.value}
            onClick={() => onFilter(f.value)}
            className={`px-3 py-1 rounded-lg font-medium transition-colors duration-150 ${
              filter === f.value
                ? 'bg-indigo-100 text-indigo-700'
                : 'hover:bg-gray-100 text-gray-500'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {completedCount > 0 ? (
        <button
          onClick={onClearCompleted}
          className="hover:text-red-500 transition-colors duration-150"
        >
          Clear completed
        </button>
      ) : (
        <span className="w-28" />
      )}
    </div>
  )
}
