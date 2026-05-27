import { useState } from 'react'
import type { Page } from '../types'

interface ShareModalProps {
  page: Page
  onToggleShare: () => Promise<Page | undefined>
  onClose: () => void
}

export function ShareModal({ page, onToggleShare, onClose }: ShareModalProps) {
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const shareUrl = page.shareId && page.shareEnabled
    ? `${window.location.origin}/share/${page.shareId}`
    : null

  const handleToggle = async () => {
    setLoading(true)
    try {
      await onToggleShare()
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    if (shareUrl) {
      navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Share this page</h2>
            <p className="text-sm text-gray-500 mt-0.5 truncate max-w-xs">{page.title}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Share toggle */}
        <div className="bg-gray-50 rounded-xl p-4 mb-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-gray-900">Public access</div>
              <div className="text-xs text-gray-500 mt-0.5">
                {page.shareEnabled
                  ? 'Anyone with the link can view this page'
                  : 'Only you can see this page'}
              </div>
            </div>
            <button
              onClick={handleToggle}
              disabled={loading}
              className={`relative w-11 h-6 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                page.shareEnabled ? 'bg-blue-600' : 'bg-gray-300'
              } ${loading ? 'opacity-50' : ''}`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                  page.shareEnabled ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Share URL */}
        {shareUrl && (
          <div className="space-y-2">
            <div className="text-xs font-medium text-gray-500 uppercase tracking-wider">Share link</div>
            <div className="flex gap-2">
              <input
                readOnly
                value={shareUrl}
                className="flex-1 text-sm bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-gray-700 focus:outline-none"
                onClick={e => (e.target as HTMLInputElement).select()}
              />
              <button
                onClick={handleCopy}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  copied
                    ? 'bg-green-100 text-green-700'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <p className="text-xs text-gray-400">
              Viewers can read but not edit this page.
            </p>
          </div>
        )}

        {!page.shareEnabled && (
          <p className="text-sm text-gray-500 text-center py-2">
            Enable public access to generate a share link.
          </p>
        )}
      </div>
    </div>
  )
}
