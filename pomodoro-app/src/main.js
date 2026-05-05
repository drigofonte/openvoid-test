import './style.css';

// --- State ---
const MODES = {
  pomodoro: { label: 'Pomodoro', bodyClass: 'pomodoro', defaultMinutes: 25 },
  'short-break': { label: 'Short Break', bodyClass: 'short-break', defaultMinutes: 5 },
  'long-break': { label: 'Long Break', bodyClass: 'long-break', defaultMinutes: 15 },
};

const CIRCUMFERENCE = 2 * Math.PI * 54; // r=54

let currentMode = 'pomodoro';
let totalSeconds = 25 * 60;
let remainingSeconds = totalSeconds;
let isRunning = false;
let intervalId = null;
let sessionCount = 0;

// --- DOM refs ---
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');
const sessionCountEl = document.getElementById('session-count');
const progressCircle = document.getElementById('progress-circle');
const tabs = document.querySelectorAll('.tab');
const container = document.querySelector('.container');

const inputs = {
  pomodoro: document.getElementById('pomodoro-time'),
  'short-break': document.getElementById('short-break-time'),
  'long-break': document.getElementById('long-break-time'),
};

// --- Helpers ---
function pad(n) {
  return String(n).padStart(2, '0');
}

function updateDisplay() {
  const mins = Math.floor(remainingSeconds / 60);
  const secs = remainingSeconds % 60;
  minutesEl.textContent = pad(mins);
  secondsEl.textContent = pad(secs);
  document.title = `${pad(mins)}:${pad(secs)} — Pomodoro`;
  updateProgress();
}

function updateProgress() {
  const fraction = totalSeconds > 0 ? remainingSeconds / totalSeconds : 0;
  const offset = CIRCUMFERENCE * (1 - fraction);
  progressCircle.style.strokeDasharray = CIRCUMFERENCE;
  progressCircle.style.strokeDashoffset = offset;
}

function getMinutesForMode(mode) {
  const val = parseInt(inputs[mode].value, 10);
  return isNaN(val) || val < 1 ? MODES[mode].defaultMinutes : val;
}

function switchMode(mode) {
  currentMode = mode;

  // Update tabs
  tabs.forEach(t => t.classList.toggle('active', t.dataset.mode === mode));

  // Update body class for accent color
  document.body.className = MODES[mode].bodyClass;

  // Reset timer for the new mode
  stopTimer();
  totalSeconds = getMinutesForMode(mode) * 60;
  remainingSeconds = totalSeconds;
  updateDisplay();
}

// --- Timer ---
function startTimer() {
  if (isRunning) return;
  isRunning = true;
  startBtn.textContent = 'Pause';

  intervalId = setInterval(() => {
    if (remainingSeconds <= 0) {
      clearInterval(intervalId);
      isRunning = false;
      startBtn.textContent = 'Start';
      onTimerEnd();
      return;
    }
    remainingSeconds--;
    updateDisplay();
  }, 1000);
}

function pauseTimer() {
  if (!isRunning) return;
  clearInterval(intervalId);
  isRunning = false;
  startBtn.textContent = 'Start';
}

function stopTimer() {
  clearInterval(intervalId);
  isRunning = false;
  startBtn.textContent = 'Start';
}

function resetTimer() {
  stopTimer();
  totalSeconds = getMinutesForMode(currentMode) * 60;
  remainingSeconds = totalSeconds;
  updateDisplay();
}

function onTimerEnd() {
  // Pulse animation
  container.classList.remove('pulse');
  void container.offsetWidth; // reflow to restart animation
  container.classList.add('pulse');
  container.addEventListener('animationend', () => container.classList.remove('pulse'), { once: true });

  if (currentMode === 'pomodoro') {
    sessionCount++;
    sessionCountEl.textContent = sessionCount;
    // Auto-suggest break after every 4 pomodoros
    const nextMode = sessionCount % 4 === 0 ? 'long-break' : 'short-break';
    setTimeout(() => switchMode(nextMode), 500);
  } else {
    setTimeout(() => switchMode('pomodoro'), 500);
  }

  // Browser notification
  if (Notification.permission === 'granted') {
    new Notification('Pomodoro Timer', {
      body: currentMode === 'pomodoro' ? 'Time for a break!' : "Break's over — back to work!",
      icon: '/vite.svg',
    });
  }
}

// --- Event Listeners ---
startBtn.addEventListener('click', () => {
  if (isRunning) {
    pauseTimer();
  } else {
    startTimer();
  }
});

resetBtn.addEventListener('click', resetTimer);

tabs.forEach(tab => {
  tab.addEventListener('click', () => switchMode(tab.dataset.mode));
});

// Update timer duration live when settings change (only if not running)
Object.entries(inputs).forEach(([mode, input]) => {
  input.addEventListener('change', () => {
    if (mode === currentMode && !isRunning) {
      totalSeconds = getMinutesForMode(mode) * 60;
      remainingSeconds = totalSeconds;
      updateDisplay();
    }
  });
});

// Request notification permission on first interaction
document.addEventListener('click', () => {
  if (Notification.permission === 'default') {
    Notification.requestPermission();
  }
}, { once: true });

// --- Init ---
document.body.className = MODES[currentMode].bodyClass;
progressCircle.style.strokeDasharray = CIRCUMFERENCE;
progressCircle.style.strokeDashoffset = 0;
updateDisplay();
