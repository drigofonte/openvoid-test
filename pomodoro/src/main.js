import './style.css'

// ── Config ──────────────────────────────────────────────────────────────────
const MODES = {
  work:  { label: 'Focus',       duration: 25 * 60, color: '#e74c3c', bg: 'var(--clr-bg-work)'  },
  short: { label: 'Short Break', duration:  5 * 60, color: '#27ae60', bg: 'var(--clr-bg-short)' },
  long:  { label: 'Long Break',  duration: 15 * 60, color: '#2980b9', bg: 'var(--clr-bg-long)'  },
}

// After 4 work sessions → long break, else short break
const WORK_SESSIONS_BEFORE_LONG = 4

// ── State ────────────────────────────────────────────────────────────────────
let state = {
  mode: 'work',
  remaining: MODES.work.duration,
  running: false,
  workSessions: 0,
  totalPomodoros: 0,
  intervalId: null,
}

// ── DOM ───────────────────────────────────────────────────────────────────────
const RADIUS = 96
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

document.querySelector('#app').innerHTML = `
  <div class="tabs">
    <button class="tab-btn active" data-mode="work">Focus</button>
    <button class="tab-btn" data-mode="short">Short Break</button>
    <button class="tab-btn" data-mode="long">Long Break</button>
  </div>

  <div class="timer-card">
    <div class="mode-label" id="mode-label">Focus</div>

    <div class="ring-wrapper">
      <svg class="ring-svg" viewBox="0 0 220 220">
        <circle class="ring-bg" cx="110" cy="110" r="${RADIUS}" />
        <circle class="ring-progress" id="ring"
          cx="110" cy="110" r="${RADIUS}"
          stroke-dasharray="${CIRCUMFERENCE}"
          stroke-dashoffset="0" />
      </svg>
      <div class="time-display">
        <span class="time-text" id="time-text">25:00</span>
        <span class="session-label" id="session-label">Session 1</span>
      </div>
    </div>

    <div class="controls">
      <button class="btn-icon" id="btn-reset" title="Reset">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-4.75"/>
        </svg>
      </button>

      <button class="btn-primary" id="btn-start">START</button>

      <button class="btn-icon" id="btn-skip" title="Skip">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="4" x2="19" y2="20"/>
        </svg>
      </button>
    </div>

    <div class="stats">
      <div class="stat">
        <div class="stat-value" id="stat-today">0</div>
        <div class="stat-label">Today</div>
      </div>
      <div class="stat">
        <div class="stat-value" id="stat-streak">0</div>
        <div class="stat-label">Streak</div>
      </div>
    </div>

    <div class="notify-bar" id="notify-bar">Enable notifications for session alerts</div>
  </div>
`

// Element refs
const timeText     = document.getElementById('time-text')
const modeLabel    = document.getElementById('mode-label')
const sessionLabel = document.getElementById('session-label')
const ring         = document.getElementById('ring')
const btnStart     = document.getElementById('btn-start')
const btnReset     = document.getElementById('btn-reset')
const btnSkip      = document.getElementById('btn-skip')
const statToday    = document.getElementById('stat-today')
const statStreak   = document.getElementById('stat-streak')
const notifyBar    = document.getElementById('notify-bar')
const tabBtns      = document.querySelectorAll('.tab-btn')

// ── Helpers ───────────────────────────────────────────────────────────────────
function fmt(secs) {
  const m = String(Math.floor(secs / 60)).padStart(2, '0')
  const s = String(secs % 60).padStart(2, '0')
  return `${m}:${s}`
}

function updateRing() {
  const total = MODES[state.mode].duration
  const pct   = state.remaining / total
  ring.style.strokeDashoffset = CIRCUMFERENCE * (1 - pct)
}

function applyTheme(mode) {
  const { color, bg } = MODES[mode]
  document.documentElement.style.setProperty('--accent', color)
  document.documentElement.style.setProperty('--bg', bg)
  ring.style.stroke = color
}

function render() {
  timeText.textContent     = fmt(state.remaining)
  modeLabel.textContent    = MODES[state.mode].label
  sessionLabel.textContent = `Session ${state.workSessions + 1}`
  btnStart.textContent     = state.running ? 'PAUSE' : 'START'
  statToday.textContent    = state.totalPomodoros
  statStreak.textContent   = state.workSessions
  updateRing()

  tabBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mode === state.mode)
  })

  document.title = `${fmt(state.remaining)} — ${MODES[state.mode].label}`
}

// ── Timer logic ────────────────────────────────────────────────────────────────
function tick() {
  if (state.remaining <= 0) {
    onSessionEnd()
    return
  }
  state.remaining--
  render()
}

function onSessionEnd() {
  clearInterval(state.intervalId)
  state.running = false

  if (state.mode === 'work') {
    state.workSessions++
    state.totalPomodoros++
    notify('Focus session complete!', 'Time for a break.')
    const nextMode = state.workSessions % WORK_SESSIONS_BEFORE_LONG === 0 ? 'long' : 'short'
    switchMode(nextMode)
  } else {
    notify('Break over!', 'Ready to focus?')
    switchMode('work')
  }
}

function switchMode(mode) {
  state.mode      = mode
  state.remaining = MODES[mode].duration
  state.running   = false
  clearInterval(state.intervalId)
  applyTheme(mode)
  render()
}

function startPause() {
  if (state.running) {
    clearInterval(state.intervalId)
    state.running = false
  } else {
    state.running    = true
    state.intervalId = setInterval(tick, 1000)
  }
  render()
}

function reset() {
  clearInterval(state.intervalId)
  state.running   = false
  state.remaining = MODES[state.mode].duration
  render()
}

function skip() {
  clearInterval(state.intervalId)
  onSessionEnd()
}

// ── Notifications ─────────────────────────────────────────────────────────────
function notify(title, body) {
  if (Notification.permission === 'granted') {
    new Notification(title, { body, icon: '/tomato.svg' })
  }
}

function requestNotifyPermission() {
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission().then(p => {
      if (p === 'granted') notifyBar.textContent = 'Notifications enabled'
      else notifyBar.textContent = ''
    })
  } else if (Notification.permission === 'granted') {
    notifyBar.textContent = 'Notifications enabled'
  } else {
    notifyBar.textContent = ''
  }
}

// ── Events ────────────────────────────────────────────────────────────────────
btnStart.addEventListener('click', () => {
  requestNotifyPermission()
  startPause()
})
btnReset.addEventListener('click', reset)
btnSkip.addEventListener('click', skip)

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => switchMode(btn.dataset.mode))
})

// ── Init ──────────────────────────────────────────────────────────────────────
applyTheme('work')
render()
