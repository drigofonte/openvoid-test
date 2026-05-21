import { useState, useEffect, useRef } from 'react'
import './App.css'

// ── Types ──────────────────────────────────────────────────────────────────
type Mode = 'focus' | 'short' | 'long'

interface ModeConfig {
  label: string
  duration: number // seconds
  accent: string   // CSS var string for foreground / ring
  bg: string       // CSS var string for card background
}

// Keep these outside the component — they never change
const MODES: Record<Mode, ModeConfig> = {
  focus: {
    label: 'Focus',
    duration: 25 * 60,
    accent: 'var(--zc-blue-zurich)',
    bg:     'var(--zc-blue-100)',
  },
  short: {
    label: 'Short Break',
    duration: 5 * 60,
    accent: 'var(--zc-moss-600)',
    bg:     'var(--zc-moss-100)',
  },
  long: {
    label: 'Long Break',
    duration: 15 * 60,
    accent: 'var(--zc-amber-600)',
    bg:     'var(--zc-amber-100)',
  },
}

const TOTAL_SESSIONS = 4

// Ring geometry constants — fixed, no need to recalculate each render
const RING_SIZE   = 260
const RING_STROKE = 10
const RING_R      = (RING_SIZE - RING_STROKE) / 2
const RING_CIRC   = 2 * Math.PI * RING_R

