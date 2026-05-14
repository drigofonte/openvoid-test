// ── Pomodoro Timer ──────────────────────────────────────────────
const MODES = {
  pomodoro: { label: 'Pomodoro',    duration: 25 * 60, cssVar: '--pomodoro' },
  short:    { label: 'Short Break', duration:  5 * 60, cssVar: '--short'    },
  long:     { label: 'Long Break',  duration: 15 * 60, cssVar: '--long'     },
};

const TOTAL_SESSIONS = 4;
const CIRCUMFERENCE   = 2 * Math.PI * 88; // r = 88

// ── State ───────────────────────────────────────────────────────
let mode          = 'pomodoro';
let timeLeft      = MODES.pomodoro.duration;
let totalTime     = MODES.pomodoro.duration;
let running       = false;
let intervalId    = null;
let sessionCount  = 1;

// ── DOM refs ────────────────────────────────────────────────────
const display      = document.getElementById('display');
const ring         = document.getElementById('ring');
const startBtn     = document.getElementById('startBtn');
const resetBtn     = document.getElementById('resetBtn');
const sessionLabel = document.getElementById('sessionLabel');
const tabs         = document.querySelectorAll('.tab');

// ── Helpers ─────────────────────────────────────────────────────
function fmt(s) {
  const m = Math.floor(s / 60).toString().padStart(2, '0');
  const sec = (s % 60).toString().padStart(2, '0');
  return `${m}:${sec}`;
}

function setAccent(cssVar) {
  document.documentElement.style.setProperty('--accent', `var(${cssVar})`);
}

function updateRing() {
  const progress = timeLeft / totalTime;
  ring.style.strokeDashoffset = CIRCUMFERENCE * (1 - progress);
}

function updateDisplay() {
  display.textContent = fmt(timeLeft);
  updateRing();
  document.title = `${fmt(timeLeft)} — ${MODES[mode].label}`;
}

function updateSessionLabel() {
  if (mode === 'pomodoro') {
    sessionLabel.textContent = `Session ${sessionCount} of ${TOTAL_SESSIONS}`;
  } else {
    sessionLabel.textContent = MODES[mode].label;
  }
}

function switchMode(newMode) {
  mode      = newMode;
  timeLeft  = MODES[newMode].duration;
  totalTime = MODES[newMode].duration;
  running   = false;
  clearInterval(intervalId);
  startBtn.textContent = 'Start';
  setAccent(MODES[newMode].cssVar);
  tabs.forEach(t => t.classList.toggle('active', t.dataset.mode === newMode));
  updateDisplay();
  updateSessionLabel();
}

function tick() {
  timeLeft--;
  updateDisplay();
  if (timeLeft <= 0) {
    clearInterval(intervalId);
    running = false;
    startBtn.textContent = 'Start';
    handleSessionEnd();
  }
}

function handleSessionEnd() {
  if (mode === 'pomodoro') {
    if (sessionCount % TOTAL_SESSIONS === 0) {
      notify('Time for a long break!');
      switchMode('long');
    } else {
      notify('Time for a short break!');
      switchMode('short');
    }
    sessionCount = (sessionCount % TOTAL_SESSIONS) + 1;
  } else {
    notify('Back to work!');
    switchMode('pomodoro');
  }
  updateSessionLabel();
}

function notify(msg) {
  if (Notification.permission === 'granted') {
    new Notification('Pomodoro', { body: msg, icon: '/favicon.ico' });
  }
}

// ── Event listeners ─────────────────────────────────────────────
startBtn.addEventListener('click', () => {
  if (running) {
    clearInterval(intervalId);
    running = false;
    startBtn.textContent = 'Resume';
  } else {
    if (Notification.permission === 'default') Notification.requestPermission();
    intervalId = setInterval(tick, 1000);
    running = true;
    startBtn.textContent = 'Pause';
  }
});

resetBtn.addEventListener('click', () => {
  clearInterval(intervalId);
  running   = false;
  timeLeft  = MODES[mode].duration;
  totalTime = MODES[mode].duration;
  startBtn.textContent = 'Start';
  updateDisplay();
});

tabs.forEach(tab => {
  tab.addEventListener('click', () => switchMode(tab.dataset.mode));
});

// ── Init ─────────────────────────────────────────────────────────
ring.style.strokeDasharray = CIRCUMFERENCE;
ring.style.strokeDashoffset = 0;
updateDisplay();
updateSessionLabel();
