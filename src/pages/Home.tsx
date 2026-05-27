import { useNavigate } from 'react-router-dom'

interface HomeProps {
  onCreatePage: () => void
}

export function Home({ onCreatePage }: HomeProps) {
  const navigate = useNavigate()

  return (
    <div className="flex-1 flex items-center justify-center bg-white">
      <div className="text-center max-w-md px-6">
        <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mx-auto mb-6">
          <span className="text-white text-3xl font-bold">N</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Welcome to NoteFlow</h1>
        <p className="text-gray-500 mb-8 leading-relaxed">
          A Notion-style note app with markdown support, slash commands, and per-page sharing.
          Select a page from the sidebar or create a new one to get started.
        </p>
        <div className="flex flex-col gap-3 items-center">
          <button
            onClick={onCreatePage}
            className="px-6 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition-colors font-medium"
          >
            Create new page
          </button>
        </div>
        <div className="mt-12 grid grid-cols-3 gap-4 text-left">
          {[
            { icon: '✍️', label: 'Markdown', desc: 'Full markdown support with live preview' },
            { icon: '⚡', label: 'Slash commands', desc: 'Type / to insert any block type' },
            { icon: '🔗', label: 'Sharing', desc: 'Generate read-only links for any page' },
          ].map(f => (
            <div key={f.label} className="bg-gray-50 rounded-xl p-4">
              <div className="text-2xl mb-2">{f.icon}</div>
              <div className="text-sm font-semibold text-gray-900">{f.label}</div>
              <div className="text-xs text-gray-500 mt-1">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
