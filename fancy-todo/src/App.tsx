import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useTodos } from './hooks/useTodos';
import { AddTodo } from './components/AddTodo';
import { TodoItem } from './components/TodoItem';
import { FilterBar } from './components/FilterBar';
import { StatsBar } from './components/StatsBar';

export default function App() {
  const {
    todos, filter, setFilter,
    search, setSearch,
    addTodo, toggleTodo, deleteTodo, editTodo,
    clearCompleted, stats, categories,
  } = useTodos();

  return (
    <div className="min-h-screen w-full flex items-start justify-center p-4 py-8"
      style={{
        background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(139,92,246,0.25) 0%, transparent 70%), #0f0f1a',
      }}
    >
      <div className="w-full max-w-lg flex flex-col gap-5">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/30">
              <Sparkles size={16} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">TaskFlow</h1>
          </div>
          <p className="text-sm text-white/40">Stay organized, stay productive</p>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <StatsBar stats={stats} />
        </motion.div>

        {/* Add todo */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <AddTodo onAdd={addTodo} categories={categories} />
        </motion.div>

        {/* Filter bar */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <FilterBar
            filter={filter}
            onFilter={setFilter}
            search={search}
            onSearch={setSearch}
            stats={stats}
            onClearCompleted={clearCompleted}
          />
        </motion.div>

        {/* Todo list */}
        <div className="flex flex-col gap-2">
          <AnimatePresence mode="popLayout">
            {todos.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-14 text-white/20"
              >
                <div className="text-5xl mb-3">✓</div>
                <p className="text-sm">
                  {search
                    ? 'No tasks match your search'
                    : filter === 'completed'
                    ? 'No completed tasks yet'
                    : filter === 'active'
                    ? 'All tasks are done!'
                    : 'Add your first task above'}
                </p>
              </motion.div>
            ) : (
              todos.map((todo, i) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  index={i}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  onEdit={editTodo}
                />
              ))
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center text-xs text-white/15 pb-4"
        >
          Tasks are saved locally in your browser
        </motion.p>
      </div>
    </div>
  );
}
