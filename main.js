// ── Config ──────────────────────────────────────────────────────────────────
const MODES = {
  pomodoro: { label: 'Pomodoro',    minutes: 25, color: '#e74c3c' },
  short:    { label: 'Short Break', minutes: 5,  color: '#27ae60' },
  long:     { label: 'Long Break',  minutes: 15, color: '#2980b9' },
};

const SESSIONS_BEFORE_LONG = 4;
const CIRCUMFERENCE = 2 * Math.PI * 90; // 565.49

// ── State ────────────────────────────────────────────────────────────────────
let mode        = 'pomodoro';
let running     = false;
let intervalId  = null;
let totalSecs   = 0;
let remainSecs  = 0;
let session     = 1;          // pomodoro count (1-based)
let pomosDone   = 0;          // completed pomodoros

// ── DOM refs ─────────────────────────────────────────────────────────────────
const display      = document.getElementById('display');
const ring         = document.getElementById('ring');
const startBtn     = document.getElementById('startBtn');
const resetBtn     = document.getElementById('resetBtn');
const skipBtn      = document.getElementById('skipBtn');
const sessionCount = document.getElementById('sessionCount');
const dots         = document.getElementById('dots');
const tabs         = document.querySelectorAll('.tab');
const appEl        = document.querySelector('.app');
const h1           = document.querySelector('h1');

// ── Helpers ──────────────────────────────────────────────────────────────────
function fmt(s) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

function setAccent(color) {
  document.documentElement.style.setProperty('--accent', color);
}

function updateRing() {
  const fraction = remainSecs / totalSecs;
  const offset   = CIRCUMFERENCE * (1 - fraction);
  ring.style.strokeDashoffset = offset;
}

function renderDots() {
  dots.innerHTML = '';
  for (let i = 0; i < SESSIONS_BEFORE_LONG; i++) {
    const d = document.createElement('span');
    d.className = 'dot' + (i < pomosDone % SESSIONS_BEFORE_LONG || (pomosDone % SESSIONS_BEFORE_LONG === 0 && pomosDone > 0) ? ' done' : '');
    // Simpler: mark dots up to pomosDone mod cycle
    d.className = 'dot' + (i < (pomosDone % SESSIONS_BEFORE_LONG) ? ' done' : '');
    dots.appendChild(d);
  }
}

// ── Core ─────────────────────────────────────────────────────────────────────
function loadMode(m) {
  mode       = m;
  totalSecs  = MODES[m].minutes * 60;
  remainSecs = totalSecs;

  setAccent(MODES[m].color);
  display.textContent = fmt(remainSecs);
  ring.style.strokeDashoffset = 0;

  tabs.forEach(t => t.classList.toggle('active', t.dataset.mode === m));
  startBtn.textContent = 'Start';
  running = false;
  clearInterval(intervalId);
  document.title = `${fmt(remainSecs)} – ${MODES[m].label}`;
}

function tick() {
  if (remainSecs <= 0) {
    clearInterval(intervalId);
    running = false;
    onComplete();
    return;
  }
  remainSecs--;
  display.textContent = fmt(remainSecs);
  document.title      = `${fmt(remainSecs)} – ${MODES[mode].label}`;
  updateRing();
}

function onComplete() {
  display.classList.add('flash');
  display.addEventListener('animationend', () => display.classList.remove('flash'), { once: true });

  // browser notification (if permitted)
  if (Notification.permission === 'granted') {
    new Notification(mode === 'pomodoro' ? '🍅 Pomodoro done! Take a break.' : '⏱ Break over! Back to work.');
  }

  if (mode === 'pomodoro') {
    pomosDone++;
    session = pomosDone + 1;
    sessionCount.textContent = session;
    renderDots();
    // Auto-select break type
    loadMode(pomosDone % SESSIONS_BEFORE_LONG === 0 ? 'long' : 'short');
  } else {
    loadMode('pomodoro');
  }

  startBtn.textContent = 'Start';
}

function toggle() {
  if (running) {
    clearInterval(intervalId);
    running = false;
    startBtn.textContent = 'Resume';
  } else {
    if (remainSecs === 0) loadMode(mode);
    intervalId = setInterval(tick, 1000);
    running = true;
    startBtn.textContent = 'Pause';

    // Request notification permission on first start
    if (Notification.permission === 'default') Notification.requestPermission();
  }
}

function reset() {
  clearInterval(intervalId);
  running = false;
  loadMode(mode);
}

function skip() {
  clearInterval(intervalId);
  running = false;
  onComplete();
}

// ── Event listeners ───────────────────────────────────────────────────────────
startBtn.addEventListener('click', toggle);
resetBtn.addEventListener('click', reset);
skipBtn.addEventListener('click',  skip);

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    clearInterval(intervalId);
    running = false;
    loadMode(tab.dataset.mode);
  });
});

// ── Init ─────────────────────────────────────────────────────────────────────
ring.style.strokeDasharray = CIRCUMFERENCE;
renderDots();
loadMode('pomodoro');
