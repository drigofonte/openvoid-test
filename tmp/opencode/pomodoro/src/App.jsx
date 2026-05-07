import { useState, useEffect, useRef, useCallback } from 'react'
import './App.css'

const MODES = {
  pomodoro: { label: 'Pomodoro', duration: 25 * 60 },
  shortBreak: { label: 'Short Break', duration: 5 * 60 },
  longBreak: { label: 'Long Break', duration: 15 * 60 },
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0')
  const s = (seconds % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

let nextId = 1

export default function App() {
  const [mode, setMode] = useState('pomodoro')
  const [timeLeft, setTimeLeft] = useState(MODES.pomodoro.duration)
  const [running, setRunning] = useState(false)
  const [pomodoroCount, setPomodoroCount] = useState(0)
  const intervalRef = useRef(null)
  const audioRef = useRef(null)

  // Task list state
  const [tasks, setTasks] = useState([
    { id: nextId++, title: 'Plan the day', pomodoros: 1, done: false, completed: 0 },
    { id: nextId++, title: 'Deep work session', pomodoros: 3, done: false, completed: 0 },
  ])
  const [activeTaskId, setActiveTaskId] = useState(null)
  const [newTitle, setNewTitle] = useState('')
  const [newPomodoros, setNewPomodoros] = useState(1)
  const [showForm, setShowForm] = useState(false)
  const inputRef = useRef(null)

  const resetTimer = useCallback((newMode) => {
    clearInterval(intervalRef.current)
    setRunning(false)
    setTimeLeft(MODES[newMode].duration)
  }, [])

  const switchMode = (newMode) => {
    setMode(newMode)
    resetTimer(newMode)
  }

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current)
            setRunning(false)
            audioRef.current?.play().catch(() => {})
            if (mode === 'pomodoro') {
              setPomodoroCount((c) => c + 1)
              // Increment completed pomodoros on the active task
              if (activeTaskId !== null) {
                setTasks((ts) =>
                  ts.map((t) =>
                    t.id === activeTaskId
                      ? { ...t, completed: t.completed + 1 }
                      : t
                  )
                )
              }
            }
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [running, mode, activeTaskId])

  useEffect(() => {
    document.title = `${formatTime(timeLeft)} — ${MODES[mode].label}`
  }, [timeLeft, mode])

  useEffect(() => {
    if (showForm) inputRef.current?.focus()
  }, [showForm])

  const addTask = (e) => {
    e.preventDefault()
    const title = newTitle.trim()
    if (!title) return
    setTasks((ts) => [
      ...ts,
      { id: nextId++, title, pomodoros: Math.max(1, newPomodoros), done: false, completed: 0 },
    ])
    setNewTitle('')
    setNewPomodoros(1)
    setShowForm(false)
  }

  const toggleDone = (id) => {
    setTasks((ts) => ts.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
    if (activeTaskId === id) setActiveTaskId(null)
  }

  const deleteTask = (id) => {
    setTasks((ts) => ts.filter((t) => t.id !== id))
    if (activeTaskId === id) setActiveTaskId(null)
  }

  const progress = 1 - timeLeft / MODES[mode].duration
  const radius = 90
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference * (1 - progress)

  const modeColors = {
    pomodoro: '#ef4444',
    shortBreak: '#22c55e',
    longBreak: '#3b82f6',
  }
  const color = modeColors[mode]

  const activeTask = tasks.find((t) => t.id === activeTaskId) ?? null

  return (
    <div className="app">
      <audio ref={audioRef} preload="auto" />

      <h1 className="title">Pomodoro Timer</h1>

      {/* Mode tabs */}
      <div className="mode-tabs">
        {Object.entries(MODES).map(([key, { label }]) => (
          <button
            key={key}
            className={`tab ${mode === key ? 'active' : ''}`}
            style={mode === key ? { backgroundColor: color } : {}}
            onClick={() => switchMode(key)}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Circular progress */}
      <div className="timer-container">
        <svg className="progress-ring" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r={radius} fill="none" stroke="#2a2a3e" strokeWidth="10" />
          <circle
            cx="100" cy="100" r={radius}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 100 100)"
            style={{ transition: 'stroke-dashoffset 0.6s ease, stroke 0.3s ease' }}
          />
        </svg>
        <div className="time-display" style={{ color }}>
          {formatTime(timeLeft)}
        </div>
      </div>

      {/* Active task badge */}
      {activeTask && (
        <div className="active-task-badge" style={{ borderColor: color }}>
          <span className="active-task-icon" style={{ color }}>▶</span>
          <span className="active-task-title">{activeTask.title}</span>
        </div>
      )}

      {/* Controls */}
      <div className="controls">
        <button className="btn-control reset" onClick={() => resetTimer(mode)} title="Reset">↺</button>
        <button
          className="btn-control play"
          style={{ backgroundColor: color }}
          onClick={() => setRunning((r) => !r)}
        >
          {running ? '⏸' : '▶'}
        </button>
        <button
          className="btn-control skip"
          onClick={() => {
            const next = mode === 'pomodoro'
              ? (pomodoroCount > 0 && pomodoroCount % 4 === 3 ? 'longBreak' : 'shortBreak')
              : 'pomodoro'
            switchMode(next)
          }}
          title="Skip"
        >
          ⏭
        </button>
      </div>

      {/* Session dots */}
      <div className="session-info">
        <span>Sessions completed: {pomodoroCount}</span>
        <div className="dots">
          {Array.from({ length: Math.max(pomodoroCount, 4) }).map((_, i) => (
            <span
              key={i}
              className={`dot ${i < pomodoroCount ? 'filled' : ''}`}
              style={i < pomodoroCount ? { backgroundColor: color } : {}}
            />
          ))}
        </div>
      </div>

      <p className="mode-label" style={{ color }}>
        {running
          ? `${MODES[mode].label} in progress...`
          : timeLeft === 0
          ? 'Time is up!'
          : `Ready to start ${MODES[mode].label}`}
      </p>

      {/* ── Task List ── */}
      <div className="task-section">
        <div className="task-header">
          <h2 className="task-heading">Tasks</h2>
          <button
            className="btn-add-task"
            style={{ color }}
            onClick={() => setShowForm((v) => !v)}
            title="Add task"
          >
            {showForm ? '✕' : '+ Add task'}
          </button>
        </div>

        {showForm && (
          <form className="task-form" onSubmit={addTask}>
            <input
              ref={inputRef}
              className="task-input"
              placeholder="What are you working on?"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
            <div className="task-form-row">
              <label className="pomo-label">
                Pomodoros:
                <input
                  type="number"
                  className="pomo-input"
                  min={1}
                  max={20}
                  value={newPomodoros}
                  onChange={(e) => setNewPomodoros(Number(e.target.value))}
                />
              </label>
              <button
                type="submit"
                className="btn-save-task"
                style={{ backgroundColor: color }}
                disabled={!newTitle.trim()}
              >
                Save
              </button>
            </div>
          </form>
        )}

        <ul className="task-list">
          {tasks.length === 0 && (
            <li className="task-empty">No tasks yet. Add one above.</li>
          )}
          {tasks.map((task) => {
            const isActive = task.id === activeTaskId
            return (
              <li
                key={task.id}
                className={`task-item ${task.done ? 'done' : ''} ${isActive ? 'active' : ''}`}
                style={isActive ? { borderLeftColor: color } : {}}
              >
                {/* Checkbox */}
                <button
                  className={`task-check ${task.done ? 'checked' : ''}`}
                  style={task.done ? { backgroundColor: color, borderColor: color } : {}}
                  onClick={() => toggleDone(task.id)}
                  title={task.done ? 'Mark incomplete' : 'Mark complete'}
                >
                  {task.done && '✓'}
                </button>

                {/* Title & pomodoro count */}
                <div
                  className="task-body"
                  onClick={() => !task.done && setActiveTaskId(isActive ? null : task.id)}
                >
                  <span className="task-title">{task.title}</span>
                  <span className="task-pomo-count">
                    {Array.from({ length: task.pomodoros }).map((_, i) => (
                      <span
                        key={i}
                        className="pomo-pip"
                        style={i < task.completed ? { backgroundColor: color } : {}}
                      />
                    ))}
                    <span className="pomo-text">{task.completed}/{task.pomodoros}</span>
                  </span>
                </div>

                {/* Delete */}
                <button
                  className="task-delete"
                  onClick={() => deleteTask(task.id)}
                  title="Delete task"
                >
                  ✕
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
