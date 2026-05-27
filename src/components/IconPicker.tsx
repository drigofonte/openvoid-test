import { useState } from 'react';

const ICONS = [
  '📄', '📝', '📋', '📌', '📎', '🗒️', '🗓️', '📅', '📊', '📈',
  '💡', '🔍', '⚡', '🎯', '🚀', '🌟', '🔥', '💎', '🎨', '🎵',
  '🏠', '🌿', '🦋', '🐉', '🌈', '❤️', '🧠', '💼', '🔑', '🏆',
  '📚', '✏️', '🖊️', '📖', '🗺️', '🧩', '⚙️', '🛠️', '🔧', '💻',
  '🌍', '🎭', '🎬', '🎤', '🎓', '🏋️', '🧘', '🌙', '☀️', '⭐',
];

interface IconPickerProps {
  current: string;
  onSelect: (icon: string) => void;
  onClose: () => void;
}

export default function IconPicker({ current, onSelect, onClose }: IconPickerProps) {
  const [search, setSearch] = useState('');

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24" onClick={onClose}>
      <div
        className="bg-white rounded-xl shadow-2xl w-72 overflow-hidden border border-gray-200"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-3 border-b border-gray-100">
          <input
            autoFocus
            type="text"
            placeholder="Filter emoji..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
        </div>
        <div className="p-2 grid grid-cols-8 gap-0.5 max-h-48 overflow-y-auto">
          {ICONS.filter(i => i.includes(search)).map(icon => (
            <button
              key={icon}
              onClick={() => { onSelect(icon); onClose(); }}
              className={`text-xl p-1 rounded hover:bg-gray-100 transition-colors ${current === icon ? 'bg-blue-50 ring-2 ring-blue-300' : ''}`}
            >
              {icon}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
