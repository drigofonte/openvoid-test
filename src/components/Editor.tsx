import { useState, useRef, useCallback, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { SlashMenu } from './SlashMenu'
import { SLASH_COMMANDS, filterCommands } from '../utils/slashCommands'
import type { SlashCommand } from '../types'

interface EditorProps {
  content: string
  onChange: (content: string) => void
}

interface SlashState {
  active: boolean
  query: string
  startIndex: number
  position: { top: number; left: number }
  selectedIndex: number
}

export function Editor({ content, onChange }: EditorProps) {
  const [mode, setMode] = useState<'edit' | 'preview'>('edit')
  const [slash, setSlash] = useState<SlashState>({
    active: false,
    query: '',
    startIndex: -1,
    position: { top: 0, left: 0 },
    selectedIndex: 0,
  })
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const filteredCommands = slash.active ? filterCommands(slash.query) : []

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`
    }
  }, [content])

  const getCaretPosition = useCallback(() => {
    const ta = textareaRef.current
    if (!ta) return { top: 0, left: 0 }
    // Create a mirror div to measure position
    const style = window.getComputedStyle(ta)
    const mirror = document.createElement('div')
    mirror.style.cssText = style.cssText
    mirror.style.position = 'absolute'
    mirror.style.top = '-9999px'
    mirror.style.left = '-9999px'
    mirror.style.whiteSpace = 'pre-wrap'
    mirror.style.wordBreak = 'break-word'
    mirror.style.overflow = 'hidden'

    const before = ta.value.substring(0, ta.selectionStart)
    mirror.textContent = before
    const cursor = document.createElement('span')
    cursor.textContent = '|'
    mirror.appendChild(cursor)
    document.body.appendChild(mirror)

    const rect = ta.getBoundingClientRect()
    const cursorRect = cursor.getBoundingClientRect()
    document.body.removeChild(mirror)

    // Fallback: position near the textarea
    const lineHeight = parseInt(style.lineHeight) || 24
    const lines = before.split('\n').length
    const relTop = rect.top + ta.scrollTop + (lines - 1) * lineHeight
    
    return {
      top: relTop - ta.scrollTop + lineHeight + 4,
      left: rect.left + 16,
    }
  }, [])

  const closeSlash = useCallback(() => {
    setSlash(s => ({ ...s, active: false, query: '', selectedIndex: 0 }))
  }, [])

  const insertCommand = useCallback((cmd: SlashCommand) => {
    const ta = textareaRef.current
    if (!ta || slash.startIndex === -1) return

    const before = content.substring(0, slash.startIndex)
    const after = content.substring(ta.selectionStart)
    
    // Figure out if we need a newline before the insert
    const lineStart = before.lastIndexOf('\n') + 1
    const lineContent = before.substring(lineStart)
    const prefix = lineContent.trim() === '' ? '' : '\n'
    
    const newContent = before + prefix + cmd.insert + after
    onChange(newContent)
    closeSlash()

    // Set cursor position after inserted content
    setTimeout(() => {
      if (ta) {
        const newPos = slash.startIndex + prefix.length + cmd.insert.length
        ta.setSelectionRange(newPos, newPos)
        ta.focus()
      }
    }, 0)
  }, [content, slash.startIndex, onChange, closeSlash])

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (slash.active && filteredCommands.length > 0) {
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSlash(s => ({ ...s, selectedIndex: Math.min(s.selectedIndex + 1, filteredCommands.length - 1) }))
        return
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSlash(s => ({ ...s, selectedIndex: Math.max(s.selectedIndex - 1, 0) }))
        return
      }
      if (e.key === 'Enter') {
        e.preventDefault()
        insertCommand(filteredCommands[slash.selectedIndex])
        return
      }
      if (e.key === 'Escape') {
        e.preventDefault()
        closeSlash()
        return
      }
    }

    // Tab to indent
    if (e.key === 'Tab') {
      e.preventDefault()
      const ta = e.currentTarget
      const start = ta.selectionStart
      const end = ta.selectionEnd
      const newContent = content.substring(0, start) + '  ' + content.substring(end)
      onChange(newContent)
      setTimeout(() => ta.setSelectionRange(start + 2, start + 2), 0)
    }
  }, [slash, filteredCommands, insertCommand, closeSlash, content, onChange])

  const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value
    onChange(val)

    const cursor = e.target.selectionStart

    // Detect slash command
    const textBefore = val.substring(0, cursor)
    const lastNewline = textBefore.lastIndexOf('\n')
    const currentLine = textBefore.substring(lastNewline + 1)
    const slashIdx = currentLine.lastIndexOf('/')

    if (slashIdx !== -1) {
      const query = currentLine.substring(slashIdx + 1)
      // Only show if slash is at start of word (preceded by space, newline, or start)
      const before = currentLine.substring(0, slashIdx)
      const isWordStart = before === '' || before.endsWith(' ')
      
      if (isWordStart && !query.includes(' ') && query.length <= 20) {
        const absoluteSlashIdx = lastNewline + 1 + slashIdx
        const pos = getCaretPosition()
        setSlash({
          active: true,
          query,
          startIndex: absoluteSlashIdx,
          position: pos,
          selectedIndex: 0,
        })
        return
      }
    }

    if (slash.active) {
      closeSlash()
    }
  }, [onChange, slash.active, closeSlash, getCaretPosition])

  return (
    <div className="flex flex-col h-full relative">
      {/* Toolbar */}
      <div className="flex items-center gap-1 px-6 py-2 border-b border-gray-100">
        <button
          onClick={() => setMode('edit')}
          className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
            mode === 'edit' ? 'bg-gray-100 text-gray-900 font-medium' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
          }`}
        >
          Edit
        </button>
        <button
          onClick={() => setMode('preview')}
          className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
            mode === 'preview' ? 'bg-gray-100 text-gray-900 font-medium' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
          }`}
        >
          Preview
        </button>
        <div className="ml-auto text-xs text-gray-400">
          Type <kbd className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-600 font-mono">/</kbd> for commands
        </div>
      </div>

      {/* Content area */}
      <div className="flex-1 overflow-y-auto relative">
        {mode === 'edit' ? (
          <div className="relative">
            <textarea
              ref={textareaRef}
              value={content}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              placeholder="Start writing... type / to insert blocks"
              className="editor-textarea w-full min-h-screen p-6 pt-8 resize-none focus:outline-none text-gray-800 bg-white placeholder-gray-300"
              style={{ minHeight: '100vh' }}
            />
            {slash.active && (
              <SlashMenu
                commands={filteredCommands.length > 0 ? filteredCommands : SLASH_COMMANDS}
                selectedIndex={slash.selectedIndex}
                onSelect={insertCommand}
                onClose={closeSlash}
                position={slash.position}
              />
            )}
          </div>
        ) : (
          <div className="p-6 pt-8 max-w-none">
            {content ? (
              <div className="prose max-w-none">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
              </div>
            ) : (
              <div className="text-gray-300 text-lg">Nothing to preview yet.</div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
