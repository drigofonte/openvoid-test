import type { ViewMode } from '../types';
import { monthName } from '../utils/dateUtils';

interface Props {
  currentDate: Date;
  viewMode: ViewMode;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  onViewChange: (mode: ViewMode) => void;
}

export default function Header({
  currentDate,
  viewMode,
  onPrev,
  onNext,
  onToday,
  onViewChange,
}: Props) {
  const title =
    viewMode === 'month'
      ? `${monthName(currentDate.getMonth())} ${currentDate.getFullYear()}`
      : `Week of ${currentDate.toLocaleDateString('default', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        })}`;

  return (
    <header className="app-header">
      <div className="header-left">
        <div className="app-logo">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect x="2" y="4" width="24" height="22" rx="3" fill="#6366f1" opacity="0.15"/>
            <rect x="2" y="4" width="24" height="22" rx="3" stroke="#6366f1" strokeWidth="2"/>
            <rect x="8" y="2" width="2" height="5" rx="1" fill="#6366f1"/>
            <rect x="18" y="2" width="2" height="5" rx="1" fill="#6366f1"/>
            <rect x="6" y="12" width="16" height="1.5" rx="0.75" fill="#6366f1" opacity="0.4"/>
            <rect x="6" y="16" width="8" height="1.5" rx="0.75" fill="#6366f1" opacity="0.4"/>
          </svg>
          <span className="app-title">Calendar</span>
        </div>
      </div>

      <div className="header-center">
        <button className="nav-btn" onClick={onPrev} title="Previous">‹</button>
        <button className="today-btn" onClick={onToday}>Today</button>
        <button className="nav-btn" onClick={onNext} title="Next">›</button>
        <span className="current-title">{title}</span>
      </div>

      <div className="header-right">
        <div className="view-toggle">
          <button
            className={`view-btn ${viewMode === 'month' ? 'active' : ''}`}
            onClick={() => onViewChange('month')}
          >
            Month
          </button>
          <button
            className={`view-btn ${viewMode === 'week' ? 'active' : ''}`}
            onClick={() => onViewChange('week')}
          >
            Week
          </button>
        </div>
      </div>
    </header>
  );
}
