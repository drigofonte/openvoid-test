import { useState, useRef, useEffect } from 'react';

interface StarData {
  id: number;
  x: number;
  y: number;
  size: number;
  brightness: number;
  name?: string;
  type?: string;
  color: string;
}

function generateStars(count: number): StarData[] {
  const namedStars = [
    { name: 'Sirius', type: 'White Dwarf Binary', color: '#a8d8ff' },
    { name: 'Betelgeuse', type: 'Red Supergiant', color: '#ff6b35' },
    { name: 'Rigel', type: 'Blue Supergiant', color: '#b8d4ff' },
    { name: 'Vega', type: 'Main Sequence', color: '#e8f0ff' },
    { name: 'Arcturus', type: 'Red Giant', color: '#ffaa44' },
    { name: 'Proxima', type: 'Red Dwarf', color: '#ff4444' },
    { name: 'Canopus', type: 'Yellow-White', color: '#fffaaa' },
    { name: 'Pollux', type: 'Orange Giant', color: '#ffbb66' },
    { name: 'Fomalhaut', type: 'Main Sequence A', color: '#ccddff' },
    { name: 'Deneb', type: 'White Supergiant', color: '#ddeeff' },
  ];

  return Array.from({ length: count }, (_, i) => {
    const namedStar = i < namedStars.length ? namedStars[i] : undefined;
    return {
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: namedStar ? 3 + Math.random() * 2 : 0.5 + Math.random() * 2,
      brightness: namedStar ? 0.8 + Math.random() * 0.2 : 0.3 + Math.random() * 0.7,
      color: namedStar ? namedStar.color : '#ffffff',
      ...(namedStar ?? {}),
    };
  });
}

export default function StarMap() {
  const [stars] = useState<StarData[]>(() => generateStars(300));
  const [hovered, setHovered] = useState<StarData | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const [selected, setSelected] = useState<StarData | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('[data-star]')) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
    setPanStart({ ...pan });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPan({
      x: panStart.x + (e.clientX - dragStart.x),
      y: panStart.y + (e.clientY - dragStart.y),
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    setZoom(z => Math.min(3, Math.max(0.5, z - e.deltaY * 0.001)));
  };

  return (
    <div className="flex h-full flex-col">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-white/10 bg-black/20 backdrop-blur-sm">
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <span>✦</span>
          <span>Interactive Star Map</span>
          <span className="text-white/30">·</span>
          <span className="text-gray-500">Drag to pan · Scroll to zoom · Click stars to inspect</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500 font-mono">zoom: {zoom.toFixed(1)}x</span>
          <button
            onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }}
            className="text-xs px-3 py-1 rounded-lg border border-white/15 text-gray-400 hover:text-white hover:border-white/30 transition-all cursor-pointer"
          >
            Reset View
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Map */}
        <div
          ref={containerRef}
          className="flex-1 relative overflow-hidden bg-black cursor-grab"
          style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
        >
          {/* Galaxy background */}
          <div
            className="absolute inset-0 opacity-20 nebula"
            style={{
              background: 'radial-gradient(ellipse 80% 60% at 30% 40%, #7c3aed44, transparent), radial-gradient(ellipse 60% 80% at 70% 60%, #0ea5e944, transparent)',
            }}
          />

          {/* Stars container */}
          <div
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: 'center center',
              width: '100%',
              height: '100%',
              position: 'absolute',
              inset: 0,
            }}
          >
            {stars.map(star => (
              <div
                key={star.id}
                data-star="true"
                className="absolute cursor-pointer star"
                style={{
                  left: `${star.x}%`,
                  top: `${star.y}%`,
                  '--twinkle-duration': `${2 + Math.random() * 4}s`,
                  '--twinkle-delay': `${Math.random() * 5}s`,
                } as React.CSSProperties}
                onMouseEnter={() => setHovered(star)}
                onMouseLeave={() => setHovered(null)}
                onClick={(e) => { e.stopPropagation(); setSelected(star); }}
              >
                <div
                  className="rounded-full transition-transform duration-150"
                  style={{
                    width: `${star.size * (star.name ? 1.5 : 1)}px`,
                    height: `${star.size * (star.name ? 1.5 : 1)}px`,
                    background: star.color,
                    opacity: star.brightness,
                    boxShadow: star.name
                      ? `0 0 ${star.size * 4}px ${star.color}, 0 0 ${star.size * 8}px ${star.color}44`
                      : undefined,
                    transform: (hovered?.id === star.id || selected?.id === star.id) ? 'scale(2.5)' : 'scale(1)',
                  }}
                />
                {star.name && hovered?.id === star.id && (
                  <div
                    className="absolute z-30 bg-gray-900/95 border border-white/20 rounded-lg px-3 py-2 text-xs whitespace-nowrap pointer-events-none"
                    style={{ bottom: '130%', left: '50%', transform: 'translateX(-50%)' }}
                  >
                    <div className="text-white font-semibold">{star.name}</div>
                    <div className="text-gray-400">{star.type}</div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Crosshair */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
            <div className="w-6 h-px bg-purple-400" />
            <div className="h-6 w-px bg-purple-400 absolute" />
          </div>

          {/* Coordinates */}
          <div className="absolute bottom-4 left-4 text-xs font-mono text-gray-600">
            RA {((-pan.x / 10).toFixed(1)).padStart(5)} · DEC {((-pan.y / 10).toFixed(1)).padStart(5)}
          </div>
        </div>

        {/* Star info panel */}
        {selected && selected.name && (
          <div className="w-64 border-l border-white/10 bg-black/40 backdrop-blur-sm p-5 slide-in-right">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-bold">{selected.name}</h3>
              <button
                onClick={() => setSelected(null)}
                className="text-gray-500 hover:text-white text-lg leading-none cursor-pointer"
              >
                ×
              </button>
            </div>
            <div
              className="w-16 h-16 rounded-full mx-auto mb-4 pulse-glow"
              style={{
                background: `radial-gradient(circle at 35% 35%, ${selected.color}, ${selected.color}66)`,
                boxShadow: `0 0 30px ${selected.color}88`,
                '--glow-color': `${selected.color}66`,
              } as React.CSSProperties}
            />
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Type</span>
                <span className="text-white">{selected.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Color</span>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ background: selected.color }} />
                  <span className="text-white font-mono text-xs">{selected.color}</span>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Brightness</span>
                <span className="text-white">{(selected.brightness * 100).toFixed(0)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Position</span>
                <span className="text-white font-mono text-xs">{selected.x.toFixed(1)}, {selected.y.toFixed(1)}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
