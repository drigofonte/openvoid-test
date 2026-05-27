import { useEffect, useRef, useState } from 'react';
import { SlashCommand } from '../types';
import { SLASH_COMMANDS } from '../utils/slashCommands';

interface SlashMenuProps {
  query: string;
  position: { top: number; left: number };
  onSelect: (cmd: SlashCommand) => void;
  onClose: () => void;
}

export default function SlashMenu({ query, position, onSelect, onClose }: SlashMenuProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const menuRef = useRef<HTMLDivElement>(null);

  const filtered = SLASH_COMMANDS.filter(cmd =>
    cmd.label.toLowerCase().includes(query.toLowerCase()) ||
    cmd.description.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx(i => (i + 1) % filtered.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx(i => (i - 1 + filtered.length) % filtered.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filtered[activeIdx]) onSelect(filtered[activeIdx]);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [filtered, activeIdx, onSelect, onClose]);

  if (filtered.length === 0) return null;

  return (
    <div
      ref={menuRef}
      className="fixed z-50 bg-white border border-gray-200 rounded-lg shadow-xl w-72 overflow-hidden"
      style={{ top: position.top, left: position.left }}
    >
      <div className="p-2 border-b border-gray-100">
        <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Commands</p>
      </div>
      <div className="max-h-64 overflow-y-auto py-1">
        {filtered.map((cmd, idx) => (
          <button
            key={cmd.id}
            className={`slash-menu-item w-full flex items-center gap-3 px-3 py-2 text-left transition-colors ${
              idx === activeIdx ? 'bg-gray-100' : ''
            }`}
            onMouseEnter={() => setActiveIdx(idx)}
            onMouseDown={e => { e.preventDefault(); onSelect(cmd); }}
          >
            <div className="w-8 h-8 rounded bg-gray-100 flex items-center justify-center text-sm font-mono font-bold text-gray-600 flex-shrink-0">
              {cmd.icon}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-medium text-gray-800">{cmd.label}</div>
              <div className="text-xs text-gray-400 truncate">{cmd.description}</div>
            </div>
          </button>
        ))}
      </div>
      <div className="px-3 py-1.5 bg-gray-50 border-t border-gray-100">
        <p className="text-xs text-gray-400">↑↓ navigate · Enter select · Esc dismiss</p>
      </div>
    </div>
  );
}
