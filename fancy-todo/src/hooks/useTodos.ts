import { useState, useCallback, useMemo } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Todo, Filter, Priority } from '../types';

const STORAGE_KEY = 'fancy-todos';

function loadTodos(): Todo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveTodos(todos: Todo[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos);
  const [filter, setFilter] = useState<Filter>('all');
  const [search, setSearch] = useState('');

  const update = useCallback((next: Todo[]) => {
    setTodos(next);
    saveTodos(next);
  }, []);

  const addTodo = useCallback((text: string, priority: Priority, category: string, dueDate?: string) => {
    const todo: Todo = {
      id: uuidv4(),
      text: text.trim(),
      completed: false,
      priority,
      category,
      createdAt: Date.now(),
      dueDate,
    };
    update([todo, ...todos]);
  }, [todos, update]);

  const toggleTodo = useCallback((id: string) => {
    update(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }, [todos, update]);

  const deleteTodo = useCallback((id: string) => {
    update(todos.filter(t => t.id !== id));
  }, [todos, update]);

  const editTodo = useCallback((id: string, text: string) => {
    update(todos.map(t => t.id === id ? { ...t, text } : t));
  }, [todos, update]);

  const clearCompleted = useCallback(() => {
    update(todos.filter(t => !t.completed));
  }, [todos, update]);

  const reorderTodos = useCallback((from: number, to: number) => {
    const filtered = filteredTodos;
    const [moved] = filtered.splice(from, 1);
    filtered.splice(to, 0, moved);
    // rebuild full list preserving non-visible todos
    const ids = new Set(filtered.map(t => t.id));
    const rest = todos.filter(t => !ids.has(t.id));
    update([...filtered, ...rest]);
  }, [todos, update]);

  const filteredTodos = useMemo(() => {
    return todos
      .filter(t => {
        if (filter === 'active') return !t.completed;
        if (filter === 'completed') return t.completed;
        return true;
      })
      .filter(t => {
        if (!search.trim()) return true;
        return t.text.toLowerCase().includes(search.toLowerCase()) ||
          t.category.toLowerCase().includes(search.toLowerCase());
      });
  }, [todos, filter, search]);

  const stats = useMemo(() => ({
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length,
  }), [todos]);

  const categories = useMemo(() => {
    const cats = new Set(todos.map(t => t.category).filter(Boolean));
    return Array.from(cats);
  }, [todos]);

  return {
    todos: filteredTodos,
    filter, setFilter,
    search, setSearch,
    addTodo, toggleTodo, deleteTodo, editTodo,
    clearCompleted, reorderTodos,
    stats, categories,
  };
}