// ── Helpers ────────────────────────────────────────────────────────────────
function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0')
  const s = (seconds % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

// ── Ring ───────────────────────────────────────────────────────────────────
function Ring({ progress, accent, flash }: { progress: number; accent: string; flash: boolean }) {
  const offset = RING_CIRC * (1 - progress)
  return (
    <svg
      width={RING_SIZE}
      height={RING_SIZE}
      viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
      className={`pomo-ring${flash ? ' pomo-ring--flash' : ''}`}
      aria-hidden="true"
    >
      <circle
        cx={RING_SIZE / 2} cy={RING_SIZE / 2} r={RING_R}
        fill="none" stroke="var(--zg-6)" strokeWidth={RING_STROKE}
      />
      <circle
        cx={RING_SIZE / 2} cy={RING_SIZE / 2} r={RING_R}
        fill="none"
        stroke={accent}
        strokeWidth={RING_STROKE}
        strokeLinecap="round"
        strokeDasharray={RING_CIRC}
        strokeDashoffset={offset}
        transform={`rotate(-90 ${RING_SIZE / 2} ${RING_SIZE / 2})`}
        className="pomo-ring-progress"
      />
    </svg>
  )
}

// ── Session dots ───────────────────────────────────────────────────────────
function SessionDots({ completed, accent }: { completed: number; accent: string }) {
  return (
    <div className="pomo-dots" aria-hidden="true">
      {Array.from({ length: TOTAL_SESSIONS }).map((_, i) => (
        <span
          key={i}
          className="pomo-dot"
          style={i < completed ? { background: accent, borderColor: accent } as React.CSSProperties : undefined}
        />
      ))}
    </div>
  )
}

// ── Main App ───────────────────────────────────────────────────────────────
export default function App() {
  const [mode, setMode]               = useState<Mode>('focus')
  const [timeLeft, setTimeLeft]       = useState(MODES.focus.duration)
  const [running, setRunning]         = useState(false)
  const [sessions, setSessions]       = useState(0)
  const [completed, setCompleted]     = useState(false) // true for one tick after timer hits 0
  const [announcement, setAnnouncement] = useState('')

  // Use a ref for the interval so we can clear it imperatively without
  // causing re-renders or stale-closure issues inside callbacks.
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // Store mode in a ref so the interval callback can read the current value
  // without needing mode in its dependency array.
  const modeRef = useRef<Mode>(mode)
  modeRef.current = mode

  const cfg = MODES[mode]

  // ── Central "tick complete" handler ───────────────────────────
  // Extracted so both the interval and the skip button use the same path.
  function handleComplete() {
    if (intervalRef.current) clearInterval(intervalRef.current)
    setRunning(false)
    setTimeLeft(0)
    setCompleted(true)
    if (modeRef.current === 'focus') {
      setSessions(s => {
        const next = s + 1
        setAnnouncement(
          next >= TOTAL_SESSIONS
            ? "Focus session complete! You've finished all 4 sessions - take a long break."
            : `Focus session complete! ${next} of ${TOTAL_SESSIONS} done.`
        )
        return Math.min(next, TOTAL_SESSIONS)
      })
    } else {
      setAnnouncement(`${MODES[modeRef.current].label} complete! Ready to focus?`)
    }
    // Clear the flash state after animation finishes
    setTimeout(() => setCompleted(false), 1200)
  }

  // ── Interval ──────────────────────────────────────────────────
  useEffect(() => {
    if (!running) {
      if (intervalRef.current) clearInterval(intervalRef.current)
      return
    }
    intervalRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          // Can't call handleComplete here (side-effect in updater);
          // schedule it as a microtask instead.
          Promise.resolve().then(handleComplete)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [running]) // eslint-disable-line react-hooks/exhaustive-deps

  // ── Mode change ────────────────────────────────────────────────
  function handleModeChange(m: Mode) {
    if (intervalRef.current) clearInterval(intervalRef.current)
    setMode(m)
    setRunning(false)
    setTimeLeft(MODES[m].duration)
    setCompleted(false)
    setAnnouncement('')
  }

  // ── Start / Pause ──────────────────────────────────────────────
  function handleStartPause() {
    if (timeLeft === 0) {
      // Timer ended — pressing button resets to allow restart
      setTimeLeft(MODES[mode].duration)
      setRunning(true)
      setCompleted(false)
      setAnnouncement('')
      return
    }
    setRunning(r => !r)
  }

  // ── Reset ──────────────────────────────────────────────────────
  function handleReset() {
    if (intervalRef.current) clearInterval(intervalRef.current)
    setRunning(false)
    setTimeLeft(MODES[mode].duration)
    setCompleted(false)
    setAnnouncement('')
  }

  // ── Skip ───────────────────────────────────────────────────────
  function handleSkip() {
    handleComplete()
  }

  // ── Reset sessions only (don't touch the timer) ────────────────
  function handleResetSessions() {
    setSessions(0)
    setAnnouncement('Session count reset.')
  }

  // ── Document title ─────────────────────────────────────────────
  useEffect(() => {
    if (running) {
      document.title = `${formatTime(timeLeft)} — ${cfg.label} | Pomodoro`
    } else if (timeLeft < MODES[mode].duration && timeLeft > 0) {
      document.title = `⏸ ${formatTime(timeLeft)} — ${cfg.label} | Pomodoro`
    } else {
      document.title = 'Pomodoro'
    }
  }, [timeLeft, running, cfg.label, mode])

  // ── Derived ────────────────────────────────────────────────────
  const progress    = timeLeft / MODES[mode].duration
  const isFinished  = timeLeft === 0
  const startLabel  = isFinished ? 'Restart' : timeLeft < MODES[mode].duration ? 'Resume' : 'Start'

  return (
    <div className="pomo-root">
      {/* Hidden live region for screen-reader announcements */}
      <div
        role="status"
        aria-live="assertive"
        aria-atomic="true"
        className="pomo-sr-only"
      >
        {announcement}
      </div>

      {/* ── Header ──────────────────────────────────────── */}
      <header className="pomo-header">
        <div className="pomo-logo">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <circle cx="14" cy="14" r="13" stroke="var(--zc-blue-zurich)" strokeWidth="2"/>
            <circle cx="14" cy="14" r="8"  fill="var(--zc-blue-zurich)" opacity="0.15"/>
            <line x1="14" y1="6"  x2="14" y2="14" stroke="var(--zc-blue-zurich)" strokeWidth="2" strokeLinecap="round"/>
            <line x1="14" y1="14" x2="19" y2="17" stroke="var(--zc-blue-zurich)" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <span className="pomo-logo-text">Pomodoro</span>
        </div>
        <span className="pomo-zds-badge">Zurich Design System</span>
      </header>

      {/* ── Mode tabs ──────────────────────────────────── */}
      <nav className="pomo-tabs" role="tablist" aria-label="Timer mode">
        {(Object.entries(MODES) as [Mode, ModeConfig][]).map(([key, m]) => (
          <button
            key={key}
            role="tab"
            aria-selected={mode === key}
            className={`pomo-tab${mode === key ? ' pomo-tab--active' : ''}`}
            style={mode === key ? { '--tab-accent': m.accent } as React.CSSProperties : undefined}
            onClick={() => handleModeChange(key)}
          >
            {m.label}
          </button>
        ))}
      </nav>

      {/* ── Timer card ─────────────────────────────────── */}
      <main
        className={`pomo-card${isFinished ? ' pomo-card--finished' : ''}`}
        style={{ '--card-bg': cfg.bg, '--card-accent': cfg.accent } as React.CSSProperties}
      >

        {/* Completion banner */}
        {isFinished && (
          <div className="pomo-banner" role="alert">
            {mode === 'focus' ? '🎯 Session complete!' : '✅ Break complete!'}
          </div>
        )}

        {/* Ring + time */}
        <div className="pomo-timer-wrap">
          <Ring progress={progress} accent={cfg.accent} flash={completed} />
          <div className="pomo-time-display">
            <span
              className="pomo-time"
              aria-live="polite"
              aria-label={`${formatTime(timeLeft)} remaining`}
            >
              {formatTime(timeLeft)}
            </span>
            <span className="pomo-mode-label">
              {cfg.label}
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="pomo-controls">
          <button
            className="z-btn z-btn--round z-btn--secondary pomo-icon-btn"
            onClick={handleReset}
            aria-label="Reset timer"
            title="Reset"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="1 4 1 10 7 10"/>
              <path d="M3.51 15a9 9 0 1 0 .49-4.5"/>
            </svg>
          </button>

          <button
            className="z-btn z-btn--l pomo-main-btn"
            onClick={handleStartPause}
            aria-label={running ? 'Pause timer' : `${startLabel} timer`}
          >
            {running ? (
              <>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <rect x="6"  y="4" width="4" height="16" rx="1"/>
                  <rect x="14" y="4" width="4" height="16" rx="1"/>
                </svg>
                Pause
              </>
            ) : (
              <>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="5 3 19 12 5 21 5 3"/>
                </svg>
                {startLabel}
              </>
            )}
          </button>

          <button
            className="z-btn z-btn--round z-btn--secondary pomo-icon-btn"
            onClick={handleSkip}
            aria-label="Skip to end"
            title="Skip"
            disabled={isFinished}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="5 4 15 12 5 20 5 4"/>
              <line x1="19" y1="5" x2="19" y2="19"/>
            </svg>
          </button>
        </div>

        {/* Session tracker */}
        <div className="pomo-sessions">
          <SessionDots completed={sessions} accent={cfg.accent} />
          <div className="pomo-sessions-row">
            <span
              className="pomo-sessions-count"
              role="status"
              aria-label={`${sessions} of ${TOTAL_SESSIONS} sessions completed`}
            >
              {sessions} / {TOTAL_SESSIONS} sessions
            </span>
            <button
              className="pomo-sessions-reset"
              onClick={handleResetSessions}
              aria-label="Reset session count"
            >
              Reset
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
