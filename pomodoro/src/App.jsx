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

export default function App() {
  const [mode, setMode] = useState('pomodoro')
  const [secondsLeft, setSecondsLeft] = useState(MODES.pomodoro.duration)
  const [running, setRunning] = useState(false)
  const [sessions, setSessions] = useState(0)
  const intervalRef = useRef(null)
  const audioCtxRef = useRef(null)

  const getAudioCtx = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)()
    }
    return audioCtxRef.current
  }

  const beep = useCallback(() => {
    try {
      const ctx = getAudioCtx()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.type = 'sine'
      osc.frequency.setValueAtTime(880, ctx.currentTime)
      gain.gain.setValueAtTime(0.4, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8)
      osc.start(ctx.currentTime)
      osc.stop(ctx.currentTime + 0.8)
    } catch (_) {}
  }, [])

  const switchMode = useCallback((newMode) => {
    setRunning(false)
    clearInterval(intervalRef.current)
    setMode(newMode)
    setSecondsLeft(MODES[newMode].duration)
  }, [])

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft((s) => {
          if (s <= 1) {
            clearInterval(intervalRef.current)
            setRunning(false)
            beep()
            if (mode === 'pomodoro') setSessions((n) => n + 1)
            return 0
          }
          return s - 1
        })
      }, 1000)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [running, mode, beep])

  const handleReset = () => {
    setRunning(false)
    setSecondsLeft(MODES[mode].duration)
  }

  const minutes = Math.floor(secondsLeft / 60)
  const seconds = secondsLeft % 60
  const progress = 1 - secondsLeft / MODES[mode].duration

  const circumference = 2 * Math.PI * 90
  const strokeDashoffset = circumference * (1 - progress)

  return (
    <div className={`app mode-${mode}`}>
      <h1 className="title">Pomodoro Timer</h1>

      <div className="mode-buttons">
        {Object.entries(MODES).map(([key, { label }]) => (
          <button
            key={key}
            className={`mode-btn ${mode === key ? 'active' : ''}`}
            onClick={() => switchMode(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="timer-ring">
        <svg width="220" height="220" viewBox="0 0 220 220">
          <circle cx="110" cy="110" r="90" className="ring-bg" />
          <circle
            cx="110"
            cy="110"
            r="90"
            className="ring-progress"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 110 110)"
          />
        </svg>
        <div className="timer-display">
          <span className="time">{pad(minutes)}:{pad(seconds)}</span>
          <span className="mode-label">{MODES[mode].label}</span>
        </div>
      </div>

      <div className="controls">
        <button className="ctrl-btn" onClick={handleReset} title="Reset">
          &#8635;
        </button>
        <button className="ctrl-btn primary" onClick={() => setRunning((r) => !r)}>
          {running ? 'Pause' : 'Start'}
        </button>
      </div>

      <div className="sessions">
        <span>Sessions completed: <strong>{sessions}</strong></span>
      </div>
    </div>
  )
}
