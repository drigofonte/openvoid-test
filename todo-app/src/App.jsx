import { useState } from 'react'
import './App.css'

const FILTERS = ['All', 'Active', 'Completed']

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Build a todo app', completed: true },
    { id: 2, text: 'Add some features', completed: false },
  ])
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('All')

  const addTodo = (e) => {
    e.preventDefault()
    const trimmed = input.trim()
    if (!trimmed) return
    setTodos([...todos, { id: Date.now(), text: trimmed, completed: false }])
    setInput('')
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id))
  }

  const clearCompleted = () => {
    setTodos(todos.filter(t => !t.completed))
  }

  const filteredTodos = todos.filter(t => {
    if (filter === 'Active') return !t.completed
    if (filter === 'Completed') return t.completed
    return true
  })

  const activeCount = todos.filter(t => !t.completed).length

  return (
    <div className="app">
      <h1 className="title">todos</h1>

      <div className="card">
        <form className="input-row" onSubmit={addTodo}>
          <input
            className="todo-input"
            type="text"
            placeholder="What needs to be done?"
            value={input}
            onChange={e => setInput(e.target.value)}
            autoFocus
          />
          <button className="add-btn" type="submit">Add</button>
        </form>

        <ul className="todo-list">
          {filteredTodos.length === 0 && (
            <li className="empty">Nothing here yet.</li>
          )}
          {filteredTodos.map(todo => (
            <li key={todo.id} className={`todo-item${todo.completed ? ' completed' : ''}`}>
              <input
                type="checkbox"
                className="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
              />
              <span className="todo-text">{todo.text}</span>
              <button
                className="delete-btn"
                onClick={() => deleteTodo(todo.id)}
                aria-label="Delete"
              >
                ×
              </button>
            </li>
          ))}
        </ul>

        <div className="footer">
          <span className="count">{activeCount} item{activeCount !== 1 ? 's' : ''} left</span>
          <div className="filters">
            {FILTERS.map(f => (
              <button
                key={f}
                className={`filter-btn${filter === f ? ' active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <button
            className="clear-btn"
            onClick={clearCompleted}
            disabled={!todos.some(t => t.completed)}
          >
            Clear done
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
