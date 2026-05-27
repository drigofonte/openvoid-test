import { useEffect, useRef } from 'react'
import type { SlashCommand } from '../types'

interface SlashMenuProps {
  commands: SlashCommand[]
  selectedIndex: number
  onSelect: (command: SlashCommand) => void
  onClose: () => void
  position: { top: number; left: number }
}

export function SlashMenu({ commands, selectedIndex, onSelect, onClose, position }: SlashMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null)
  const selectedRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    selectedRef.current?.scrollIntoView({ block: 'nearest' })
  }, [selectedIndex])

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose()
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [onClose])

  if (commands.length === 0) return null

  return (
    <div
      ref={menuRef}
      className="slash-menu absolute z-50 bg-white border border-gray-200 rounded-xl shadow-xl w-72 max-h-72 overflow-y-auto py-1"
      style={{ top: position.top, left: position.left }}
    >
      <div className="px-3 py-1.5 text-xs font-medium text-gray-400 uppercase tracking-wider">
        Commands
      </div>
      {commands.map((cmd, i) => (
        <button
          key={cmd.id}
          ref={i === selectedIndex ? selectedRef : null}
          onClick={() => onSelect(cmd)}
          className={`w-full flex items-center gap-3 px-3 py-2 text-left transition-colors ${
            i === selectedIndex ? 'bg-blue-50 text-blue-900' : 'hover:bg-gray-50 text-gray-700'
          }`}
        >
          <div className={`w-8 h-8 flex items-center justify-center rounded-lg text-xs font-bold flex-shrink-0 ${
            i === selectedIndex ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'
          }`}>
            {cmd.icon}
          </div>
          <div className="min-w-0">
            <div className="text-sm font-medium">{cmd.label}</div>
            <div className="text-xs text-gray-400 truncate">{cmd.description}</div>
          </div>
        </button>
      ))}
    </div>
  )
}
