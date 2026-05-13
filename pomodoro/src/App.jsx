import { useState, useEffect, useRef, useCallback } from 'react'
import './App.css'

const MODES = {
  pomodoro: { label: 'Pomodoro', duration: 25 * 60 },
  short: { label: 'Short Break', duration: 5 * 60 },
  long: { label: 'Long Break', duration: 15 * 60 },
}

function formatTime(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0')
  const s = String(seconds % 60).padStart(2, '0')
  return `${m}:${s}`
}

export default function App() {
  const [mode, setMode] = useState('pomodoro')
  const [timeLeft, setTimeLeft] = useState(MODES.pomodoro.duration)
  const [running, setRunning] = useState(false)
  const [sessions, setSessions] = useState(0)
  const intervalRef = useRef(null)

  const reset = useCallback((newMode) => {
    clearInterval(intervalRef.current)
    setRunning(false)
    setTimeLeft(MODES[newMode || mode].duration)
  }, [mode])

  const switchMode = (newMode) => {
    setMode(newMode)
    clearInterval(intervalRef.current)
    setRunning(false)
    setTimeLeft(MODES[newMode].duration)
  }

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            clearInterval(intervalRef.current)
            setRunning(false)
            if (mode === 'pomodoro') setSessions((s) => s + 1)
            return 0
          }
          return t - 1
        })
      }, 1000)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [running, mode])

  const progress = 1 - timeLeft / MODES[mode].duration
  const circumference = 2 * Math.PI * 90
  const dashOffset = circumference * (1 - progress)

  useEffect(() => {
    document.title = `${formatTime(timeLeft)} — Pomodoro`
  }, [timeLeft])

  return (
    <div className="app">
      <header>
        <h1>Pomodoro</h1>
        <div className="sessions">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className={`dot ${i < sessions % 4 ? 'filled' : ''}`} />
          ))}
          <span className="session-count">{sessions} session{sessions !== 1 ? 's' : ''}</span>
        </div>
      </header>

      <nav className="mode-tabs">
        {Object.entries(MODES).map(([key, { label }]) => (
          <button
            key={key}
            className={`tab ${mode === key ? 'active' : ''}`}
            onClick={() => switchMode(key)}
          >
            {label}
          </button>
        ))}
      </nav>

      <div className="timer-ring">
        <svg viewBox="0 0 200 200" width="220" height="220">
          <circle cx="100" cy="100" r="90" className="ring-bg" />
          <circle
            cx="100" cy="100" r="90"
            className="ring-progress"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            transform="rotate(-90 100 100)"
          />
        </svg>
        <div className="timer-display">
          <span className="time">{formatTime(timeLeft)}</span>
          <span className="mode-label">{MODES[mode].label}</span>
        </div>
      </div>

      <div className="controls">
        <button className="btn-secondary" onClick={() => reset()}>
          Reset
        </button>
        <button className="btn-primary" onClick={() => setRunning((r) => !r)}>
          {running ? 'Pause' : timeLeft === MODES[mode].duration ? 'Start' : 'Resume'}
        </button>
      </div>
    </div>
  )
}
