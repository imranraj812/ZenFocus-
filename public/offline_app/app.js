// ZENFOCUS OFFLINE LOGIC ENGINE
let timerMinutes = 25;
let secondsLeft = 25 * 60;
let totalDurationSeconds = 25 * 60;
let timerInterval = null;
let isTimerRunning = false;
let focusMinutesTotal = 45;
let blockedCount = 32;

// Web Audio Synthesizer Node
let audioCtx = null;
let currentNoiseNode = null;

// DOM Elements
const timerDisplay = document.getElementById('timer-display');
const timerProgressCircle = document.getElementById('timer-progress-circle');
const btnTimerToggle = document.getElementById('btn-timer-toggle');

// Tab Switching
function switchTab(tabId, btnElem) {
  document.querySelectorAll('.tab-view').forEach(tab => tab.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
  
  document.getElementById('tab-' + tabId).classList.add('active');
  btnElem.classList.add('active');
}

// Accordions
function toggleAccordion(headerElem) {
  headerElem.parentElement.classList.toggle('open');
}

// Timer Logic
function updateTimerUI() {
  if (!timerDisplay) return;
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  timerDisplay.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

  // Ring progress
  if (timerProgressCircle) {
    const progressFraction = secondsLeft / totalDurationSeconds;
    const strokeOffset = 502 * (1 - progressFraction);
    timerProgressCircle.style.strokeDashoffset = strokeOffset;
  }
}

function setTimerDuration(mins, btnElem) {
  if (isTimerRunning) pauseTimer();
  timerMinutes = mins;
  totalDurationSeconds = mins * 60;
  secondsLeft = totalDurationSeconds;
  
  document.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
  if(btnElem) btnElem.classList.add('active');
  
  updateTimerUI();
}

function toggleTimer() {
  if (isTimerRunning) {
    pauseTimer();
  } else {
    startTimer();
  }
}

function startTimer() {
  isTimerRunning = true;
  if (btnTimerToggle) {
    btnTimerToggle.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg><span>Pause</span>`;
    btnTimerToggle.style.background = "var(--warning)";
  }

  timerInterval = setInterval(() => {
    if (secondsLeft > 0) {
      secondsLeft--;
      updateTimerUI();
    } else {
      pauseTimer();
      focusMinutesTotal += timerMinutes;
      const statElem = document.getElementById('stat-minutes');
      if (statElem) statElem.textContent = focusMinutesTotal;
      alert('🎉 Zen Session Completed! Outstanding focus.');
      resetTimer();
    }
  }, 1000);
}

function pauseTimer() {
  isTimerRunning = false;
  clearInterval(timerInterval);
  if (btnTimerToggle) {
    btnTimerToggle.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="5 3 19 12 5 21 5 3"/></svg><span>Resume Session</span>`;
    btnTimerToggle.style.background = "var(--accent)";
  }
}

function resetTimer() {
  pauseTimer();
  secondsLeft = totalDurationSeconds;
  updateTimerUI();
}

// Web Audio API Synthesizer (Offline Sound)
function toggleAmbientSound(type) {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }

  if (currentNoiseNode) {
    currentNoiseNode.stop();
    currentNoiseNode = null;
    document.querySelectorAll('#sound-rain, #sound-binaural, #sound-white').forEach(b => b.classList.remove('active'));
    return;
  }

  const btn = document.getElementById('sound-' + type);
  if (btn) btn.classList.add('active');

  if (type === 'rain' || type === 'white') {
    const bufferSize = audioCtx.sampleRate * 2;
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = audioCtx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const filter = audioCtx.createBiquadFilter();
    filter.type = type === 'rain' ? 'lowpass' : 'bandpass';
    filter.frequency.value = type === 'rain' ? 800 : 1200;

    const gainNode = audioCtx.createGain();
    gainNode.gain.value = 0.15;

    whiteNoise.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    whiteNoise.start();
    currentNoiseNode = whiteNoise;
  } else if (type === 'binaural') {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(432, audioCtx.currentTime);
    gain.gain.value = 0.1;
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    currentNoiseNode = osc;
  }
}

// Zen Buddy Chatbot (Offline Logic)
function sendChatMessage() {
  const input = document.getElementById('chat-input');
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;

  appendChatMsg(text, 'user');
  input.value = '';

  setTimeout(() => {
    let reply = "Deep breathing is key! Try setting a 25-minute Pomodoro timer and block YouTube Shorts.";
    const lower = text.toLowerCase();
    if (lower.includes('tip') || lower.includes('focus')) {
      reply = "💡 Tip: Keep your phone in another room or turn on Zen Focus Mode before starting your deep work session.";
    } else if (lower.includes('urge') || lower.includes('phone')) {
      reply = "🌊 Urge Surfing: Acknowledge the urge to check social media without acting on it. Let it rise and fall like a wave over 90 seconds.";
    } else if (lower.includes('pomodoro')) {
      reply = "⏱️ Pomodoro Technique: Work uninterrupted for 25 minutes, then take a mandatory 5-minute break. Repeat 4 times!";
    }
    appendChatMsg(reply, 'bot');
  }, 500);
}

function sendQuickChat(prompt) {
  const input = document.getElementById('chat-input');
  if (input) {
    input.value = prompt;
    sendChatMessage();
  }
}

function appendChatMsg(msg, sender) {
  const chatBox = document.getElementById('chat-box');
  if (!chatBox) return;
  const div = document.createElement('div');
  div.className = `chat-msg ${sender}`;
  div.textContent = msg;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Modal Simulation
function triggerBlockSimulation() {
  const modal = document.getElementById('block-modal');
  if (modal) modal.classList.add('active');
}

function closeBlockModal() {
  const modal = document.getElementById('block-modal');
  if (modal) modal.classList.remove('active');
}

function checkPinAndDismiss() {
  const pinInput = document.getElementById('pin-input');
  const pin = pinInput ? pinInput.value : '';
  if (pin === '1234' || pin === '0000') {
    alert('Emergency PIN Accepted. Access granted for 5 minutes.');
    closeBlockModal();
  } else {
    alert('Incorrect PIN. Default demo PIN is 1234.');
  }
}

function startKidsMode() {
  const answer = prompt('Parental Gate: What is 7 x 8?');
  if (answer === '56') {
    alert('Kids Protection Mode Activated! Soft eye protection enabled.');
  } else {
    alert('Incorrect answer. Access denied.');
  }
}

function setThemeAccent(hex, glow, swatchElem) {
  document.documentElement.style.setProperty('--accent', hex);
  document.documentElement.style.setProperty('--accent-glow', glow);
  document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
  if (swatchElem) swatchElem.classList.add('active');
}

// Initialize on DOM load
window.addEventListener('DOMContentLoaded', () => {
  updateTimerUI();
});
