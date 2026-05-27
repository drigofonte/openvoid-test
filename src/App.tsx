import { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Page } from './types';
import { fetchPages, createPage, deletePage } from './utils/api';
import Sidebar from './components/Sidebar';
import Editor from './components/Editor';
import SharedPage from './pages/SharedPage';

function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center">
        <div className="text-5xl mb-4">😶</div>
        <h1 className="text-xl font-semibold text-gray-800 mb-2">Page not found</h1>
        <p className="text-gray-500">The page you're looking for doesn't exist.</p>
      </div>
    </div>
  );
}

function WorkspaceApp() {
  const [pages, setPages] = useState<Page[]>([]);
  const [activePageId, setActivePageId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const loadPages = useCallback(async () => {
    try {
      const data = await fetchPages();
      setPages(data);
      if (!activePageId && data.length > 0) {
        setActivePageId(data[0].id);
      }
    } catch {
      setError('Could not connect to the server. Make sure the app is running.');
    } finally {
      setLoading(false);
    }
  }, [activePageId]);

  useEffect(() => {
    loadPages();
  }, []);

  const handleNewPage = async () => {
    try {
      const page = await createPage({ title: 'Untitled', icon: '📄', content: '' });
      setPages(prev => [...prev, page]);
      setActivePageId(page.id);
    } catch {
      // silently ignore
    }
  };

  const handleDeletePage = async (id: string) => {
    try {
      await deletePage(id);
      setPages(prev => prev.filter(p => p.id !== id));
      if (activePageId === id) {
        const remaining = pages.filter(p => p.id !== id);
        setActivePageId(remaining.length > 0 ? remaining[0].id : null);
      }
    } catch {
      // silently ignore
    }
  };

  const handleUpdatePage = (updated: Page) => {
    setPages(prev => prev.map(p => p.id === updated.id ? updated : p));
  };

  const activePage = pages.find(p => p.id === activePageId) || null;

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-white">
        <div className="flex items-center gap-3 text-gray-400">
          <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          Loading your workspace…
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen flex items-center justify-center bg-white">
        <div className="text-center max-w-md">
          <div className="text-5xl mb-4">⚠️</div>
          <h1 className="text-xl font-semibold text-gray-800 mb-2">Connection error</h1>
          <p className="text-gray-500">{error}</p>
          <button
            onClick={() => { setError(null); setLoading(true); loadPages(); }}
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600 transition-colors"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex overflow-hidden bg-white">
      <Sidebar
        pages={pages}
        activePage={activePageId}
        onSelectPage={setActivePageId}
        onNewPage={handleNewPage}
        onDeletePage={handleDeletePage}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        {activePage ? (
          <Editor
            key={activePage.id}
            page={activePage}
            onUpdate={handleUpdatePage}
          />
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            <div className="text-center">
              <div className="text-5xl mb-4">📝</div>
              <p className="text-lg font-medium text-gray-600 mb-2">No pages yet</p>
              <p className="text-sm text-gray-400 mb-4">Create your first page to get started</p>
              <button
                onClick={handleNewPage}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600 transition-colors"
              >
                Create a page
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WorkspaceApp />} />
        <Route path="/shared/:token" element={<SharedPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
