import { useState, useEffect } from 'react'
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import TodoItem from './TodoItem'
import './App.css'

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored ? JSON.parse(stored) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}

export default function App() {
  const [todos, setTodos] = useLocalStorage('todos', [])
  const [input, setInput] = useState('')

  const sensors = useSensors(useSensor(PointerSensor))

  const addTodo = (e) => {
    e.preventDefault()
    const text = input.trim()
    if (!text) return
    setTodos((prev) => [
      ...prev,
      { id: crypto.randomUUID(), text, completed: false },
    ])
    setInput('')
  }

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  const editTodo = (id, newText) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: newText } : t))
    )
  }

  const handleDragEnd = (event) => {
    const { active, over } = event
    if (over && active.id !== over.id) {
      setTodos((prev) => {
        const oldIndex = prev.findIndex((t) => t.id === active.id)
        const newIndex = prev.findIndex((t) => t.id === over.id)
        return arrayMove(prev, oldIndex, newIndex)
      })
    }
  }

  const remaining = todos.filter((t) => !t.completed).length

  return (
    <div className="app">
      <div className="card">
        <h1 className="title">Todo List</h1>

        <form className="input-row" onSubmit={addTodo}>
          <input
            className="todo-input"
            type="text"
            placeholder="Add a new task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button className="add-btn" type="submit">
            Add
          </button>
        </form>

        {todos.length > 0 && (
          <p className="stats">
            {remaining} task{remaining !== 1 ? 's' : ''} remaining
          </p>
        )}

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={todos.map((t) => t.id)}
            strategy={verticalListSortingStrategy}
          >
            <ul className="todo-list">
              {todos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  onEdit={editTodo}
                />
              ))}
            </ul>
          </SortableContext>
        </DndContext>

        {todos.length === 0 && (
          <p className="empty">No tasks yet. Add one above!</p>
        )}

        {todos.some((t) => t.completed) && (
          <button
            className="clear-btn"
            onClick={() => setTodos((prev) => prev.filter((t) => !t.completed))}
          >
            Clear completed
          </button>
        )}
      </div>
    </div>
  )
}
