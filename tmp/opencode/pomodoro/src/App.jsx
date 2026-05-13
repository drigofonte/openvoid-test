import { useState, useEffect, useCallback, useRef } from 'react'
import './App.css'

const MODES = {
  work: { label: 'Focus', duration: 25 * 60, color: '#e74c3c' },
  short: { label: 'Short Break', duration: 5 * 60, color: '#27ae60' },
  long: { label: 'Long Break', duration: 15 * 60, color: '#2980b9' },
}

function formatTime(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0')
  const s = String(seconds % 60).padStart(2, '0')
  return `${m}:${s}`
}

export default function App() {
  const [mode, setMode] = useState('work')
  const [timeLeft, setTimeLeft] = useState(MODES.work.duration)
  const [running, setRunning] = useState(false)
  const [sessions, setSessions] = useState(0)
  const intervalRef = useRef(null)

  const currentMode = MODES[mode]

  const reset = useCallback((newMode) => {
    clearInterval(intervalRef.current)
    setRunning(false)
    setMode(newMode)
    setTimeLeft(MODES[newMode].duration)
  }, [])

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current)
            setRunning(false)
            if (mode === 'work') setSessions((s) => s + 1)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [running, mode])

  useEffect(() => {
    document.title = `${formatTime(timeLeft)} — ${currentMode.label}`
  }, [timeLeft, currentMode.label])

  const progress = 1 - timeLeft / currentMode.duration
  const radius = 110
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference * (1 - progress)

  return (
    <div className="app">
      <h1 className="title">Pomodoro</h1>

      <div className="mode-tabs">
        {Object.entries(MODES).map(([key, val]) => (
          <button
            key={key}
            className={`mode-btn ${mode === key ? 'active' : ''}`}
            style={mode === key ? { '--accent': val.color } : {}}
            onClick={() => reset(key)}
          >
            {val.label}
          </button>
        ))}
      </div>

      <div className="timer-wrapper">
        <svg className="ring" viewBox="0 0 260 260">
          <circle
            cx="130" cy="130" r={radius}
            fill="none"
            stroke="#e8e8e8"
            strokeWidth="10"
          />
          <circle
            cx="130" cy="130" r={radius}
            fill="none"
            stroke={currentMode.color}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 130 130)"
            style={{ transition: 'stroke-dashoffset 0.5s linear, stroke 0.4s' }}
          />
        </svg>
        <div className="timer-display">
          <span className="time">{formatTime(timeLeft)}</span>
          <span className="mode-label">{currentMode.label}</span>
        </div>
      </div>

      <div className="controls">
        <button
          className="ctrl-btn secondary"
          onClick={() => reset(mode)}
          title="Reset"
        >
          ↺
        </button>
        <button
          className="ctrl-btn primary"
          style={{ '--accent': currentMode.color }}
          onClick={() => setRunning((r) => !r)}
        >
          {running ? 'Pause' : timeLeft === currentMode.duration ? 'Start' : 'Resume'}
        </button>
        <button
          className="ctrl-btn secondary"
          onClick={() => reset(mode === 'work' ? (sessions > 0 && sessions % 4 === 0 ? 'long' : 'short') : 'work')}
          title="Skip"
        >
          ⏭
        </button>
      </div>

      <div className="sessions">
        <span className="sessions-label">Sessions completed</span>
        <div className="dots">
          {Array.from({ length: Math.max(sessions, 4) }, (_, i) => (
            <span key={i} className={`dot ${i < sessions ? 'filled' : ''}`} />
          ))}
        </div>
      </div>
    </div>
  )
}
