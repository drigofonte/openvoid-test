import { ClockWidget } from './components/ClockWidget';
import { TaskManager } from './components/TaskManager';
import { NotesWidget } from './components/NotesWidget';
import { MoodTracker } from './components/MoodTracker';
import { StatsBar } from './components/StatsBar';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 px-6 py-4 sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg" />
            <span className="font-bold text-gray-800 text-lg">Focus</span>
          </div>
          <p className="text-sm text-gray-400">Your personal productivity dashboard</p>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-5xl mx-auto px-6 py-8 flex flex-col gap-6">
        {/* Top row: clock + stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-1">
            <ClockWidget />
          </div>
          <div className="md:col-span-2">
            <StatsBar />
          </div>
        </div>

        {/* Middle row: tasks + mood */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TaskManager />
          <MoodTracker />
        </div>

        {/* Bottom row: notes */}
        <NotesWidget />
      </main>

      <footer className="text-center text-xs text-gray-300 py-6">
        All data is stored locally in your browser.
      </footer>
    </div>
  );
}

export default App;
