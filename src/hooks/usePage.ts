import { useState, useEffect, useCallback, useRef } from 'react'
import type { Page } from '../types'
import { api } from '../utils/api'

export function usePage(id: string | undefined) {
  const [page, setPage] = useState<Page | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!id) {
      setPage(null)
      return
    }
    setLoading(true)
    setError(null)
    api.getPage(id)
      .then(setPage)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  const saveContent = useCallback(async (pageId: string, content: string, title: string) => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    saveTimerRef.current = setTimeout(async () => {
      try {
        setSaving(true)
        const updated = await api.updatePage(pageId, { content, title })
        setPage(updated)
      } catch {
        // Silent fail for autosave
      } finally {
        setSaving(false)
      }
    }, 800)
  }, [])

  const updateContent = useCallback((content: string, title: string) => {
    if (!page) return
    setPage(prev => prev ? { ...prev, content, title } : null)
    saveContent(page.id, content, title)
  }, [page, saveContent])

  const toggleShare = useCallback(async () => {
    if (!page) return
    try {
      const updated = page.shareEnabled
        ? await api.disableShare(page.id)
        : await api.enableShare(page.id)
      setPage(updated)
      return updated
    } catch (err) {
      throw err
    }
  }, [page])

  return { page, loading, error, saving, updateContent, toggleShare, setPage }
}
