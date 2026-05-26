import { useTodos } from './hooks/useTodos'
import AddTodoForm from './components/AddTodoForm'
import TodoList from './components/TodoList'

export default function App() {
  const { todos, addTodo, toggleTodo, clearCompleted } = useTodos()

  const completedCount = todos.filter(t => t.completed).length
  const remainingCount = todos.length - completedCount

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 flex items-start justify-center pt-20 px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-indigo-700 tracking-tight">Todo List</h1>
          <p className="mt-1 text-sm text-gray-500">Stay on top of your tasks</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col gap-5">
          <AddTodoForm onAdd={addTodo} />

          <TodoList todos={todos} onToggle={toggleTodo} />

          {todos.length > 0 && (
            <div className="flex items-center justify-between border-t border-gray-100 pt-4 text-xs text-gray-500">
              <span>
                {remainingCount} item{remainingCount !== 1 ? 's' : ''} left
              </span>
              {completedCount > 0 && (
                <button
                  onClick={clearCompleted}
                  className="text-red-400 hover:text-red-600 font-medium transition"
                >
                  Clear completed ({completedCount})
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
