// ── Config ──────────────────────────────────────────────────────────────────
const MODES = {
  pomodoro: { label: 'Pomodoro',    minutes: 25, bodyClass: '' },
  short:    { label: 'Short Break', minutes:  5, bodyClass: 'mode-short' },
  long:     { label: 'Long Break',  minutes: 15, bodyClass: 'mode-long' },
};
const SESSIONS_PER_CYCLE = 4;
const CIRCUMFERENCE = 2 * Math.PI * 96; // r=96

// ── State ────────────────────────────────────────────────────────────────────
let mode          = 'pomodoro';
let secondsLeft   = MODES.pomodoro.minutes * 60;
let totalSeconds  = secondsLeft;
let running       = false;
let interval      = null;
let sessionCount  = 1;
let pomodorosDone = 0;

// Session log — each entry: { id, title, desc, mode, duration, startedAt, stoppedAt, completed }
let sessionLog    = [];
let sessionStart  = null; // Date when the current run started

// ── DOM refs ─────────────────────────────────────────────────────────────────
const minutesEl    = document.getElementById('minutes');
const secondsEl    = document.getElementById('seconds');
const startBtn     = document.getElementById('startBtn');
const resetBtn     = document.getElementById('resetBtn');
const skipBtn      = document.getElementById('skipBtn');
const progressEl   = document.getElementById('progressCircle');
const sessionLabel = document.getElementById('sessionLabel');
const dotsEl       = document.getElementById('dots');
const tabs         = document.querySelectorAll('.tab');
const titleInput   = document.getElementById('sessionTitle');
const descInput    = document.getElementById('sessionDesc');
const logList      = document.getElementById('logList');
const logEmpty     = document.getElementById('logEmpty');
const logCount     = document.getElementById('logCount');

// ── Helpers ──────────────────────────────────────────────────────────────────
function pad(n) { return String(n).padStart(2, '0'); }

function setProgress(ratio) {
  progressEl.style.strokeDashoffset = CIRCUMFERENCE * (1 - ratio);
}

function renderTime() {
  const m = Math.floor(secondsLeft / 60);
  const s = secondsLeft % 60;
  minutesEl.textContent = pad(m);
  secondsEl.textContent = pad(s);
  document.title = `${pad(m)}:${pad(s)} — Pomodoro`;
  setProgress(secondsLeft / totalSeconds);
}

function renderDots() {
  dotsEl.innerHTML = '';
  for (let i = 0; i < SESSIONS_PER_CYCLE; i++) {
    const dot = document.createElement('div');
    dot.className = 'dot';
    if (i < pomodorosDone) dot.classList.add('done');
    else if (i === pomodorosDone && mode === 'pomodoro') dot.classList.add('current');
    dotsEl.appendChild(dot);
  }
  sessionLabel.textContent = `Session ${pomodorosDone + 1} of ${SESSIONS_PER_CYCLE}`;
}

function formatDuration(seconds) {
  if (seconds < 60) return `${seconds}s`;
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return s > 0 ? `${m}m ${s}s` : `${m}m`;
}

function formatTime(date) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// ── Session log ───────────────────────────────────────────────────────────────
function recordSession(completed) {
  const now = new Date();
  const elapsed = totalSeconds - secondsLeft; // seconds actually spent
  if (elapsed < 1) return; // nothing meaningful to record

  const entry = {
    id:        Date.now(),
    title:     titleInput.value.trim(),
    desc:      descInput.value.trim(),
    mode:      MODES[mode].label,
    modeKey:   mode,
    duration:  elapsed,
    startedAt: sessionStart ?? now,
    stoppedAt: now,
    completed,
  };

  sessionLog.unshift(entry); // newest first
  renderLog();
}

