import { useLocalStorage } from '../hooks/useLocalStorage';
import { FileText } from 'lucide-react';

export function NotesWidget() {
  const [notes, setNotes] = useLocalStorage<string>('quick-notes', '');

  const wordCount = notes.trim() ? notes.trim().split(/\s+/).length : 0;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileText size={18} className="text-amber-500" />
          <h2 className="text-lg font-bold text-gray-800">Quick Notes</h2>
        </div>
        <span className="text-xs text-gray-400">{wordCount} {wordCount === 1 ? 'word' : 'words'}</span>
      </div>
      <textarea
        className="w-full h-48 resize-none border border-gray-200 rounded-xl p-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-300 placeholder-gray-300 leading-relaxed"
        placeholder="Jot something down... ideas, reminders, anything."
        value={notes}
        onChange={e => setNotes(e.target.value)}
      />
      <p className="text-xs text-gray-300">Auto-saved to your browser</p>
    </div>
  );
}
