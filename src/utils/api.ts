import type { Page, PageSummary } from '../types'

const BASE = '/api'

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(BASE + url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Unknown error' }))
    throw new Error(err.error || `HTTP ${res.status}`)
  }
  return res.json()
}

export const api = {
  getPages(): Promise<PageSummary[]> {
    return request('/pages')
  },

  getPage(id: string): Promise<Page> {
    return request(`/pages/${id}`)
  },

  createPage(title?: string): Promise<Page> {
    return request('/pages', {
      method: 'POST',
      body: JSON.stringify({ title: title || 'Untitled' }),
    })
  },

  updatePage(id: string, data: Partial<Pick<Page, 'title' | 'content' | 'shareEnabled'>>): Promise<Page> {
    return request(`/pages/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    })
  },

  deletePage(id: string): Promise<void> {
    return request(`/pages/${id}`, { method: 'DELETE' })
  },

  enableShare(id: string): Promise<Page> {
    return request(`/pages/${id}/share`, { method: 'POST' })
  },

  disableShare(id: string): Promise<Page> {
    return request(`/pages/${id}/share`, { method: 'DELETE' })
  },

  getShared(shareId: string): Promise<{ title: string; content: string }> {
    return request(`/share/${shareId}`)
  },
}
