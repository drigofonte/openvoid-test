import { useState, useEffect, useCallback } from 'react'
import type { PageSummary } from '../types'
import { api } from '../utils/api'

export function usePages() {
  const [pages, setPages] = useState<PageSummary[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchPages = useCallback(async () => {
    try {
      setError(null)
      const data = await api.getPages()
      setPages(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load pages')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchPages()
  }, [fetchPages])

  const createPage = useCallback(async (title?: string) => {
    const page = await api.createPage(title)
    setPages(prev => [...prev, page])
    return page
  }, [])

  const deletePage = useCallback(async (id: string) => {
    await api.deletePage(id)
    setPages(prev => prev.filter(p => p.id !== id))
  }, [])

  const updatePageSummary = useCallback((id: string, updates: Partial<PageSummary>) => {
    setPages(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p))
  }, [])

  return { pages, loading, error, createPage, deletePage, updatePageSummary, refetch: fetchPages }
}
