import { useState, useCallback } from 'react'
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { Sidebar } from './components/Sidebar'
import { PageEditor } from './pages/PageEditor'
import { SharedPage } from './pages/SharedPage'
import { Home } from './pages/Home'
import { usePages } from './hooks/usePages'
import type { PageSummary } from './types'

function AppLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const { pages, loading, createPage, deletePage, updatePageSummary } = usePages()

  // Extract the active page id from the current URL path
  const activePageId = location.pathname.startsWith('/page/')
    ? location.pathname.split('/page/')[1]
    : undefined

  const handleCreatePage = useCallback(async () => {
    const page = await createPage('Untitled')
    navigate(`/page/${page.id}`)
  }, [createPage, navigate])

  const handleDeletePage = useCallback(async (pageId: string) => {
    await deletePage(pageId)
    if (activePageId === pageId) navigate('/')
  }, [deletePage, activePageId, navigate])

  const handleUpdateSummary = useCallback((pageId: string, updates: Partial<PageSummary>) => {
    updatePageSummary(pageId, updates)
  }, [updatePageSummary])

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      <Sidebar
        pages={pages}
        activePage={activePageId}
        loading={loading}
        onCreatePage={handleCreatePage}
        onDeletePage={handleDeletePage}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(c => !c)}
      />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Routes>
          <Route
            path="/"
            element={<Home onCreatePage={handleCreatePage} />}
          />
          <Route
            path="/page/:id"
            element={<PageEditor onUpdateSummary={handleUpdateSummary} />}
          />
        </Routes>
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/share/:shareId" element={<SharedPage />} />
        <Route path="/*" element={<AppLayout />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
