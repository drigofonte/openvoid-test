import { useState, useCallback } from 'react'
import { Todo, Priority } from '../types'

function generateId(): string {
  return Math.random().toString(36).substring(2, 9)
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([
    {
      id: generateId(),
      text: 'Buy groceries',
      completed: false,
      priority: 'medium',
      createdAt: new Date(),
    },
    {
      id: generateId(),
      text: 'Read a book',
      completed: true,
      priority: 'low',
      createdAt: new Date(),
    },
    {
      id: generateId(),
      text: 'Finish project proposal',
      completed: false,
      priority: 'high',
      createdAt: new Date(),
    },
  ])

  const addTodo = useCallback((text: string, priority: Priority) => {
    setTodos((prev) => [
      {
        id: generateId(),
        text,
        completed: false,
        priority,
        createdAt: new Date(),
      },
      ...prev,
    ])
  }, [])

  const toggleTodo = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }, [])

  const deleteTodo = useCallback((id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }, [])

  const editTodo = useCallback((id: string, text: string) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text } : todo))
    )
  }, [])

  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((todo) => !todo.completed))
  }, [])

  return { todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted }
}
