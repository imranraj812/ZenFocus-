import JSZip from "jszip";

export const generateWebOfflineProjectZip = async (): Promise<Blob> => {
  const zip = new JSZip();
  const root = zip.folder("ZenFocus_Offline_Web_Package")!;

  // 1. Single standalone index.html (Everything embedded)
  root.file(
    "standalone_single_file.html",
    `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ZenFocus - Standalone Offline App</title>
  <style>
    /* ZENFOCUS 100% OFFLINE PRODUCTION-READY STYLES */
    :root {
      --bg-dark: #09090b;
      --bg-card: #161618;
      --bg-card-hover: #1e1e20;
      --bg-input: #27272a;
      --border-color: rgba(255, 255, 255, 0.08);
      --text-main: #f4f4f5;
      --text-muted: #a1a1aa;
      --accent: #10b981;
      --accent-glow: rgba(16, 185, 129, 0.25);
      --accent-light: #34d399;
      --danger: #f43f5e;
      --warning: #f59e0b;
      --info: #3b82f6;
      --purple: #8b5cf6;
      --pink: #ec4899;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: system-ui, -apple-system, sans-serif; -webkit-tap-highlight-color: transparent; }
    body { background-color: var(--bg-dark); color: var(--text-main); min-height: 100vh; display: flex; justify-content: center; align-items: center; }
    .app-frame { width: 100%; max-width: 480px; height: 100vh; max-height: 920px; background: var(--bg-dark); display: flex; flex-direction: column; position: relative; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.7); overflow: hidden; }
    @media (min-width: 520px) { .app-frame { height: 92vh; border-radius: 28px; border: 1px solid var(--border-color); } }
    .header { padding: 16px 20px 12px; background: rgba(22, 22, 24, 0.85); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border-color); display: flex; align-items: center; justify-content: space-between; z-index: 10; }
    .brand { display: flex; align-items: center; gap: 10px; }
    .brand-icon { width: 32px; height: 32px; border-radius: 10px; background: var(--accent); display: flex; align-items: center; justify-content: center; color: #000; }
    .brand-title { font-size: 18px; font-weight: 800; background: linear-gradient(135deg, #ffffff 30%, var(--accent-light)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .streak-badge { display: flex; align-items: center; gap: 6px; background: rgba(245, 158, 11, 0.12); border: 1px solid rgba(245, 158, 11, 0.3); padding: 4px 10px; border-radius: 20px; color: #f59e0b; font-size: 12px; font-weight: 700; }
    .content-scroll { flex: 1; overflow-y: auto; padding: 16px 16px 80px; }
    .bottom-nav { position: absolute; bottom: 0; left: 0; right: 0; background: rgba(18, 18, 20, 0.95); backdrop-filter: blur(16px); border-top: 1px solid var(--border-color); display: flex; justify-content: space-around; padding: 10px 6px 14px; z-index: 20; }
    .nav-btn { background: none; border: none; color: var(--text-muted); display: flex; flex-direction: column; align-items: center; gap: 4px; font-size: 10px; font-weight: 600; cursor: pointer; width: 16%; }
    .nav-btn.active { color: var(--accent); }
    .card { background: var(--bg-card); border: 1px solid var(--border-color); border-radius: 18px; padding: 18px; margin-bottom: 14px; }
    .tab-view { display: none; } .tab-view.active { display: block; }
    .timer-ring-container { position: relative; width: 200px; height: 200px; margin: 16px auto; display: flex; align-items: center; justify-content: center; }
    .timer-ring-svg { transform: rotate(-90deg); width: 100%; height: 100%; }
    .timer-circle-bg { fill: none; stroke: var(--bg-input); stroke-width: 8; }
    .timer-circle-progress { fill: none; stroke: var(--accent); stroke-width: 8; stroke-linecap: round; stroke-dasharray: 502; stroke-dashoffset: 0; transition: stroke-dashoffset 0.5s ease; }
    .timer-display-content { position: absolute; text-align: center; }
    .timer-time { font-size: 42px; font-weight: 900; color: #ffffff; }
    .pill-group { display: flex; gap: 8px; justify-content: center; margin: 12px 0; flex-wrap: wrap; }
    .pill-btn { background: var(--bg-input); border: 1px solid var(--border-color); color: var(--text-main); padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 600; cursor: pointer; }
    .pill-btn.active { background: var(--accent); color: #000; border-color: var(--accent); }
    .btn-action { background: var(--accent); color: #000; border: none; border-radius: 14px; padding: 12px 24px; font-size: 14px; font-weight: 800; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; }
  </style>
</head>
<body>
  <div class="app-frame">
    <header class="header">
      <div class="brand">
        <div class="brand-icon">🛡️</div>
        <div class="brand-title">ZenFocus</div>
      </div>
      <div class="streak-badge">🔥 5 Days</div>
    </header>
    <main class="content-scroll">
      <div class="card" style="text-align:center;">
        <div class="timer-ring-container">
          <svg class="timer-ring-svg" viewBox="0 0 180 180">
            <circle class="timer-circle-bg" cx="90" cy="90" r="80"></circle>
            <circle id="timer-progress-circle" class="timer-circle-progress" cx="90" cy="90" r="80"></circle>
          </svg>
          <div class="timer-display-content">
            <div id="timer-display" class="timer-time">25:00</div>
          </div>
        </div>
        <div class="pill-group">
          <button class="pill-btn active" onclick="setTimerDuration(15)">15m</button>
          <button class="pill-btn" onclick="setTimerDuration(25)">25m</button>
          <button class="pill-btn" onclick="setTimerDuration(45)">45m</button>
        </div>
        <button id="btn-timer-toggle" class="btn-action" onclick="toggleTimer()">Start Session</button>
      </div>
    </main>
  </div>
  <script>
    let secondsLeft = 25 * 60; let isTimerRunning = false; let interval = null;
    function updateTimerUI() {
      const mins = Math.floor(secondsLeft / 60); const secs = secondsLeft % 60;
      document.getElementById('timer-display').textContent = \`\${mins.toString().padStart(2, '0')}:\${secs.toString().padStart(2, '0')}\`;
    }
    function setTimerDuration(m) { secondsLeft = m * 60; updateTimerUI(); }
    function toggleTimer() {
      if(isTimerRunning) { clearInterval(interval); isTimerRunning = false; document.getElementById('btn-timer-toggle').textContent = "Start Session"; }
      else { isTimerRunning = true; document.getElementById('btn-timer-toggle').textContent = "Pause Session"; interval = setInterval(() => { if(secondsLeft > 0) { secondsLeft--; updateTimerUI(); } else { clearInterval(interval); alert("Done!"); } }, 1000); }
    }
    updateTimerUI();
  </script>
</body>
</html>`
  );

  // 2. index.html referencing style.css and app.js
  root.file(
    "index.html",
    `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ZenFocus - Offline Digital Detox & Protection</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="app-frame">
    <header class="header">
      <div class="brand">
        <div class="brand-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
        </div>
        <div class="brand-title">ZenFocus</div>
      </div>
      <div class="streak-badge">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>
        <span>5 Days</span>
      </div>
    </header>
    <main class="content-scroll">
      <div class="card" style="text-align: center;">
        <div style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Attention Shield Active</div>
        <div class="timer-ring-container">
          <svg class="timer-ring-svg" viewBox="0 0 180 180">
            <circle class="timer-circle-bg" cx="90" cy="90" r="80"></circle>
            <circle id="timer-progress-circle" class="timer-circle-progress" cx="90" cy="90" r="80"></circle>
          </svg>
          <div class="timer-display-content">
            <div id="timer-display" class="timer-time">25:00</div>
          </div>
        </div>
        <div class="pill-group">
          <button class="pill-btn active" onclick="setTimerDuration(15)">15m</button>
          <button class="pill-btn" onclick="setTimerDuration(25)">25m</button>
          <button class="pill-btn" onclick="setTimerDuration(45)">45m</button>
        </div>
        <button id="btn-timer-toggle" class="btn-action" onclick="toggleTimer()">Start Session</button>
      </div>
    </main>
  </div>
  <script src="app.js"></script>
</body>
</html>`
  );

  // 3. style.css
  root.file(
    "style.css",
    `:root {
  --bg-dark: #09090b;
  --bg-card: #161618;
  --bg-input: #27272a;
  --border-color: rgba(255, 255, 255, 0.08);
  --text-main: #f4f4f5;
  --text-muted: #a1a1aa;
  --accent: #10b981;
}
* { box-sizing: border-box; margin: 0; padding: 0; font-family: system-ui, sans-serif; }
body { background: var(--bg-dark); color: var(--text-main); min-height: 100vh; display: flex; justify-content: center; align-items: center; }
.app-frame { width: 100%; max-width: 480px; height: 92vh; background: var(--bg-dark); border-radius: 28px; border: 1px solid var(--border-color); overflow: hidden; display: flex; flex-direction: column; }
.header { padding: 16px; background: rgba(22, 22, 24, 0.85); border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center; }
.brand { display: flex; align-items: center; gap: 10px; }
.brand-icon { width: 32px; height: 32px; border-radius: 10px; background: var(--accent); display: flex; align-items: center; justify-content: center; color: #000; }
.brand-title { font-size: 18px; font-weight: 800; color: #fff; }
.streak-badge { background: rgba(245, 158, 11, 0.12); padding: 4px 10px; border-radius: 20px; color: #f59e0b; font-size: 12px; font-weight: 700; display: flex; gap: 6px; }
.content-scroll { flex: 1; padding: 16px; overflow-y: auto; }
.card { background: var(--bg-card); border: 1px solid var(--border-color); border-radius: 18px; padding: 18px; }
.timer-ring-container { position: relative; width: 200px; height: 200px; margin: 16px auto; display: flex; align-items: center; justify-content: center; }
.timer-ring-svg { transform: rotate(-90deg); width: 100%; height: 100%; }
.timer-circle-bg { fill: none; stroke: var(--bg-input); stroke-width: 8; }
.timer-circle-progress { fill: none; stroke: var(--accent); stroke-width: 8; stroke-linecap: round; stroke-dasharray: 502; stroke-dashoffset: 0; }
.timer-display-content { position: absolute; text-align: center; }
.timer-time { font-size: 42px; font-weight: 900; color: #fff; }
.pill-group { display: flex; gap: 8px; justify-content: center; margin: 12px 0; }
.pill-btn { background: var(--bg-input); border: 1px solid var(--border-color); color: #fff; padding: 6px 14px; border-radius: 20px; cursor: pointer; }
.pill-btn.active { background: var(--accent); color: #000; }
.btn-action { background: var(--accent); color: #000; border: none; padding: 12px 24px; border-radius: 14px; font-weight: 800; cursor: pointer; }`
  );

  // 4. app.js
  root.file(
    "app.js",
    `let secondsLeft = 25 * 60;
let isTimerRunning = false;
let timerInterval = null;

function updateTimerUI() {
  const display = document.getElementById('timer-display');
  if(!display) return;
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  display.textContent = \`\${mins.toString().padStart(2, '0')}:\${secs.toString().padStart(2, '0')}\`;
}

function setTimerDuration(mins) {
  secondsLeft = mins * 60;
  updateTimerUI();
}

function toggleTimer() {
  const btn = document.getElementById('btn-timer-toggle');
  if(isTimerRunning) {
    clearInterval(timerInterval);
    isTimerRunning = false;
    if(btn) btn.textContent = "Start Session";
  } else {
    isTimerRunning = true;
    if(btn) btn.textContent = "Pause Session";
    timerInterval = setInterval(() => {
      if(secondsLeft > 0) {
        secondsLeft--;
        updateTimerUI();
      } else {
        clearInterval(timerInterval);
        alert("🎉 Focus session completed!");
      }
    }, 1000);
  }
}

updateTimerUI();`
  );

  // 5. README.txt
  root.file(
    "README.txt",
    `ZenFocus - 100% Offline Standalone Web Package
===============================================

Instructions for Offline Usage:
1. Double-click "index.html" or "standalone_single_file.html" to launch ZenFocus directly in Chrome, Firefox, Safari, or Edge.
2. Zero Internet / CDNs Required: All SVG icons, sound synthesizer routines, styles, and timer logic run locally on your device.
3. To package into a single file, open "standalone_single_file.html".

Thank you for choosing ZenFocus!`
  );

  return await zip.generateAsync({ type: "blob" });
};
