import { useState } from 'react'
import { useTodos } from './hooks/useTodos'
import { AddTodo } from './components/AddTodo'
import { TodoItem } from './components/TodoItem'
import { FilterBar } from './components/FilterBar'
import type { FilterType } from './types'
import { doesNotExist } from './nonexistent-module'

function App() {
  const { todos, addTodo, toggleTodo, editTodo, deleteTodo, clearCompleted, toggleAll } = useTodos()
  const [filter, setFilter] = useState<FilterType>('all')

  const activeCount = todos.filter(t => !t.completed).length
  const completedCount = todos.filter(t => t.completed).length

  const visibleTodos = todos.filter(t => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-lg mx-auto px-4 py-4 flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-gray-900">Todos</h1>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 max-w-lg mx-auto w-full px-4 py-8 flex flex-col gap-5">
        {/* Add todo */}
        <AddTodo onAdd={addTodo} />

        {/* Toggle all + filter bar */}
        {todos.length > 0 && (
          <>
            <div className="flex items-center gap-2">
              <button
                onClick={toggleAll}
                title="Toggle all"
                className={`flex items-center gap-2 text-sm font-medium transition-colors duration-150 ${
                  activeCount === 0 ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
                {activeCount === 0 ? 'All done!' : `${activeCount} remaining`}
              </button>
            </div>

            {/* Todo list */}
            <ul className="flex flex-col gap-2">
              {visibleTodos.length > 0 ? (
                visibleTodos.map(todo => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={toggleTodo}
                    onEdit={editTodo}
                    onDelete={deleteTodo}
                  />
                ))
              ) : (
                <li className="text-center text-gray-400 py-8">
                  {filter === 'active' && 'No active todos — great job!'}
                  {filter === 'completed' && 'No completed todos yet.'}
                </li>
              )}
            </ul>

            {/* Filter bar */}
            <FilterBar
              filter={filter}
              onFilter={setFilter}
              activeCount={activeCount}
              completedCount={completedCount}
              onClearCompleted={clearCompleted}
            />
          </>
        )}

        {/* Empty state */}
        {todos.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <svg className="w-16 h-16 mx-auto mb-4 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <p className="text-lg font-medium text-gray-300">No todos yet</p>
            <p className="text-sm mt-1">Add something above to get started</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
