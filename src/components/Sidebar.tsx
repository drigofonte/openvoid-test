import { useState } from 'react';
import { Page } from '../types';

interface SidebarProps {
  pages: Page[];
  activePage: string | null;
  onSelectPage: (id: string) => void;
  onNewPage: () => void;
  onDeletePage: (id: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export default function Sidebar({
  pages,
  activePage,
  onSelectPage,
  onNewPage,
  onDeletePage,
  collapsed,
  onToggleCollapse,
}: SidebarProps) {
  const [hoveredPage, setHoveredPage] = useState<string | null>(null);

  if (collapsed) {
    return (
      <div className="w-10 h-full bg-gray-50 border-r border-gray-200 flex flex-col items-center py-3 gap-2">
        <button
          onClick={onToggleCollapse}
          className="p-1.5 rounded hover:bg-gray-200 text-gray-500 hover:text-gray-800 transition-colors"
          title="Expand sidebar"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
        <button
          onClick={onNewPage}
          className="p-1.5 rounded hover:bg-gray-200 text-gray-500 hover:text-gray-800 transition-colors"
          title="New page"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>
    );
  }

  return (
    <div className="w-60 h-full bg-gray-50 border-r border-gray-200 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-3 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <span className="text-lg">📝</span>
          <span className="font-semibold text-gray-800 text-sm">Notions</span>
        </div>
        <button
          onClick={onToggleCollapse}
          className="p-1 rounded hover:bg-gray-200 text-gray-400 hover:text-gray-700 transition-colors"
          title="Collapse sidebar"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      </div>

      {/* Pages list */}
      <div className="flex-1 overflow-y-auto py-2">
        <div className="px-2 mb-1">
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider px-2">Pages</span>
        </div>
        {pages.length === 0 && (
          <p className="text-xs text-gray-400 px-4 py-2">No pages yet</p>
        )}
        {pages.map(page => (
          <div
            key={page.id}
            className={`group flex items-center gap-2 px-3 py-1.5 mx-1 rounded cursor-pointer transition-colors ${
              activePage === page.id
                ? 'bg-gray-200 text-gray-900'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
            onClick={() => onSelectPage(page.id)}
            onMouseEnter={() => setHoveredPage(page.id)}
            onMouseLeave={() => setHoveredPage(null)}
          >
            <span className="text-base flex-shrink-0">{page.icon || '📄'}</span>
            <span className="flex-1 text-sm truncate">{page.title || 'Untitled'}</span>
            {page.isShared && (
              <span className="text-xs text-blue-400 flex-shrink-0" title="Shared">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47A3 3 0 1015 12a3.004 3.004 0 00-.123-.843l-4.554-2.277a3.003 3.003 0 000-1.76l4.554-2.277C14.847 9.24 14.905 9.623 15 9.623a1 1 0 000-1.623z" />
                </svg>
              </span>
            )}
            {hoveredPage === page.id && (
              <button
                onClick={e => { e.stopPropagation(); onDeletePage(page.id); }}
                className="opacity-0 group-hover:opacity-100 p-0.5 rounded hover:bg-red-100 hover:text-red-500 text-gray-400 transition-all flex-shrink-0"
                title="Delete page"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        ))}
      </div>

      {/* New page button */}
      <div className="p-2 border-t border-gray-200">
        <button
          onClick={onNewPage}
          className="w-full flex items-center gap-2 px-3 py-2 rounded text-sm text-gray-600 hover:bg-gray-200 hover:text-gray-900 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New page
        </button>
      </div>
    </div>
  );
}
