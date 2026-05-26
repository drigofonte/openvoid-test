import { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Todo, Category } from '../types';
import { loadTodos, saveTodos, loadCategories, saveCategories, DEFAULT_CATEGORIES } from '../utils/storage';

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(() => loadTodos());
  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = loadCategories();
    return saved.length > 0 ? saved : DEFAULT_CATEGORIES;
  });

  const addTodo = useCallback((todo: Omit<Todo, 'id' | 'createdAt' | 'completed'>) => {
    const newTodo: Todo = {
      ...todo,
      id: uuidv4(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTodos(prev => {
      const updated = [newTodo, ...prev];
      saveTodos(updated);
      return updated;
    });
  }, []);

  const updateTodo = useCallback((id: string, changes: Partial<Todo>) => {
    setTodos(prev => {
      const updated = prev.map(t => t.id === id ? { ...t, ...changes } : t);
      saveTodos(updated);
      return updated;
    });
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos(prev => {
      const updated = prev.filter(t => t.id !== id);
      saveTodos(updated);
      return updated;
    });
  }, []);

  const toggleTodo = useCallback((id: string) => {
    setTodos(prev => {
      const updated = prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
      saveTodos(updated);
      return updated;
    });
  }, []);

  const addCategory = useCallback((name: string, color: string) => {
    const newCat: Category = { id: uuidv4(), name, color };
    setCategories(prev => {
      const updated = [...prev, newCat];
      saveCategories(updated);
      return updated;
    });
    return newCat.id;
  }, []);

  return { todos, categories, addTodo, updateTodo, deleteTodo, toggleTodo, addCategory };
}
