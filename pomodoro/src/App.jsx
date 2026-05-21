import { useState, useEffect, useRef, useCallback } from 'react'
import './App.css'

const DEFAULT_DURATIONS = {
  pomodoro: 25,
  short: 5,
  long: 15,
}

const MODE_META = {
  pomodoro: { label: 'Pomodoro', color: '#e05c5c' },
  short:    { label: 'Short Break', color: '#4caf82' },
  long:     { label: 'Long Break', color: '#4a90d9' },
}

function formatTime(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0')
  const s = String(seconds % 60).padStart(2, '0')
  return `${m}:${s}`
}

function formatTimestamp(date) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

const RING_R = 90
const CIRCUMFERENCE = 2 * Math.PI * RING_R

export default function App() {
  // Durations in minutes (editable)
  const [durations, setDurations] = useState(DEFAULT_DURATIONS)

  // Timer state
  const [mode, setMode]           = useState('pomodoro')
  const [timeLeft, setTimeLeft]   = useState(durations.pomodoro * 60)
  const [running, setRunning]     = useState(false)

  // Session tracking
  const [completedPomodoros, setCompletedPomodoros] = useState(0)
  const [history, setHistory]     = useState([])

  // Task label
  const [taskLabel, setTaskLabel] = useState('')
  const [editingTask, setEditingTask] = useState(false)
  const taskInputRef = useRef(null)

  // UI state
  const [muted, setMuted]         = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [settingsDraft, setSettingsDraft] = useState(DEFAULT_DURATIONS)

  // Refs
  const intervalRef  = useRef(null)
  const audioCtxRef  = useRef(null)

  const totalTime = durations[mode] * 60
  const progress  = timeLeft / totalTime   // 0–1

  // ── Audio ────────────────────────────────────────────────────────────────
  const playBeep = useCallback(() => {
    if (muted) return
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    if (!audioCtxRef.current) audioCtxRef.current = new AC()
    const ctx  = audioCtxRef.current
    const play = (freq, start, dur) => {
      const osc  = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, ctx.currentTime + start)
      gain.gain.setValueAtTime(0.25, ctx.currentTime + start)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + dur)
      osc.start(ctx.currentTime + start)
      osc.stop(ctx.currentTime + start + dur + 0.05)
    }
    play(880, 0,    0.12)
    play(988, 0.15, 0.12)
    play(1320, 0.3, 0.35)
  }, [muted])

  // ── Mode switching ────────────────────────────────────────────────────────
  const switchMode = useCallback((newMode, newDurations) => {
    const d = newDurations ?? durations
    setRunning(false)
    clearInterval(intervalRef.current)
    setMode(newMode)
    setTimeLeft(d[newMode] * 60)
  }, [durations])

  // ── Completion handler ────────────────────────────────────────────────────
  const handleComplete = useCallback(() => {
    setRunning(false)
    clearInterval(intervalRef.current)
    playBeep()

    setHistory(h => [{
      type: mode,
      label: taskLabel || MODE_META[mode].label,
      time: new Date(),
    }, ...h])

    if (mode === 'pomodoro') {
      setCompletedPomodoros(prev => {
        const next = prev + 1
        switchMode(next % 4 === 0 ? 'long' : 'short')
        return next
      })
    } else {
      switchMode('pomodoro')
    }
  }, [mode, taskLabel, playBeep, switchMode])

  // ── Interval tick ─────────────────────────────────────────────────────────
  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) {
            handleComplete()
            return 0
          }
          return t - 1
        })
      }, 1000)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [running, handleComplete])

  // ── Document title ────────────────────────────────────────────────────────
  useEffect(() => {
    const label = taskLabel ? `${taskLabel} — ` : ''
    document.title = `${formatTime(timeLeft)} ${label}| ${MODE_META[mode].label}`
  }, [timeLeft, mode, taskLabel])

  // ── Focus task input when editing ─────────────────────────────────────────
  useEffect(() => {
    if (editingTask) taskInputRef.current?.focus()
  }, [editingTask])

  // ── Handlers ──────────────────────────────────────────────────────────────
  const handleStartStop = () => setRunning(r => !r)

  const handleReset = () => {
    setRunning(false)
    clearInterval(intervalRef.current)
    setTimeLeft(durations[mode] * 60)
  }

  const openSettings = () => {
    setSettingsDraft({ ...durations })
    setShowSettings(true)
  }

  const applySettings = () => {
    const parsed = {
      pomodoro: Math.max(1, Math.min(99, Number(settingsDraft.pomodoro) || 25)),
      short:    Math.max(1, Math.min(99, Number(settingsDraft.short)    || 5)),
      long:     Math.max(1, Math.min(99, Number(settingsDraft.long)     || 15)),
    }
    setDurations(parsed)
    setShowSettings(false)
    // reset timer to new duration
    setRunning(false)
    clearInterval(intervalRef.current)
    setTimeLeft(parsed[mode] * 60)
  }

  // ── Derived visual values ─────────────────────────────────────────────────
  const { color } = MODE_META[mode]
  const strokeDashoffset = CIRCUMFERENCE * (1 - progress)

  // Group completed pomodoros into sets of 4
  const dotGroups = []
  for (let i = 0; i < Math.max(completedPomodoros, 1); i += 4) {
    dotGroups.push(Math.min(4, Math.max(completedPomodoros, 1) - i))
  }

  return (
    <div className="app" style={{ '--accent': color }}>

      {/* ── Top bar ── */}
      <header className="topbar">
        <span className="logo">Pomodoro</span>
        <div className="topbar-actions">
          <button
            className={`icon-btn ${muted ? 'muted' : ''}`}
            onClick={() => setMuted(m => !m)}
            title={muted ? 'Unmute' : 'Mute'}
            aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
          >
            {muted ? '🔇' : '🔔'}
          </button>
          <button
            className="icon-btn"
            onClick={openSettings}
            title="Settings"
            aria-label="Settings"
          >
            ⚙
          </button>
        </div>
      </header>

      {/* ── Mode tabs ── */}
      <nav className="mode-nav">
        {Object.entries(MODE_META).map(([key, { label }]) => (
          <button
            key={key}
            className={`mode-btn ${mode === key ? 'active' : ''}`}
            onClick={() => switchMode(key)}
          >
            {label}
          </button>
        ))}
      </nav>

      {/* ── Task label ── */}
      <div className="task-row">
        {editingTask ? (
          <input
            ref={taskInputRef}
            className="task-input"
            value={taskLabel}
            placeholder="What are you working on?"
            maxLength={60}
            onChange={e => setTaskLabel(e.target.value)}
            onBlur={() => setEditingTask(false)}
            onKeyDown={e => { if (e.key === 'Enter' || e.key === 'Escape') setEditingTask(false) }}
          />
        ) : (
          <button
            className="task-label-btn"
            onClick={() => setEditingTask(true)}
            title="Set task name"
          >
            {taskLabel || '+ Add task name'}
          </button>
        )}
      </div>

      {/* ── Ring timer ── */}
      <main className="timer-area">
        <svg
          className={`ring ${running ? 'ring--running' : ''}`}
          viewBox="0 0 200 200"
          width="240"
          height="240"
        >
          {/* Glow filter */}
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <circle cx="100" cy="100" r={RING_R} className="ring-bg" />
          <circle
            cx="100"
            cy="100"
            r={RING_R}
            className="ring-fg"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={strokeDashoffset}
            style={{ stroke: color, filter: running ? 'url(#glow)' : 'none' }}
          />
        </svg>

        <div className="time-display">
          <span className="time">{formatTime(timeLeft)}</span>
          <span className="mode-label">{MODE_META[mode].label}</span>
        </div>
      </main>

      {/* ── Controls ── */}
      <div className="controls">
        <button className="btn btn-primary" onClick={handleStartStop}>
          {running ? 'Pause' : timeLeft < totalTime ? 'Resume' : 'Start'}
        </button>
        <button className="btn btn-secondary" onClick={handleReset} title="Reset timer">
          ↺ Reset
        </button>
      </div>

      {/* ── Pomodoro dots ── */}
      <div className="dot-groups">
        {dotGroups.map((count, gi) => (
          <div key={gi} className="dot-group">
            {Array.from({ length: count }).map((_, di) => {
              const overall = gi * 4 + di
              return (
                <span
                  key={di}
                  className="dot"
                  style={{ background: overall < completedPomodoros ? color : 'var(--dot-empty)' }}
                  title={`Pomodoro ${overall + 1}`}
                />
              )
            })}
          </div>
        ))}
      </div>

      {/* ── History ── */}
      {history.length > 0 && (
        <section className="history">
          <h2 className="history-title">Session log</h2>
          <ul className="history-list">
            {history.map((item, i) => (
              <li key={i} className="history-item">
                <span
                  className="history-badge"
                  style={{ background: MODE_META[item.type].color }}
                >
                  {item.type === 'pomodoro' ? '🍅' : item.type === 'short' ? '☕' : '🛌'}
                </span>
                <span className="history-label">{item.label}</span>
                <span className="history-time">{formatTimestamp(item.time)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ── Settings modal ── */}
      {showSettings && (
        <div className="modal-backdrop" onClick={() => setShowSettings(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2 className="modal-title">Timer Settings</h2>
            <p className="modal-subtitle">Durations in minutes</p>
            {[
              { key: 'pomodoro', label: 'Pomodoro' },
              { key: 'short',    label: 'Short Break' },
              { key: 'long',     label: 'Long Break' },
            ].map(({ key, label }) => (
              <div key={key} className="setting-row">
                <label className="setting-label">{label}</label>
                <input
                  type="number"
                  className="setting-input"
                  min="1"
                  max="99"
                  value={settingsDraft[key]}
                  onChange={e => setSettingsDraft(d => ({ ...d, [key]: e.target.value }))}
                />
              </div>
            ))}
            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={() => setShowSettings(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={applySettings}>Apply</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
