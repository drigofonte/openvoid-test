import { useState, useEffect, useRef, useCallback } from 'react'
import './App.css'

const MODES = {
  pomodoro: { label: 'Pomodoro', duration: 25 * 60 },
  short: { label: 'Short Break', duration: 5 * 60 },
  long: { label: 'Long Break', duration: 15 * 60 },
}

function pad(n) {
  return String(n).padStart(2, '0')
}

function formatTime(seconds) {
  return `${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}`
}

export default function App() {
  const [mode, setMode] = useState('pomodoro')
  const [timeLeft, setTimeLeft] = useState(MODES.pomodoro.duration)
  const [running, setRunning] = useState(false)
  const [sessions, setSessions] = useState(0)
  const intervalRef = useRef(null)
  const audioCtxRef = useRef(null)

  const totalDuration = MODES[mode].duration
  const progress = 1 - timeLeft / totalDuration

  const playBeep = useCallback(() => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)()
      }
      const ctx = audioCtxRef.current
      const oscillator = ctx.createOscillator()
      const gainNode = ctx.createGain()
      oscillator.connect(gainNode)
      gainNode.connect(ctx.destination)
      oscillator.type = 'sine'
      oscillator.frequency.setValueAtTime(880, ctx.currentTime)
      gainNode.gain.setValueAtTime(0.4, ctx.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8)
      oscillator.start(ctx.currentTime)
      oscillator.stop(ctx.currentTime + 0.8)
    } catch (_) {}
  }, [])

  const stop = useCallback(() => {
    clearInterval(intervalRef.current)
    setRunning(false)
  }, [])

  const reset = useCallback(() => {
    stop()
    setTimeLeft(MODES[mode].duration)
  }, [stop, mode])

  const switchMode = useCallback((m) => {
    stop()
    setMode(m)
    setTimeLeft(MODES[m].duration)
  }, [stop])

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current)
            setRunning(false)
            playBeep()
            if (mode === 'pomodoro') setSessions((s) => s + 1)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(intervalRef.current)
  }, [running, mode, playBeep])

  useEffect(() => {
    document.title = `${formatTime(timeLeft)} — ${MODES[mode].label}`
  }, [timeLeft, mode])

  const circumference = 2 * Math.PI * 90
  const dashOffset = circumference * (1 - progress)

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <span className="logo-icon">🍅</span>
          <span className="logo-text">Pomodoro</span>
        </div>
        <div className="session-badge">
          <span className="session-count">{sessions}</span>
          <span className="session-label">sessions</span>
        </div>
      </header>

      <main className="main">
        <div className="mode-tabs">
          {Object.entries(MODES).map(([key, val]) => (
            <button
              key={key}
              className={`mode-tab ${mode === key ? 'active' : ''}`}
              onClick={() => switchMode(key)}
            >
              {val.label}
            </button>
          ))}
        </div>

        <div className="timer-card">
          <div className="ring-container">
            <svg className="ring" viewBox="0 0 200 200">
              <circle
                className="ring-bg"
                cx="100" cy="100" r="90"
                fill="none"
                strokeWidth="10"
              />
              <circle
                className="ring-progress"
                cx="100" cy="100" r="90"
                fill="none"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                transform="rotate(-90 100 100)"
                style={{ transition: running ? 'stroke-dashoffset 1s linear' : 'none' }}
              />
            </svg>
            <div className="timer-display">
              <span className="time">{formatTime(timeLeft)}</span>
              <span className="mode-label">{MODES[mode].label}</span>
            </div>
          </div>

          <div className="controls">
            <button className="btn btn-ghost" onClick={reset} title="Reset">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
                <path d="M3 3v5h5"/>
              </svg>
            </button>

            <button
              className={`btn btn-primary ${running ? 'btn-pause' : 'btn-play'}`}
              onClick={() => setRunning((r) => !r)}
            >
              {running ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="6" y="4" width="4" height="16" rx="1"/>
                  <rect x="14" y="4" width="4" height="16" rx="1"/>
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="5,3 19,12 5,21"/>
                </svg>
              )}
              {running ? 'Pause' : timeLeft === MODES[mode].duration ? 'Start' : 'Resume'}
            </button>

            <button className="btn btn-ghost" onClick={() => switchMode(mode === 'pomodoro' ? 'short' : 'pomodoro')} title="Skip">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="5 4 15 12 5 20 5 4"/>
                <line x1="19" y1="5" x2="19" y2="19"/>
              </svg>
            </button>
          </div>
        </div>

        <div className="dots">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className={`dot ${i < sessions % 4 || (sessions % 4 === 0 && sessions > 0 && i === 3) ? 'filled' : ''}`} />
          ))}
        </div>
        <p className="dots-label">Every 4 pomodoros = long break</p>
      </main>
    </div>
  )
}
