import { useTodos } from './hooks/useTodos'
import { AddTodo } from './components/AddTodo'
import { TodoItem } from './components/TodoItem'
import { TodoFooter } from './components/TodoFooter'

export default function App() {
  const {
    todos,
    allTodos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    toggleAll,
    activeCount,
    completedCount,
  } = useTodos()

  const allCompleted = allTodos.length > 0 && allTodos.every(t => t.completed)

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex flex-col items-center pt-16 px-4">
      <div className="w-full max-w-lg">
        <h1 className="text-5xl font-thin text-center text-indigo-300 mb-8 tracking-widest uppercase">
          todos
        </h1>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <AddTodo
            onAdd={addTodo}
            onToggleAll={toggleAll}
            hasItems={allTodos.length > 0}
            allCompleted={allCompleted}
          />

          {todos.length > 0 ? (
            <ul>
              {todos.map(todo => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  onEdit={editTodo}
                />
              ))}
            </ul>
          ) : (
            <div className="py-12 text-center text-gray-400">
              {filter === 'all'
                ? 'No todos yet. Add one above!'
                : filter === 'active'
                ? 'No active todos.'
                : 'No completed todos.'}
            </div>
          )}

          {allTodos.length > 0 && (
            <TodoFooter
              activeCount={activeCount}
              completedCount={completedCount}
              filter={filter}
              onFilterChange={setFilter}
              onClearCompleted={clearCompleted}
            />
          )}
        </div>

        <p className="text-center text-gray-400 text-sm mt-6">
          Double-click a todo to edit it
        </p>
      </div>
    </div>
  )
}
