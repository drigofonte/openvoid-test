import { useState, useEffect, useRef } from 'react'
import './App.css'

const MODES = {
  pomodoro: { label: 'Pomodoro', duration: 25 * 60 },
  shortBreak: { label: 'Short Break', duration: 5 * 60 },
  longBreak: { label: 'Long Break', duration: 15 * 60 },
}

export default function App() {
  const [mode, setMode] = useState('pomodoro')
  const [timeLeft, setTimeLeft] = useState(MODES.pomodoro.duration)
  const [running, setRunning] = useState(false)
  const [sessions, setSessions] = useState(0)
  const intervalRef = useRef(null)

  // Reset timer when mode changes
  useEffect(() => {
    setRunning(false)
    setTimeLeft(MODES[mode].duration)
    clearInterval(intervalRef.current)
  }, [mode])

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            clearInterval(intervalRef.current)
            setRunning(false)
            if (mode === 'pomodoro') setSessions((s) => s + 1)
            playBeep()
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

  function playBeep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.type = 'sine'
      osc.frequency.setValueAtTime(880, ctx.currentTime)
      gain.gain.setValueAtTime(0.4, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1)
      osc.start(ctx.currentTime)
      osc.stop(ctx.currentTime + 1)
    } catch (_) {}
  }

  function handleStartStop() {
    if (timeLeft === 0) {
      setTimeLeft(MODES[mode].duration)
      setRunning(true)
    } else {
      setRunning((r) => !r)
    }
  }

  function handleReset() {
    setRunning(false)
    setTimeLeft(MODES[mode].duration)
  }

  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, '0')
  const seconds = String(timeLeft % 60).padStart(2, '0')
  const progress = 1 - timeLeft / MODES[mode].duration

  return (
    <div className={`app app--${mode}`}>
      <h1 className="app__title">Pomodoro Timer</h1>

      <div className="mode-tabs">
        {Object.entries(MODES).map(([key, { label }]) => (
          <button
            key={key}
            className={`mode-tab ${mode === key ? 'mode-tab--active' : ''}`}
            onClick={() => setMode(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="timer-ring">
        <svg viewBox="0 0 220 220" className="ring-svg">
          <circle cx="110" cy="110" r="100" className="ring-bg" />
          <circle
            cx="110"
            cy="110"
            r="100"
            className="ring-fill"
            style={{
              strokeDasharray: `${2 * Math.PI * 100}`,
              strokeDashoffset: `${2 * Math.PI * 100 * (1 - progress)}`,
            }}
          />
        </svg>
        <div className="timer-display">
          <span className="timer-time">{minutes}:{seconds}</span>
          <span className="timer-label">{MODES[mode].label}</span>
        </div>
      </div>

      <div className="controls">
        <button className="btn btn--primary" onClick={handleStartStop}>
          {running ? 'Pause' : timeLeft === 0 ? 'Restart' : 'Start'}
        </button>
        <button className="btn btn--secondary" onClick={handleReset}>
          Reset
        </button>
      </div>

      <div className="sessions">
        <span>Sessions completed: <strong>{sessions}</strong></span>
      </div>
    </div>
  )
}
