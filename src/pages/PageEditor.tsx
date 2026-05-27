import { useState, useCallback, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { usePage } from '../hooks/usePage'
import { Editor } from '../components/Editor'
import { ShareModal } from '../components/ShareModal'
import type { PageSummary } from '../types'

interface PageEditorProps {
  onUpdateSummary: (id: string, updates: Partial<PageSummary>) => void
}

export function PageEditor({ onUpdateSummary }: PageEditorProps) {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { page, loading, error, saving, updateContent, toggleShare, setPage } = usePage(id)
  const [showShare, setShowShare] = useState(false)
  const [editingTitle, setEditingTitle] = useState(false)
  const [titleValue, setTitleValue] = useState('')

  useEffect(() => {
    if (page) setTitleValue(page.title)
  }, [page?.id, page?.title])

  const handleContentChange = useCallback((content: string) => {
    if (!page) return
    updateContent(content, page.title)
  }, [page, updateContent])

  const handleTitleChange = useCallback((newTitle: string) => {
    if (!page) return
    setTitleValue(newTitle)
    updateContent(page.content, newTitle)
    onUpdateSummary(page.id, { title: newTitle })
  }, [page, updateContent, onUpdateSummary])

  const handleTitleBlur = () => {
    setEditingTitle(false)
    if (!titleValue.trim()) {
      handleTitleChange('Untitled')
    }
  }

  const handleToggleShare = async () => {
    if (!page) return
    const updated = await toggleShare()
    if (updated) {
      onUpdateSummary(page.id, { shareEnabled: updated.shareEnabled, shareId: updated.shareId })
      setPage(updated)
    }
    return updated
  }

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-gray-400">Loading...</div>
      </div>
    )
  }

  if (error || !page) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="text-gray-400 text-lg mb-2">Page not found</div>
          <button
            onClick={() => navigate('/')}
            className="text-blue-600 hover:underline text-sm"
          >
            Go back home
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-white">
      {/* Page header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <div className="flex-1 min-w-0">
          {editingTitle ? (
            <input
              autoFocus
              value={titleValue}
              onChange={e => setTitleValue(e.target.value)}
              onBlur={handleTitleBlur}
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  handleTitleChange(titleValue)
                  setEditingTitle(false)
                }
                if (e.key === 'Escape') setEditingTitle(false)
              }}
              className="text-2xl font-bold text-gray-900 w-full focus:outline-none bg-transparent border-b-2 border-blue-500"
              placeholder="Untitled"
            />
          ) : (
            <h1
              className="text-2xl font-bold text-gray-900 cursor-pointer hover:text-gray-700 truncate"
              onClick={() => setEditingTitle(true)}
              title="Click to rename"
            >
              {page.title || 'Untitled'}
            </h1>
          )}
        </div>
        <div className="flex items-center gap-2 ml-4 flex-shrink-0">
          {saving && (
            <span className="text-xs text-gray-400 animate-pulse">Saving...</span>
          )}
          <button
            onClick={() => setShowShare(true)}
            className={`flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg transition-colors ${
              page.shareEnabled
                ? 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
            {page.shareEnabled ? 'Shared' : 'Share'}
          </button>
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1 overflow-hidden">
        <Editor content={page.content} onChange={handleContentChange} />
      </div>

      {/* Share modal */}
      {showShare && (
        <ShareModal
          page={page}
          onToggleShare={handleToggleShare}
          onClose={() => setShowShare(false)}
        />
      )}
    </div>
  )
}
