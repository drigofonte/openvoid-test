import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { PageSummary } from '../types'

interface SidebarProps {
  pages: PageSummary[]
  activePage: string | undefined
  loading: boolean
  onCreatePage: () => void
  onDeletePage: (id: string) => void
  collapsed: boolean
  onToggleCollapse: () => void
}

function formatDate(iso: string): string {
  const date = new Date(iso)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  if (days === 0) return 'Today'
  if (days === 1) return 'Yesterday'
  if (days < 7) return `${days}d ago`
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

export function Sidebar({
  pages,
  activePage,
  loading,
  onCreatePage,
  onDeletePage,
  collapsed,
  onToggleCollapse,
}: SidebarProps) {
  const navigate = useNavigate()
  const [hoveredPage, setHoveredPage] = useState<string | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation()
    if (deleteConfirm === id) {
      onDeletePage(id)
      setDeleteConfirm(null)
      if (activePage === id) navigate('/')
    } else {
      setDeleteConfirm(id)
      setTimeout(() => setDeleteConfirm(null), 3000)
    }
  }

  if (collapsed) {
    return (
      <div className="w-12 bg-gray-50 border-r border-gray-200 flex flex-col items-center pt-4 gap-3 flex-shrink-0">
        <button
          onClick={onToggleCollapse}
          className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-200 text-gray-500 transition-colors"
          title="Expand sidebar"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
        <button
          onClick={onCreatePage}
          className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-200 text-gray-500 transition-colors"
          title="New page"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>
    )
  }

  return (
    <div className="w-64 bg-gray-50 border-r border-gray-200 flex flex-col flex-shrink-0 h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-black rounded flex items-center justify-center">
            <span className="text-white text-xs font-bold">N</span>
          </div>
          <span className="font-semibold text-gray-900 text-sm">NoteFlow</span>
        </div>
        <button
          onClick={onToggleCollapse}
          className="w-6 h-6 flex items-center justify-center rounded hover:bg-gray-200 text-gray-400 transition-colors"
          title="Collapse sidebar"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      </div>

      {/* New Page Button */}
      <div className="px-3 py-2">
        <button
          onClick={onCreatePage}
          className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New page
        </button>
      </div>

      {/* Pages List */}
      <div className="flex-1 overflow-y-auto px-2 pb-4">
        {loading ? (
          <div className="px-3 py-4 text-sm text-gray-400">Loading...</div>
        ) : pages.length === 0 ? (
          <div className="px-3 py-4 text-sm text-gray-400 text-center">
            No pages yet.<br />
            <button onClick={onCreatePage} className="text-blue-500 hover:underline mt-1">Create one</button>
          </div>
        ) : (
          <div className="space-y-0.5">
            {pages.map(page => (
              <div
                key={page.id}
                onMouseEnter={() => setHoveredPage(page.id)}
                onMouseLeave={() => setHoveredPage(null)}
                className={`group flex items-center gap-1 px-3 py-2 rounded-lg cursor-pointer transition-colors ${
                  activePage === page.id
                    ? 'bg-gray-200 text-gray-900'
                    : 'text-gray-700 hover:bg-gray-200'
                }`}
                onClick={() => navigate(`/page/${page.id}`)}
              >
                <svg className="w-4 h-4 flex-shrink-0 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span className="flex-1 text-sm truncate">{page.title || 'Untitled'}</span>
                {page.shareEnabled && (
                  <svg className="w-3 h-3 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                )}
                {hoveredPage === page.id && (
                  <button
                    onClick={(e) => handleDelete(e, page.id)}
                    className={`flex-shrink-0 w-5 h-5 flex items-center justify-center rounded transition-colors ${
                      deleteConfirm === page.id
                        ? 'text-red-500 bg-red-100'
                        : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
                    }`}
                    title={deleteConfirm === page.id ? 'Click again to confirm' : 'Delete page'}
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-gray-200 text-xs text-gray-400">
        {pages.length} {pages.length === 1 ? 'page' : 'pages'}
      </div>
    </div>
  )
}
