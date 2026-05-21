// ── DOM refs ──────────────────────────────────────────────────────────────────
const timerDisplay  = document.getElementById('timerDisplay');
const startBtn      = document.getElementById('startBtn');
const resetBtn      = document.getElementById('resetBtn');
const sessionCount  = document.getElementById('sessionCount');
const sessionDots   = document.getElementById('sessionDots');
const ring          = document.getElementById('ring');
const tabs          = document.querySelectorAll('.tab');
const pomodoroInput = document.getElementById('pomodoroInput');
const shortInput    = document.getElementById('shortInput');
const longInput     = document.getElementById('longInput');

// ── Constants ─────────────────────────────────────────────────────────────────
const CIRCUMFERENCE = 2 * Math.PI * 88; // r=88
ring.style.strokeDasharray = CIRCUMFERENCE;

const MODE_COLORS = {
  pomodoro: '#e05c5c',
  short:    '#4ea8de',
  long:     '#4eb898',
};

// ── State ─────────────────────────────────────────────────────────────────────
let mode        = 'pomodoro';   // 'pomodoro' | 'short' | 'long'
let timeLeft    = 0;            // seconds
let totalTime   = 0;            // seconds (for progress ring)
let timerID     = null;
let running     = false;
let session     = 1;            // 1-4 pomodoros before long break

// ── Helpers ───────────────────────────────────────────────────────────────────
function getDurations() {
  return {
    pomodoro: (parseInt(pomodoroInput.value, 10) || 25) * 60,
    short:    (parseInt(shortInput.value,    10) ||  5) * 60,
    long:     (parseInt(longInput.value,     10) || 15) * 60,
  };
}

function formatTime(secs) {
  const m = String(Math.floor(secs / 60)).padStart(2, '0');
  const s = String(secs % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function setAccent(color) {
  document.documentElement.style.setProperty('--accent', color);
}

function updateRing() {
  const progress = totalTime > 0 ? timeLeft / totalTime : 1;
  ring.style.strokeDashoffset = CIRCUMFERENCE * (1 - progress);
}

function updateDots() {
  const dots = sessionDots.querySelectorAll('.dot');
  dots.forEach((dot, i) => {
    dot.classList.remove('active', 'done');
    if (i + 1 === session && mode === 'pomodoro') dot.classList.add('active');
    else if (i + 1 < session) dot.classList.add('done');
  });
}

function render() {
  const label = formatTime(timeLeft);
  timerDisplay.textContent = label;
  document.title = running ? `${label} — Pomodoro` : 'Pomodoro Timer';
  updateRing();
  updateDots();
  startBtn.textContent = running ? 'Pause' : 'Start';
  sessionCount.textContent = session;
  // Pulse ring while running
  ring.classList.toggle('running', running);
}

function loadMode(m) {
  mode = m;
  const durations = getDurations();
  timeLeft = durations[m];
  totalTime = durations[m];
  setAccent(MODE_COLORS[m]);

  tabs.forEach(t => t.classList.toggle('active', t.dataset.mode === m));

  stopTimer();
  render();
}

// ── Timer logic ───────────────────────────────────────────────────────────────
function tick() {
  if (timeLeft <= 0) {
    stopTimer();
    onTimerEnd();
    return;
  }
  timeLeft--;
  render();
}

function startTimer() {
  if (running) return;
  running = true;
  timerID = setInterval(tick, 1000);
  render();
}

function pauseTimer() {
  running = false;
  clearInterval(timerID);
  timerID = null;
  render();
}

function stopTimer() {
  running = false;
  clearInterval(timerID);
  timerID = null;
  document.title = 'Pomodoro Timer';
}

function onTimerEnd() {
  // Simple beep via Web Audio API
  try {
    const ctx = new AudioContext();
    [0, 0.3, 0.6].forEach(offset => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.3, ctx.currentTime + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + offset + 0.25);
      osc.start(ctx.currentTime + offset);
      osc.stop(ctx.currentTime + offset + 0.25);
    });
  } catch (_) { /* audio not available */ }

  // Auto-advance: after pomodoro → short break (or long after 4th)
  if (mode === 'pomodoro') {
    if (session >= 4) {
      session = 1;
      loadMode('long');
    } else {
      session++;
      loadMode('short');
    }
  } else {
    loadMode('pomodoro');
  }
}

// ── Event listeners ───────────────────────────────────────────────────────────
startBtn.addEventListener('click', () => {
  running ? pauseTimer() : startTimer();
});

resetBtn.addEventListener('click', () => {
  stopTimer();
  loadMode(mode);
});

document.addEventListener('keydown', (e) => {
  // Ignore when typing in inputs
  if (e.target.tagName === 'INPUT') return;
  if (e.code === 'Space') {
    e.preventDefault();
    running ? pauseTimer() : startTimer();
  }
  if (e.code === 'KeyR') {
    stopTimer();
    loadMode(mode);
  }
});

tabs.forEach(tab => {
  tab.addEventListener('click', () => loadMode(tab.dataset.mode));
});

// Update durations when settings change (only if not running)
[pomodoroInput, shortInput, longInput].forEach(input => {
  input.addEventListener('change', () => {
    if (!running) loadMode(mode);
  });
});

// ── Init ──────────────────────────────────────────────────────────────────────
loadMode('pomodoro');
