import { useState, useRef, useEffect, useCallback } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Page, SlashCommand } from '../types';
import SlashMenu from './SlashMenu';
import ShareModal from './ShareModal';
import IconPicker from './IconPicker';
import { toggleShare, updatePage } from '../utils/api';

interface EditorProps {
  page: Page;
  onUpdate: (page: Page) => void;
}

export default function Editor({ page, onUpdate }: EditorProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(page.content);
  const [title, setTitle] = useState(page.title);
  const [icon, setIcon] = useState(page.icon);
  const [slashMenu, setSlashMenu] = useState<{
    visible: boolean;
    query: string;
    position: { top: number; left: number };
    slashPos: number;
  }>({ visible: false, query: '', position: { top: 0, left: 0 }, slashPos: 0 });
  const [showShare, setShowShare] = useState(false);
  const [showIconPicker, setShowIconPicker] = useState(false);
  const [saving, setSaving] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>(page);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setContent(page.content);
    setTitle(page.title);
    setIcon(page.icon);
    setCurrentPage(page);
    setIsEditing(false);
  }, [page.id]);

  const autoSave = useCallback(
    (newContent: string, newTitle: string, newIcon: string) => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
      saveTimer.current = setTimeout(async () => {
        setSaving(true);
        try {
          const updated = await updatePage(page.id, { content: newContent, title: newTitle, icon: newIcon });
          setCurrentPage(updated);
          onUpdate(updated);
        } finally {
          setSaving(false);
        }
      }, 800);
    },
    [page.id, onUpdate]
  );

  const getCaretPosition = (textarea: HTMLTextAreaElement): { top: number; left: number } => {
    const rect = textarea.getBoundingClientRect();
    const style = window.getComputedStyle(textarea);
    const lineHeight = parseInt(style.lineHeight) || 20;
    const paddingTop = parseInt(style.paddingTop) || 0;
    const paddingLeft = parseInt(style.paddingLeft) || 0;

    const text = textarea.value.substring(0, textarea.selectionStart);
    const lines = text.split('\n');
    const currentLine = lines.length;
    const top = rect.top + paddingTop + (currentLine - 1) * lineHeight + lineHeight + 4;
    const left = rect.left + paddingLeft + Math.min((lines[lines.length - 1].length * 7.5), 300);
    return { top, left };
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (slashMenu.visible) {
      // Slash menu handles Enter, ArrowUp, ArrowDown, Escape via global listener
      if (['Enter', 'ArrowUp', 'ArrowDown', 'Escape'].includes(e.key)) {
        return;
      }
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      const ta = textareaRef.current!;
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const newContent = content.slice(0, start) + '  ' + content.slice(end);
      setContent(newContent);
      requestAnimationFrame(() => {
        ta.selectionStart = ta.selectionEnd = start + 2;
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    const cursor = e.target.selectionStart;
    setContent(val);
    autoSave(val, title, icon);

    // Check for slash command trigger
    const textBeforeCursor = val.slice(0, cursor);
    const lastSlash = textBeforeCursor.lastIndexOf('/');
    if (lastSlash !== -1) {
      const textSinceSlash = textBeforeCursor.slice(lastSlash + 1);
      // Only show if on the same line
      if (!textSinceSlash.includes('\n')) {
        const ta = textareaRef.current!;
        const pos = getCaretPosition(ta);
        setSlashMenu({ visible: true, query: textSinceSlash, position: pos, slashPos: lastSlash });
        return;
      }
    }
    setSlashMenu(prev => ({ ...prev, visible: false }));
  };

  const handleSlashSelect = (cmd: SlashCommand) => {
    if (!textareaRef.current) return;
    const cursor = textareaRef.current.selectionStart;
    const result = cmd.action(content, cursor);
    setContent(result.content);
    setSlashMenu(prev => ({ ...prev, visible: false }));
    autoSave(result.content, title, icon);
    requestAnimationFrame(() => {
      if (textareaRef.current) {
        textareaRef.current.selectionStart = textareaRef.current.selectionEnd = result.cursor;
        textareaRef.current.focus();
      }
    });
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTitle(val);
    autoSave(content, val, icon);
  };

  const handleIconChange = (newIcon: string) => {
    setIcon(newIcon);
    autoSave(content, title, newIcon);
  };

  const handleToggleShare = async () => {
    const updated = await toggleShare(currentPage.id);
    setCurrentPage(updated);
    onUpdate(updated);
  };

  const formatDate = (iso: string) => {
    return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-gray-100 bg-white">
        <div className="flex items-center gap-2 text-xs text-gray-400">
          {saving ? (
            <span className="flex items-center gap-1">
              <svg className="w-3 h-3 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Saving…
            </span>
          ) : (
            <span>Saved · {formatDate(currentPage.updatedAt)}</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowShare(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
            {currentPage.isShared ? 'Shared' : 'Share'}
          </button>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg transition-colors ${
              isEditing
                ? 'bg-blue-500 text-white hover:bg-blue-600'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            {isEditing ? (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                Preview
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Edit
              </>
            )}
          </button>
        </div>
      </div>

      {/* Page content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-8 py-10">
          {/* Page icon */}
          <div className="mb-4">
            <button
              onClick={() => setShowIconPicker(true)}
              className="text-5xl hover:scale-110 transition-transform cursor-pointer leading-none"
              title="Change icon"
            >
              {icon}
            </button>
          </div>

          {/* Title */}
          <input
            type="text"
            value={title}
            onChange={handleTitleChange}
            placeholder="Untitled"
            className="w-full text-4xl font-bold text-gray-900 border-none outline-none bg-transparent placeholder-gray-300 mb-6 leading-tight"
          />

          {/* Editor or Preview */}
          {isEditing ? (
            <div className="relative">
              <textarea
                ref={textareaRef}
                value={content}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                onClick={() => setSlashMenu(prev => ({ ...prev, visible: false }))}
                placeholder="Start writing… type / for commands"
                className="w-full min-h-[60vh] text-gray-800 text-base leading-relaxed outline-none bg-transparent resize-none font-mono text-sm"
                style={{ caretColor: '#3b82f6' }}
                autoFocus
              />
              {slashMenu.visible && (
                <SlashMenu
                  query={slashMenu.query}
                  position={slashMenu.position}
                  onSelect={handleSlashSelect}
                  onClose={() => setSlashMenu(prev => ({ ...prev, visible: false }))}
                />
              )}
            </div>
          ) : (
            <div
              className="prose-editor text-gray-800 min-h-[60vh] cursor-text"
              onClick={() => setIsEditing(true)}
            >
              {content ? (
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
              ) : (
                <p className="text-gray-300 text-base">Click to start writing…</p>
              )}
            </div>
          )}
        </div>
      </div>

      {showShare && (
        <ShareModal
          page={currentPage}
          onToggleShare={handleToggleShare}
          onClose={() => setShowShare(false)}
        />
      )}
      {showIconPicker && (
        <IconPicker
          current={icon}
          onSelect={handleIconChange}
          onClose={() => setShowIconPicker(false)}
        />
      )}
    </div>
  );
}