function renderLog() {
  // Remove all entries except the static empty placeholder
  logList.querySelectorAll('.log-entry').forEach(el => el.remove());

  logEmpty.style.display = sessionLog.length ? 'none' : '';
  logCount.textContent = `${sessionLog.length} session${sessionLog.length !== 1 ? 's' : ''}`;

  sessionLog.forEach(entry => {
    const li = document.createElement('li');
    li.className = `log-entry log-entry--${entry.modeKey}`;

    const badge = entry.completed ? 'Completed' : 'Stopped';
    const badgeClass = entry.completed ? 'badge--done' : 'badge--stopped';

    li.innerHTML = `
      <div class="log-entry__header">
        <span class="log-entry__title">${entry.title || 'Untitled session'}</span>
        <span class="log-entry__badge ${badgeClass}">${badge}</span>
      </div>
      ${entry.desc ? `<p class="log-entry__desc">${entry.desc}</p>` : ''}
      <div class="log-entry__meta">
        <span class="log-entry__mode">${entry.mode}</span>
        <span class="log-entry__dot-sep">·</span>
        <span>${formatDuration(entry.duration)}</span>
        <span class="log-entry__dot-sep">·</span>
        <span>${formatTime(entry.startedAt)} – ${formatTime(entry.stoppedAt)}</span>
      </div>
    `;

    logList.insertBefore(li, logEmpty.nextSibling ?? null);
    logList.appendChild(li);
  });
}

// ── Timer core ───────────────────────────────────────────────────────────────
function applyMode(newMode) {
  mode = newMode;
  const cfg = MODES[mode];

  document.body.className = cfg.bodyClass;
  tabs.forEach(t => t.classList.toggle('active', t.dataset.mode === mode));

  totalSeconds = cfg.minutes * 60;
  secondsLeft  = totalSeconds;
  running      = false;
  sessionStart = null;
  clearInterval(interval);
  startBtn.textContent = 'Start';

  renderTime();
  renderDots();
}

function notify(text) {
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification('Pomodoro', { body: text });
  }
}

function tick() {
  if (secondsLeft <= 0) {
    clearInterval(interval);
    running = false;
    startBtn.textContent = 'Start';
    recordSession(true);
    handleTimerEnd();
    return;
  }
  secondsLeft--;
  renderTime();
}

function handleTimerEnd() {
  if (mode === 'pomodoro') {
    pomodorosDone++;
    sessionCount++;
    if (pomodorosDone >= SESSIONS_PER_CYCLE) {
      pomodorosDone = 0;
      notify('Great work! Time for a long break.');
      applyMode('long');
    } else {
      notify('Pomodoro done! Take a short break.');
      applyMode('short');
    }
  } else {
    notify('Break over! Back to work.');
    applyMode('pomodoro');
  }
  startTimer();
}

function startTimer() {
  if (!sessionStart) sessionStart = new Date();
  running = true;
  startBtn.textContent = 'Pause';
  interval = setInterval(tick, 1000);
}

function pauseTimer() {
  running = false;
  startBtn.textContent = 'Resume';
  clearInterval(interval);
  recordSession(false);
  sessionStart = null; // next resume starts a fresh entry
}

// ── Event listeners ───────────────────────────────────────────────────────────
startBtn.addEventListener('click', () => {
  if (running) pauseTimer();
  else startTimer();
});

resetBtn.addEventListener('click', () => {
  if (running || sessionStart) {
    recordSession(false);
  }
  clearInterval(interval);
  running      = false;
  sessionStart = null;
  secondsLeft  = totalSeconds;
  startBtn.textContent = 'Start';
  renderTime();
});

skipBtn.addEventListener('click', () => {
  if (running || sessionStart) {
    recordSession(false);
  }
  clearInterval(interval);
  running      = false;
  sessionStart = null;
  startBtn.textContent = 'Start';
  handleTimerEnd();
});

tabs.forEach(tab => {
  tab.addEventListener('click', () => applyMode(tab.dataset.mode));
});

// ── Notification permission ───────────────────────────────────────────────────
if ('Notification' in window && Notification.permission === 'default') {
  Notification.requestPermission();
}

// ── Init ─────────────────────────────────────────────────────────────────────
applyMode('pomodoro');
renderLog();
