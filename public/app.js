/* ================================================================
   FARMFLOW — Modular Client Application
   Precision Agri-Solar UI, Theme-Aware Charts, Digital Twin & CRUD
   ================================================================ */

'use strict';

// ==================== SVG ICON SYSTEM ====================
const ICON_PATHS = {
  'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
  'moon': '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  'cloud': '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  'cloud-sun': '<path d="M12 2v2M4.93 4.93l1.41 1.41M20 12h2M19.07 4.93l-1.41 1.41M15.947 12.65a4 4 0 0 0-5.925-4.128M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/>',
  'cloud-rain': '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6M8 14v6M12 16v6"/>',
  'layout-dashboard': '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
  'inbox': '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  'droplets': '<path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/>',
  'scale': '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1ZM2 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1ZM7 21h10M12 3v18M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  'activity': '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  'sliders': '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
  'file-text': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
  'key': '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
  'bell': '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  'sprout': '<path d="M7 20h10M10 20c5.5-2.5.8-6.4 3-10M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8zM14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/>',
  'bar-chart': '<line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/>',
  'refresh': '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  'download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  'plus': '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  'play': '<polygon points="5 3 19 12 5 21 5 3"/>',
  'clock': '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  'check': '<polyline points="20 6 9 17 4 12"/>',
  'check-circle': '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
  'alert-triangle': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  'alert-circle': '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
  'x': '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  'eye': '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  'eye-off': '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/>',
  'send': '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
  'printer': '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/>',
  'edit': '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
  'trash': '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  'battery': '<rect width="16" height="10" x="2" y="7" rx="2"/><line x1="22" y1="11" x2="22" y2="13"/><line x1="6" y1="11" x2="6" y2="13"/><line x1="10" y1="11" x2="10" y2="13"/>',
  'zap': '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  'shield': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  'map-pin': '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  'wind': '<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/>',
  'volume-2': '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
  'ban': '<circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>',
  'layers': '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  'info': '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
  'chevron-right': '<polyline points="9 18 15 12 9 6"/>'
};

function ico(name, extraClass = '') {
  const path = ICON_PATHS[name] || ICON_PATHS['info'];
  return `<svg class="ico ${extraClass}" viewBox="0 0 24 24" aria-hidden="true">${path}</svg>`;
}

function hydrateIcons() {
  document.querySelectorAll('[data-ico]').forEach(el => {
    if (el.dataset.icoHydrated) return;
    el.insertAdjacentHTML('afterbegin', ico(el.dataset.ico));
    el.dataset.icoHydrated = '1';
  });
  document.querySelectorAll('[data-ico-only]').forEach(el => {
    el.innerHTML = ico(el.dataset.icoOnly);
  });
  document.querySelectorAll('[data-ico-btn]').forEach(el => {
    if (el.dataset.icoHydrated) return;
    el.insertAdjacentHTML('afterbegin', ico(el.dataset.icoBtn));
    el.dataset.icoHydrated = '1';
  });
  document.querySelectorAll('.modal-close').forEach(el => {
    if (!el.innerHTML.trim()) el.innerHTML = ico('x');
  });
  document.querySelectorAll('.pw-toggle').forEach(el => {
    if (!el.innerHTML.trim()) el.innerHTML = ico('eye');
  });
  document.querySelectorAll('.mode-ico-farmer').forEach(el => {
    el.innerHTML = ico('sprout');
  });
  document.querySelectorAll('.mode-ico-tech').forEach(el => {
    el.innerHTML = ico('sliders');
  });
}

function weatherIconName(cond) {
  if (cond === 'Rainy') return 'cloud-rain';
  if (cond === 'Overcast') return 'cloud';
  if (cond === 'Partly Cloudy') return 'cloud-sun';
  return 'sun';
}

// ==================== GLOBAL STATE ====================
let currentRole = 'farmer';
let adminSetupRequired = false;
let authRole = null;       // 'farmer' | 'admin'
let interfaceMode = 'farmer'; // 'farmer' | 'technical'
let previewFarmerId = null;
let editingFarmerId = null;
let editingPlotId = null;
let pwTargetFarmerId = null;
let reviewingRequestId = null;
let currentFarmerProfile = null;
let currentFarmerTab = 'overview';
let currentRequestFilter = 'all';
let farmerStatusFilter = 'all';
let crops = [];
let farmersData = [];
let allRequestsCache = [];
let rawAuditLog = '';
let configData = {};
let lastIrrResult = null;
let lastCompareResult = null;
let lastSimResult = null;
let lastDashboardData = null;
let lastSolarTelemetry = null;
let chartInstances = {};
let confirmResolver = null;
let isSpeaking = false;

// ==================== THEME CONTROLLER ====================
function isDarkMode() {
  return document.documentElement.getAttribute('data-theme') === 'dark';
}

function chartPalette() {
  const dark = isDarkMode();
  return {
    text: dark ? '#f3f1ec' : '#141917',
    muted: dark ? '#919e98' : '#59635d',
    grid: dark ? 'rgba(255,255,255,0.07)' : 'rgba(20,25,23,0.07)',
    surface: dark ? '#131917' : '#ffffff',
    green: dark ? '#38c698' : '#0f5243',
    greenBright: dark ? '#45cf9f' : '#0f6b4b',
    sky: dark ? '#4db8ee' : '#0b6291',
    gold: dark ? '#f5b942' : '#9a4e06',
    danger: dark ? '#f57a73' : '#c42b2b',
    neutral: dark ? '#4c5753' : '#9aa39e'
  };
}

function initTheme() {
  const saved = localStorage.getItem('farmflow_theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (prefersDark ? 'dark' : 'light'), false);
}

let chartThemeInstant = false;

function chartAnimOption() {
  return chartThemeInstant ? { duration: 0 } : { duration: 420, easing: 'easeOutQuart' };
}

function applyTheme(theme, reRender = true, snap = false) {
  const root = document.documentElement;
  if (snap) {
    root.classList.add('theme-switching');
  }
  root.setAttribute('data-theme', theme);
  localStorage.setItem('farmflow_theme', theme);
  const dark = theme === 'dark';

  ['theme-toggle-admin', 'theme-toggle-farmer', 'theme-toggle-login'].forEach(id => {
    const btn = document.getElementById(id);
    if (!btn) return;
    const iconEl = btn.querySelector('.theme-icon');
    const labelEl = btn.querySelector('.theme-label');
    if (iconEl) {
      iconEl.innerHTML = ico(dark ? 'sun' : 'moon');
      if (reRender) {
        iconEl.classList.remove('pop');
        void iconEl.offsetWidth;
        iconEl.classList.add('pop');
      }
    }
    if (labelEl) labelEl.textContent = dark ? 'Light' : 'Dark';
    btn.title = dark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  });

  if (reRender) {
    chartThemeInstant = true;
    try {
      if (lastDashboardData) {
        renderCropChart(lastDashboardData.crop_distribution || {});
        renderSatisfactionChart(lastDashboardData.recent_history || []);
      }
      if (lastIrrResult && document.getElementById('irrigation-results')?.style.display !== 'none') {
        renderIrrResultChart(lastIrrResult.rows);
      }
      if (lastCompareResult && document.getElementById('compare-results')?.style.display !== 'none') {
        renderCompareChart(lastCompareResult.performance);
      }
      if (lastSimResult && document.getElementById('sim-results')?.style.display !== 'none') {
        renderSimTrendChart(lastSimResult.epochs);
      }
    } finally {
      chartThemeInstant = false;
    }
  }

  if (snap) {
    // Allow snapshot to commit cleanly before removing guard
    requestAnimationFrame(() => root.classList.remove('theme-switching'));
  }
}

let themeTransitionBusy = false;

function toggleTheme(event) {
  if (themeTransitionBusy) return;
  const next = isDarkMode() ? 'light' : 'dark';
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Fallback for browsers without View Transitions API or reduced motion preference
  if (!document.startViewTransition || reducedMotion) {
    const root = document.documentElement;
    if (!reducedMotion) {
      root.classList.add('theme-fade');
      applyTheme(next, true, false);
      setTimeout(() => root.classList.remove('theme-fade'), 620);
    } else {
      applyTheme(next, true, true);
    }
    return;
  }

  // Locate exact radial ripple origin from click or visible toggle button
  let x = window.innerWidth - 90;
  let y = 32;
  const btn = event?.currentTarget
    || ['theme-toggle-admin', 'theme-toggle-farmer', 'theme-toggle-login']
      .map(id => document.getElementById(id))
      .find(el => el && el.offsetParent !== null);

  if (btn) {
    const rect = btn.getBoundingClientRect();
    x = rect.left + rect.width / 2;
    y = rect.top + rect.height / 2;
  } else if (event && typeof event.clientX === 'number') {
    x = event.clientX;
    y = event.clientY;
  }

  const maxRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  themeTransitionBusy = true;
  const transition = document.startViewTransition(() => {
    applyTheme(next, true, true);
  });

  transition.ready.then(() => {
    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${maxRadius}px at ${x}px ${y}px)`
        ]
      },
      {
        duration: 900,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        pseudoElement: '::view-transition-new(root)'
      }
    );
  }).catch(() => {});

  transition.finished.finally(() => {
    themeTransitionBusy = false;
  });
}

// ==================== TOAST & CONFIRM MODAL ====================
function toast(message, type = 'success') {
  const stack = document.getElementById('toast-stack');
  if (!stack) return;
  const variant = typeof type === 'boolean' ? (type ? 'error' : 'success') : type;
  const iconMap = {
    success: 'check-circle',
    error: 'alert-circle',
    warning: 'alert-triangle',
    info: 'info'
  };
  const el = document.createElement('div');
  el.className = `toast-item ${variant}`;
  el.innerHTML = `${ico(iconMap[variant] || 'info')}<span>${esc(message)}</span>`;
  stack.appendChild(el);
  setTimeout(() => {
    el.classList.add('leaving');
    setTimeout(() => el.remove(), 220);
  }, 3600);
}

function confirmAction({ title = 'Confirm Action', message = 'Are you sure?', confirmText = 'Confirm', danger = false } = {}) {
  return new Promise(resolve => {
    confirmResolver = resolve;
    document.getElementById('confirm-modal-title').innerHTML = `${ico(danger ? 'alert-triangle' : 'info')} ${esc(title)}`;
    document.getElementById('confirm-modal-msg').textContent = message;
    const okBtn = document.getElementById('confirm-modal-ok');
    okBtn.textContent = confirmText;
    okBtn.className = danger ? 'btn btn-danger' : 'btn btn-primary';
    document.getElementById('confirm-modal').classList.remove('hidden');
  });
}

function resolveConfirm(result) {
  document.getElementById('confirm-modal').classList.add('hidden');
  if (confirmResolver) {
    const r = confirmResolver;
    confirmResolver = null;
    r(result);
  }
}

function playNotificationChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, ctx.currentTime);
    osc.frequency.setValueAtTime(880, ctx.currentTime + 0.11);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.38);
    osc.start();
    osc.stop(ctx.currentTime + 0.38);
  } catch { /* ignore audio errors */ }
}

// ==================== API & UTILITIES ====================
async function api(url, method = 'GET', body = null) {
  const opts = { method, headers: { 'Content-Type': 'application/json' } };
  if (body !== null) opts.body = JSON.stringify(body);
  try {
    const res = await fetch(url, opts);
    return await res.json();
  } catch {
    return { error: 'Network or server communication error' };
  }
}

function esc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function togglePw(inputId, btnEl) {
  const inp = document.getElementById(inputId);
  if (!inp) return;
  const showing = inp.type === 'text';
  inp.type = showing ? 'password' : 'text';
  if (btnEl) {
    btnEl.innerHTML = ico(showing ? 'eye' : 'eye-off');
    btnEl.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
  }
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('hidden');
}

function initials(name) {
  return String(name || 'U').trim().split(/\s+/).slice(0, 2).map(p => p[0] || '').join('').toUpperCase() || 'U';
}

// ==================== AUTH & NAVIGATION ====================
function switchRole(role) {
  currentRole = role;
  const fTab = document.getElementById('tab-farmer');
  const aTab = document.getElementById('tab-admin');
  fTab.classList.toggle('active', role === 'farmer');
  fTab.setAttribute('aria-selected', String(role === 'farmer'));
  aTab.classList.toggle('active', role === 'admin');
  aTab.setAttribute('aria-selected', String(role === 'admin'));
  document.getElementById('farmer-login-form').style.display = role === 'farmer' ? 'block' : 'none';
  document.getElementById('admin-login-form').style.display = role === 'admin' ? 'block' : 'none';
}

function quickFillFarmer() {
  document.getElementById('farmer-id-input').value = 'JAI101';
  document.getElementById('farmer-pass-input').value = 'jaivin';
  document.getElementById('farmer-error').style.display = 'none';
  toast('Demo farmer credentials filled (JAI101 / jaivin)', 'info');
}

function quickFillAdmin() {
  document.getElementById('admin-user-input').value = 'jaivin';
  document.getElementById('admin-pass-input').value = 'jaivin';
  document.getElementById('admin-error').style.display = 'none';
  toast('Demo coordinator credentials filled (jaivin / jaivin)', 'info');
}

function focusLoginCard(event, role = null, autoFill = false) {
  if (event) event.preventDefault();
  if (role === 'farmer' || role === 'admin') switchRole(role);
  if (autoFill && role === 'farmer') quickFillFarmer();
  if (autoFill && role === 'admin') quickFillAdmin();
  const card = document.getElementById('auth-card');
  if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  setTimeout(() => {
    const targetId = autoFill
      ? (currentRole === 'admin' ? 'admin-login-btn' : 'farmer-login-btn')
      : (currentRole === 'admin' ? 'admin-user-input' : 'farmer-id-input');
    const el = document.getElementById(targetId);
    if (el) el.focus({ preventScroll: true });
    const authBox = document.querySelector('.landing-auth-card');
    if (authBox) {
      authBox.classList.remove('pulse-focus');
      void authBox.offsetWidth;
      authBox.classList.add('pulse-focus');
    }
  }, 380);
}

function selectDemoRole(role) {
  switchRole(role);
  if (role === 'farmer') quickFillFarmer();
  else quickFillAdmin();
  const authBox = document.querySelector('.landing-auth-card');
  if (authBox) {
    authBox.classList.remove('pulse-focus');
    void authBox.offsetWidth;
    authBox.classList.add('pulse-focus');
  }
  const btn = document.getElementById(role === 'admin' ? 'admin-login-btn' : 'farmer-login-btn');
  if (btn) btn.focus({ preventScroll: true });
}

function smoothScrollTop(event) {
  if (event) event.preventDefault();
  closeNavMenus();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleNavDropdown(event) {
  if (event) event.stopPropagation();
  const btn = document.getElementById('ff-explore-btn');
  const menu = document.getElementById('ff-explore-menu');
  if (!btn || !menu) return;
  const open = !menu.classList.contains('open');
  menu.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', String(open));
}

function closeNavMenus() {
  const btn = document.getElementById('ff-explore-btn');
  const menu = document.getElementById('ff-explore-menu');
  if (menu) menu.classList.remove('open');
  if (btn) btn.setAttribute('aria-expanded', 'false');
  toggleMobileLandingMenu(false);
}

function toggleMobileLandingMenu(forceState) {
  const btn = document.getElementById('ff-mobile-toggle');
  const drawer = document.getElementById('ff-mobile-menu');
  const backdrop = document.getElementById('ff-mobile-backdrop');
  if (!btn || !drawer || !backdrop) return;
  const open = typeof forceState === 'boolean' ? forceState : !drawer.classList.contains('open');
  drawer.classList.toggle('open', open);
  drawer.setAttribute('aria-hidden', String(!open));
  backdrop.classList.toggle('open', open);
  btn.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', String(open));
}

function moveNavPillTo(targetEl) {
  const container = document.getElementById('ff-nav-links');
  const pill = document.getElementById('ff-nav-pill-bg');
  if (!container || !pill || !targetEl) return;
  if (targetEl.offsetParent === null) {
    pill.style.opacity = '0';
    return;
  }
  const cRect = container.getBoundingClientRect();
  const tRect = targetEl.getBoundingClientRect();
  pill.style.width = `${tRect.width}px`;
  pill.style.transform = `translateX(${tRect.left - cRect.left - container.clientLeft - 4}px)`;
  pill.style.opacity = '1';
}

function initLandingMenuBar() {
  const nav = document.getElementById('ff-top-nav');
  const progFill = document.getElementById('ff-scroll-progress-fill');
  const backTop = document.getElementById('ff-back-top');
  const navContainer = document.getElementById('ff-nav-links');
  const navItems = Array.from(document.querySelectorAll('.ff-nav-links .ff-nav-item[data-nav-section]'));
  const allHoverItems = Array.from(document.querySelectorAll('.ff-nav-links .ff-nav-item'));

  let activeNavEl = null;

  // Hover sliding highlight pill
  if (navContainer) {
    allHoverItems.forEach(item => {
      item.addEventListener('mouseenter', () => moveNavPillTo(item));
      item.addEventListener('focus', () => moveNavPillTo(item));
    });
    navContainer.addEventListener('mouseleave', () => {
      if (activeNavEl) moveNavPillTo(activeNavEl);
      else {
        const pill = document.getElementById('ff-nav-pill-bg');
        if (pill) pill.style.opacity = '0';
      }
    });
  }

  // Close Explore dropdown on outside click
  document.addEventListener('click', e => {
    const wrap = document.getElementById('ff-explore-wrap');
    if (wrap && !wrap.contains(e.target)) {
      document.getElementById('ff-explore-menu')?.classList.remove('open');
      document.getElementById('ff-explore-btn')?.setAttribute('aria-expanded', 'false');
    }
  });

  // Scroll-spy for active menu pill
  if ('IntersectionObserver' in window && navItems.length) {
    const sectionMap = new Map();
    navItems.forEach(el => {
      const sec = document.getElementById(el.dataset.navSection);
      if (sec) sectionMap.set(sec, el);
    });
    const spy = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const item = sectionMap.get(entry.target);
          if (!item) return;
          navItems.forEach(n => n.classList.remove('active'));
          item.classList.add('active');
          activeNavEl = item;
          moveNavPillTo(item);
        }
      });
    }, { rootMargin: '-32% 0px -56% 0px', threshold: 0 });
    sectionMap.forEach((_, sec) => spy.observe(sec));
  }

  // Scroll progress bar, sticky nav elevation, back-to-top button, and gentle photo parallax
  const heroImg = document.getElementById('ff-hero-parallax-img');
  const storyImg = document.getElementById('ff-story-parallax-img');
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ticking = false;

  const updateOnScroll = () => {
    ticking = false;
    const y = window.scrollY || 0;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (nav) nav.classList.toggle('scrolled', y > 20);
    if (progFill) progFill.style.width = `${Math.min(100, Math.max(0, (y / maxScroll) * 100)).toFixed(2)}%`;
    if (backTop) backTop.classList.toggle('visible', y > 540);

    if (!reducedMotion && document.getElementById('login-page')?.classList.contains('active')) {
      if (heroImg && y < 900) {
        const shift = (y * 0.045).toFixed(1);
        heroImg.style.transform = `scale(1.06) translateY(${shift}px)`;
      }
      if (storyImg) {
        const rect = storyImg.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const prog = (rect.top / window.innerHeight) - 0.5;
          storyImg.style.transform = `scale(1.06) translateY(${(prog * -18).toFixed(1)}px)`;
        }
      }
    }
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateOnScroll);
    }
  }, { passive: true });
  window.addEventListener('resize', () => {
    if (activeNavEl) moveNavPillTo(activeNavEl);
  }, { passive: true });
  updateOnScroll();
}

function initLandingCounters() {
  const els = document.querySelectorAll('#login-page [data-count-to]');
  if (!els.length) return;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const runCount = el => {
    const target = parseInt(el.dataset.countTo, 10) || 0;
    const suffix = el.dataset.countSuffix || '';
    if (reducedMotion || target === 0) {
      el.textContent = `${target}${suffix}`;
      return;
    }
    const duration = 900;
    const start = performance.now();
    const step = now => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = `${target}${suffix}`;
    };
    requestAnimationFrame(step);
  };

  if (!('IntersectionObserver' in window)) {
    els.forEach(runCount);
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        runCount(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  els.forEach(el => io.observe(el));
}

function initLandingNavScroll() {
  initLandingMenuBar();
  initLandingCounters();
}

// ==================== INTERACTIVE FAIR-SHARE SIMULATOR ====================
const FAIRNESS_FARMS = [
  { name: "Asha's Rice Field", position: 'Near pump', crop: 'Rice (thirsty)', demand: 45 },
  { name: "Raju's Tomato Plot", position: 'Middle of canal', crop: 'Tomatoes', demand: 32 },
  { name: "Dev's Groundnut Field", position: 'Far end of canal', crop: 'Groundnuts', demand: 23 }
];

function computeFairShareAllocation(totalSupply) {
  // Exact need-weighted Nash bargaining water-filling allocation (w_i = demand_i)
  const totalDemand = FAIRNESS_FARMS.reduce((s, f) => s + f.demand, 0);
  const ratio = Math.min(1, Math.max(0, totalSupply / totalDemand));
  return FAIRNESS_FARMS.map(f => +(f.demand * ratio).toFixed(1));
}

function renderSimBars(containerId, allocations) {
  const wrap = document.getElementById(containerId);
  if (!wrap) return;
  let healthyCount = 0;

  wrap.innerHTML = FAIRNESS_FARMS.map((farm, idx) => {
    const got = allocations[idx];
    const pct = Math.min(100, Math.round((got / farm.demand) * 100));
    if (pct >= 25) healthyCount++;

    let barClass = 'full';
    let pctClass = 'ok';
    let statusLabel = 'Happy & watered';
    if (pct === 0) {
      barClass = 'dry';
      pctClass = 'dry';
      statusLabel = 'Completely dry!';
    } else if (pct < 35) {
      barClass = 'low';
      pctClass = 'low';
      statusLabel = 'Very thirsty';
    } else if (pct < 65) {
      barClass = 'good';
      pctClass = 'low';
      statusLabel = 'Kept safe';
    }

    return `
      <div class="ff-fb-item">
        <div class="ff-fb-top">
          <span class="ff-fb-name">${esc(farm.name)}</span>
          <span class="ff-fb-pct ${pctClass}">${pct}% watered</span>
        </div>
        <div class="ff-fb-meta">
          <span>${esc(farm.position)} &middot; ${esc(farm.crop)}</span>
          <span>${statusLabel}</span>
        </div>
        <div class="ff-fb-track">
          <div class="ff-fb-fill ${barClass}" style="width:${pct}%"></div>
        </div>
      </div>`;
  }).join('');

  return healthyCount;
}

function setFairnessPreset(val) {
  const slider = document.getElementById('fairness-slider');
  if (slider) slider.value = String(val);
  updateFairnessDemo(val);
}

function updateFairnessDemo(rawVal) {
  const supplyPct = Math.max(25, Math.min(100, parseInt(rawVal, 10) || 55));
  const pill = document.getElementById('fairness-supply-pill');
  if (pill) {
    pill.textContent = supplyPct >= 100 ? 'Plenty (100% of need)' : `${supplyPct}% of total need`;
  }

  document.querySelectorAll('.ff-preset-btn').forEach(btn => {
    btn.classList.toggle('active', parseInt(btn.dataset.val, 10) === supplyPct);
  });

  // First-Come First-Served
  let remaining = supplyPct;
  const fcfsAllocs = FAIRNESS_FARMS.map(f => {
    const give = Math.min(f.demand, remaining);
    remaining = Math.max(0, +(remaining - give).toFixed(1));
    return +give.toFixed(1);
  });

  // FarmFlow Fair-Share (Need-Weighted Nash Bargaining)
  const nashAllocs = computeFairShareAllocation(supplyPct);

  const fcfsSafe = renderSimBars('fcfs-bars-container', fcfsAllocs);
  const nashSafe = renderSimBars('nash-bars-container', nashAllocs);
  const fcfsDryCount = fcfsAllocs.filter(a => a === 0).length;

  const fcfsBadge = document.getElementById('fcfs-saved-badge');
  const nashBadge = document.getElementById('nash-saved-badge');
  const insight = document.getElementById('fairness-insight-text');

  if (fcfsBadge) {
    fcfsBadge.textContent = fcfsDryCount > 0 ? `${fcfsDryCount} farm${fcfsDryCount > 1 ? 's' : ''} left dry` : '3 of 3 watered';
    fcfsBadge.className = `badge ${fcfsDryCount > 0 ? 'badge-red' : 'badge-green'}`;
  }
  if (nashBadge) {
    nashBadge.textContent = `${nashSafe} of 3 protected`;
    nashBadge.className = 'badge badge-green';
  }
  if (insight) {
    if (supplyPct >= 95) {
      insight.textContent = 'When the canal is full, every neighbor gets all the water their crops need — under both systems.';
    } else if (fcfsDryCount >= 2) {
      insight.textContent = `At ${supplyPct}% water, first-come leaves ${fcfsDryCount} farms completely dry! FarmFlow shares every drop so all three crops survive.`;
    } else if (fcfsDryCount === 1) {
      insight.textContent = `At ${supplyPct}% water, the old way leaves Dev's far-end field at 0%. FarmFlow keeps all three farms safely watered.`;
    } else {
      insight.textContent = `At ${supplyPct}% water, first-come favors the nearest farm while shrinking the rest. FarmFlow gives every crop an even ${supplyPct}% share.`;
    }
  }
}

function initLandingReveals() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('in-view'));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
}

async function loadLoginTelemetryPreview() {
  const tel = await api('/api/solar-battery');
  if (!tel || tel.error) return;

  const soc = Math.round(Number(tel.battery_soc_pct ?? 0));
  const watts = Number(tel.solar_generation_watts ?? 0);
  const weather = tel.weather || 'Sunny';
  const safe = !!tel.pump_interlock_safe;

  const weatherFriendly = {
    'Sunny': 'Bright sun — great for free pumping',
    'Partly Cloudy': 'Mild sun & passing clouds',
    'Overcast': 'Cloudy sky — using battery backup',
    'Rainy': 'Rainy — nature waters for free'
  };

  const wEl = document.getElementById('ltc-weather');
  const sEl = document.getElementById('ltc-soc');
  const vEl = document.getElementById('ltc-volt');
  const gEl = document.getElementById('ltc-gen');
  const pEl = document.getElementById('ltc-status');
  if (wEl) wEl.textContent = weather;
  if (sEl) sEl.textContent = `${soc}%`;
  if (vEl) vEl.textContent = `${tel.battery_voltage ?? '--'} V`;
  if (gEl) gEl.textContent = `${watts.toLocaleString()} W`;
  if (pEl) {
    pEl.textContent = safe ? 'Safe' : 'Resting';
    pEl.style.color = safe ? '#86efac' : '#fde047';
  }

  const sHint = document.getElementById('ltc-soc-hint');
  const gHint = document.getElementById('ltc-gen-hint');
  const wHint = document.getElementById('ltc-weather-hint');
  const pHint = document.getElementById('ltc-status-hint');
  if (sHint) sHint.textContent = soc >= 60 ? 'Plenty of backup power' : (soc >= 25 ? 'Steady reserve' : 'Low — recharging');
  if (gHint) gHint.textContent = watts >= 2000 ? 'Strong sunlight now' : (watts >= 600 ? 'Gentle charging' : 'Low light — saved power');
  if (wHint) wHint.textContent = weather === 'Rainy' ? 'Saving canal water' : 'Live station sky';
  if (pHint) pHint.textContent = safe ? 'Ready to water safely' : 'Paused to save battery';

  // Sync hero floating pills
  const hSkyIco = document.getElementById('hero-sky-ico');
  const hSkyLbl = document.getElementById('hero-sky-label');
  const hSkySub = document.getElementById('hero-sky-sub');
  const hSocVal = document.getElementById('hero-soc-val');
  const hSocBar = document.getElementById('hero-soc-bar');
  const hSocNote = document.getElementById('hero-soc-note');

  if (hSkyIco) hSkyIco.innerHTML = ico(weatherIconName(weather));
  if (hSkyLbl) hSkyLbl.textContent = weather;
  if (hSkySub) hSkySub.textContent = weatherFriendly[weather] || 'Live station weather';
  if (hSocVal) hSocVal.textContent = `${soc}%`;
  if (hSocBar) hSocBar.style.width = `${Math.max(4, Math.min(100, soc))}%`;
  if (hSocNote) hSocNote.textContent = safe ? (soc >= 60 ? 'Plenty of power stored' : 'Ready for gentle watering') : 'Resting to protect battery';
}

async function farmerLogin() {
  const id = document.getElementById('farmer-id-input').value.trim();
  const pw = document.getElementById('farmer-pass-input').value;
  const errEl = document.getElementById('farmer-error');
  const btn = document.getElementById('farmer-login-btn');
  errEl.style.display = 'none';
  if (!id || !pw) {
    errEl.textContent = 'Please enter your Farmer ID and password.';
    errEl.style.display = 'block';
    return;
  }
  btn.disabled = true;
  btn.textContent = 'Signing in…';
  const res = await api('/api/auth/farmer/login', 'POST', { farmerId: id, password: pw });
  btn.disabled = false;
  btn.textContent = 'Open Farmer Mode';
  if (res.ok) {
    showFarmer(res.name);
  } else {
    errEl.textContent = res.error || 'Login failed.';
    errEl.style.display = 'block';
  }
}

async function adminLogin() {
  const username = document.getElementById('admin-user-input').value.trim();
  const password = document.getElementById('admin-pass-input').value;
  const errEl = document.getElementById('admin-error');
  const btn = document.getElementById('admin-login-btn');
  errEl.style.display = 'none';

  const isSetup = adminSetupRequired;
  if (isSetup) {
    const confirmPw = document.getElementById('admin-confirm-input').value;
    if (!username) {
      errEl.textContent = 'Please enter an admin username.';
      errEl.style.display = 'block';
      return;
    }
    if (password !== confirmPw) {
      errEl.textContent = 'Passwords do not match.';
      errEl.style.display = 'block';
      return;
    }
    if (password.length < 10) {
      errEl.textContent = 'Password must be at least 10 characters.';
      errEl.style.display = 'block';
      return;
    }
    const setupRes = await api('/api/auth/admin/setup', 'POST', { username, password });
    if (!setupRes.ok) {
      errEl.textContent = setupRes.error || 'Setup failed.';
      errEl.style.display = 'block';
      return;
    }
  }

  btn.disabled = true;
  btn.textContent = 'Signing in…';
  const res = await api('/api/auth/admin/login', 'POST', { username, password });
  btn.disabled = false;
  btn.textContent = isSetup ? 'Create Admin Account' : 'Open Edge Coordinator';
  if (res.ok) {
    showAdmin(res.username || username);
  } else {
    errEl.textContent = res.error || 'Invalid credentials.';
    errEl.style.display = 'block';
  }
}

async function logout() {
  if (isSpeaking && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    isSpeaking = false;
  }
  await api('/api/auth/logout', 'POST');
  authRole = null;
  previewFarmerId = null;
  currentFarmerProfile = null;
  document.documentElement.removeAttribute('data-interface');
  document.querySelectorAll('#login-page input').forEach(i => i.value = '');
  document.getElementById('notif-drawer').classList.remove('open');
  toggleSidebar(false);
  showPage('login-page');
  loadLoginTelemetryPreview();
}

function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  const stack = document.getElementById('toast-stack');
  if (stack && id !== 'login-page') stack.innerHTML = '';
}

function syncModeButtons() {
  document.documentElement.setAttribute('data-interface', interfaceMode);
  document.querySelectorAll('.mode-switch-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mode === interfaceMode);
  });
  const coordSwitch = document.getElementById('farmer-coord-switch');
  if (coordSwitch) {
    coordSwitch.style.display = authRole === 'admin' ? 'inline-flex' : 'none';
  }
}

async function switchInterfaceMode(mode) {
  if (mode !== 'farmer' && mode !== 'coordinator') return;

  // Strict role separation: Farmers cannot access Edge Coordinator view
  if (authRole !== 'admin') {
    interfaceMode = 'farmer';
    syncModeButtons();
    showPage('farmer-page');
    toast('Edge Coordinator access is restricted to coordinator accounts.', 'warning');
    return;
  }

  interfaceMode = mode;
  syncModeButtons();
  document.getElementById('notif-drawer')?.classList.remove('open');
  toggleSidebar(false);

  if (mode === 'coordinator') {
    showPage('admin-page');
    loadDashboard();
    toast('Switched to Edge Coordinator', 'info');
  } else {
    const fName = document.getElementById('admin-username-display')?.textContent || 'Coordinator';
    document.getElementById('farmer-username-display').textContent = fName;
    document.getElementById('farmer-avatar').textContent = initials(fName);
    showPage('farmer-page');
    await loadFarmerPortal();
    toast('Previewing Farmer Mode', 'info');
  }
}

function showAdmin(username) {
  authRole = 'admin';
  currentRole = 'admin';
  interfaceMode = 'coordinator';
  syncModeButtons();
  document.getElementById('admin-username-display').textContent = username;
  const av = document.getElementById('admin-avatar');
  if (av) av.textContent = initials(username);
  showPage('admin-page');
  loadDashboard();
  loadConfig();
  loadNotifications();
}

function showFarmer(name) {
  authRole = 'farmer';
  currentRole = 'farmer';
  interfaceMode = 'farmer';
  syncModeButtons();
  document.getElementById('farmer-username-display').textContent = name;
  const av = document.getElementById('farmer-avatar');
  if (av) av.textContent = initials(name);
  showPage('farmer-page');
  loadFarmerPortal();
  loadNotifications();
}

function toggleSidebar(forceState) {
  const sb = document.getElementById('admin-sidebar');
  const bd = document.getElementById('sidebar-backdrop');
  if (!sb || !bd) return;
  const open = typeof forceState === 'boolean' ? forceState : !sb.classList.contains('open');
  sb.classList.toggle('open', open);
  bd.classList.toggle('open', open);
}

function showSection(name) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
  const sec = document.getElementById('section-' + name);
  if (sec) sec.classList.add('active');
  const nav = document.getElementById('nav-' + name);
  if (nav) nav.classList.add('active');
  toggleSidebar(false);

  if (name === 'dashboard') loadDashboard();
  if (name === 'requests') loadRequests(currentRequestFilter);
  if (name === 'farmers') loadFarmers();
  if (name === 'run-irrigation') renderIrrSolarBanner();
  if (name === 'config') loadConfig();
  if (name === 'audit') loadAudit();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== NOTIFICATIONS ====================
async function loadNotifications() {
  const data = await api('/api/notifications');
  if (!data || data.error) return;

  const count = data.unreadCount || 0;
  // Logged-in user: keep mode sync on notification clicks for admin
  const badgeId = authRole === 'admin' ? 'admin-notif-count' : 'farmer-notif-count';
  const countEl = document.getElementById(badgeId);
  if (countEl) {
    countEl.textContent = count > 99 ? '99+' : String(count);
    countEl.style.display = count > 0 ? 'flex' : 'none';
  }

  const sideBadge = document.getElementById('side-req-badge');
  if (sideBadge && currentRole === 'admin') {
    sideBadge.textContent = count > 99 ? '99+' : String(count);
    sideBadge.style.display = count > 0 ? 'inline-block' : 'none';
  }

  const listEl = document.getElementById('notif-list');
  if (!listEl) return;

  if (!data.notifications || !data.notifications.length) {
    listEl.innerHTML = `<div class="empty-state"><div class="empty-state-ico">${ico('bell')}</div><strong>All caught up</strong><span>No notifications yet.</span></div>`;
    return;
  }

  listEl.innerHTML = data.notifications.map(n => {
    const iconName = n.type === 'emergency' ? 'alert-triangle' : (n.type === 'warning' ? 'alert-circle' : (n.type === 'success' ? 'check-circle' : 'bell'));
    const safeId = esc(n.id);
    const safeLink = esc(n.link || '');
    return `
      <div class="notif-item ${!n.read ? 'unread' : ''}" onclick="handleNotifClick('${safeId}','${safeLink}')">
        <div class="notif-item-ico ${esc(n.type || 'info')}">${ico(iconName)}</div>
        <div style="min-width:0;flex:1">
          <div style="font-weight:${n.read ? '600' : '700'};color:var(--text)">${esc(n.title)}</div>
          <div style="font-size:0.77rem;color:var(--text-muted);margin-top:2px;line-height:1.4">${esc(n.message)}</div>
          <div class="notif-time">${new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} &middot; ${new Date(n.timestamp).toLocaleDateString()}</div>
        </div>
      </div>`;
  }).join('');
}

function toggleNotifDrawer() {
  const drawer = document.getElementById('notif-drawer');
  drawer.classList.toggle('open');
  if (drawer.classList.contains('open')) loadNotifications();
}

async function markAllNotifsRead() {
  await api('/api/notifications/mark-read', 'POST', {});
  loadNotifications();
}

async function handleNotifClick(notifId, link) {
  await api('/api/notifications/mark-read', 'POST', { id: notifId });
  loadNotifications();
  if (link === '#requests' && currentRole === 'admin') {
    showSection('requests');
    document.getElementById('notif-drawer').classList.remove('open');
  }
}

document.addEventListener('click', e => {
  const drawer = document.getElementById('notif-drawer');
  if (!drawer || !drawer.classList.contains('open')) return;
  if (!drawer.contains(e.target) && !e.target.closest('.btn-notif')) {
    drawer.classList.remove('open');
  }
});

// ==================== SOLAR TELEMETRY ====================
function renderSolarTelemetry(tel) {
  if (!tel) return;
  lastSolarTelemetry = tel;

  const soc = Number(tel.battery_soc_pct ?? 85);
  const socEl = document.getElementById('battery-soc-val');
  if (socEl) socEl.textContent = soc.toFixed(1).replace(/\.0$/, '');

  const fill = document.getElementById('battery-fill');
  if (fill) {
    fill.style.width = Math.min(100, Math.max(6, soc)) + '%';
    fill.style.background = soc >= 60 ? '#22c55e' : (soc >= 25 ? '#f59e0b' : '#ef4444');
  }

  const vEl = document.getElementById('battery-voltage-val');
  if (vEl) vEl.textContent = `${tel.battery_voltage ?? '--'} V`;
  const capSub = document.getElementById('battery-capacity-sub');
  if (capSub) capSub.textContent = `${tel.battery_capacity_kwh ?? 12} kWh LiFePO4 (${tel.battery_health_pct ?? 98}% health)`;

  const wEl = document.getElementById('solar-watts-val');
  if (wEl) wEl.textContent = `${Number(tel.solar_generation_watts ?? 0).toLocaleString()} W`;
  const irrSub = document.getElementById('solar-irradiance-sub');
  if (irrSub) irrSub.textContent = `Irradiance: ${tel.solar_irradiance_wm2 ?? 0} W/m² (${((tel.panel_capacity_watts || 4000) / 1000).toFixed(1)} kW)`;

  const stateEl = document.getElementById('battery-state-text');
  if (stateEl) {
    const flow = tel.net_battery_flow_watts || 0;
    if (flow > 50) {
      stateEl.textContent = `Charging +${(flow / 1000).toFixed(2)} kW${tel.runtime_hours ? ` (~${tel.runtime_hours}h full)` : ''}`;
    } else if (flow < -50) {
      stateEl.textContent = `Discharging -${(Math.abs(flow) / 1000).toFixed(2)} kW${tel.runtime_hours ? ` (~${tel.runtime_hours}h left)` : ''}`;
    } else {
      stateEl.textContent = 'Balanced / Standby';
    }
  }

  const lockEl = document.getElementById('solar-lock-status');
  const runSub = document.getElementById('solar-runtime-sub');
  if (lockEl) {
    if (tel.pump_interlock_safe) {
      lockEl.textContent = 'Power Safe';
      lockEl.style.color = '#86efac';
      if (runSub) runSub.textContent = 'Ready for 5HP pump cycle';
    } else {
      lockEl.textContent = 'Interlock Active';
      lockEl.style.color = '#fde047';
      if (runSub) runSub.textContent = 'Battery below 20% reserve';
    }
  }

  document.querySelectorAll('.weather-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.weather === tel.weather);
  });

  renderIrrSolarBanner();
}

function renderIrrSolarBanner() {
  const host = document.getElementById('irr-solar-status-banner');
  if (!host || !lastSolarTelemetry) return;
  const tel = lastSolarTelemetry;
  const safe = !!tel.pump_interlock_safe;
  host.innerHTML = `
    <div class="alert-banner ${safe ? 'alert-banner-success' : 'alert-banner-warn'}">
      <div class="alert-banner-left">
        <div class="alert-banner-ico">${ico(safe ? 'zap' : 'alert-triangle')}</div>
        <div>
          <strong style="font-size:0.9rem">${safe ? 'Solar Microgrid Ready for Pumping' : 'Low Battery Safety Interlock Active'}</strong>
          <div style="font-size:0.8rem;color:var(--text-secondary);margin-top:2px">
            Battery SoC: <strong class="mono">${tel.battery_soc_pct}%</strong> (${tel.battery_voltage}V) &middot; PV Output: <strong class="mono">${Number(tel.solar_generation_watts).toLocaleString()} W</strong> &middot; Weather: <strong>${esc(tel.weather)}</strong>
          </div>
        </div>
      </div>
      <span class="badge ${safe ? 'badge-green' : 'badge-amber'}">${safe ? 'Interlock Clear' : 'Reserve Protected'}</span>
    </div>`;
}

async function setWeather(weatherName) {
  const res = await api('/api/solar-battery/weather', 'POST', { weather: weatherName });
  if (res.ok) {
    renderSolarTelemetry(res.telemetry);
    toast(`Weather set to ${weatherName} (ET0: ${res.config.reference_et0_mm_day} mm/day)`);
    if (document.getElementById('admin-page').classList.contains('active')) loadDashboard();
    if (document.getElementById('farmer-page').classList.contains('active')) loadFarmerPortal();
  } else {
    toast(res.error || 'Failed to update weather condition', 'error');
  }
}

// ==================== ADMIN DASHBOARD ====================
async function loadDashboard() {
  const data = await api('/api/dashboard');
  if (!data || data.error) return;
  lastDashboardData = data;
  farmersData = data.farmers || [];

  renderSolarTelemetry(data.solar_telemetry);

  const pending = data.pending_requests_count || 0;
  document.getElementById('dashboard-stats').innerHTML = `
    <div class="stat-card">
      <div class="stat-card-top">
        <span class="stat-label">Active Farmers</span>
        <span class="stat-icon">${ico('users')}</span>
      </div>
      <div class="stat-value">${data.active || 0}</div>
      <div class="stat-sub">${data.total_farmers || 0} total registered &middot; ${data.total_area_acres || 0} ac</div>
    </div>
    <div class="stat-card">
      <div class="stat-card-top">
        <span class="stat-label">Pending Requests</span>
        <span class="stat-icon ${pending > 0 ? 'gold' : ''}">${ico('inbox')}</span>
      </div>
      <div class="stat-value" style="color:${pending > 0 ? 'var(--gold)' : 'var(--text)'}">${pending}</div>
      <div class="stat-sub">${pending > 0 ? 'Awaiting coordinator action' : 'All requests reviewed'}</div>
    </div>
    <div class="stat-card">
      <div class="stat-card-top">
        <span class="stat-label">Est. Daily Demand</span>
        <span class="stat-icon sky">${ico('droplets')}</span>
      </div>
      <div class="stat-value">${Number(data.est_daily_need_litres || 0).toLocaleString()}<span class="stat-unit">L/day</span></div>
      <div class="stat-sub">${(Number(data.est_daily_need_litres || 0) === 0 && data.solar_telemetry?.weather === 'Rainy') ? 'Rainfall covers today\'s ETc' : 'FAO-56 Penman-Monteith ETc'}</div>
    </div>
    <div class="stat-card">
      <div class="stat-card-top">
        <span class="stat-label">Cycles Recorded</span>
        <span class="stat-icon">${ico('activity')}</span>
      </div>
      <div class="stat-value">${data.irrigation_runs || 0}</div>
      <div class="stat-sub">${Number(data.total_allocated_all_time || 0).toLocaleString()} L total allocated</div>
    </div>`;

  renderCropChart(data.crop_distribution || {});
  renderSatisfactionChart(data.recent_history || []);
  renderAdminDigitalTwin(farmersData, data.solar_telemetry);

  // Farmer summary table
  const host = document.getElementById('dashboard-farmer-list');
  if (!farmersData.length) {
    host.innerHTML = `<div class="empty-state"><div class="empty-state-ico">${ico('users')}</div><strong>No active farmers yet</strong><span>Add farmers in Farmers &amp; Access to begin monitoring water demand.</span></div>`;
    return;
  }

  const rows = farmersData.map(f => {
    let moistureBadge = '<span class="badge badge-green">Optimal</span>';
    if (f.moisture_status === 'critical_deficit') moistureBadge = '<span class="badge badge-red">Critical Deficit</span>';
    else if (f.moisture_status === 'moderate_deficit') moistureBadge = '<span class="badge badge-amber">Moderate Deficit</span>';

    return `<tr>
      <td><code class="mono">${esc(f.id)}</code></td>
      <td><strong>${esc(f.name)}</strong></td>
      <td><span class="badge badge-neutral">${esc(f.crop)}</span></td>
      <td class="mono">${f.area_acres} ac</td>
      <td>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="mono" style="font-weight:600">${f.last_soil_moisture != null ? f.last_soil_moisture + '%' : 'N/A'}</span>
          ${moistureBadge}
        </div>
      </td>
      <td class="mono"><strong>${Number(f.daily_water_estimate).toLocaleString()} L/d</strong></td>
      <td class="mono">${f.crop_coefficient}</td>
      <td class="mono">${f.epochs_served}</td>
    </tr>`;
  }).join('');

  host.innerHTML = `
    <div class="table-wrap">
      <table>
        <thead><tr>
          <th>ID</th><th>Farmer</th><th>Crop</th><th>Area</th><th>Soil Moisture</th><th>Daily Need</th><th>Kc</th><th>Cycles</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;
}

function renderAdminDigitalTwin(farmers, solar) {
  const rotor = document.getElementById('admin-dt-rotor');
  const pumpStatus = document.getElementById('admin-dt-pump-status');
  const pipeAnim = document.getElementById('dt-pipe-anim');
  const valveList = document.getElementById('admin-dt-valves');
  const flowEl = document.getElementById('admin-dt-flow-rate');

  const pumpSafe = solar ? !!solar.pump_interlock_safe : true;
  if (rotor) rotor.classList.toggle('active', pumpSafe);
  if (pipeAnim) pipeAnim.classList.toggle('idle', !pumpSafe);
  if (pumpStatus) {
    pumpStatus.textContent = pumpSafe ? 'Impeller Ready • Powered' : 'Standby • Low Battery';
    pumpStatus.style.color = pumpSafe ? '#86efac' : '#fde047';
  }
  if (flowEl && configData.valve_flow_lpm) {
    flowEl.textContent = `${configData.valve_flow_lpm} L/min`;
  }

  if (!valveList) return;
  if (!farmers || !farmers.length) {
    valveList.innerHTML = `<div class="dt-valve-chip"><span style="opacity:.7">No active field valves registered</span></div>`;
    return;
  }

  valveList.innerHTML = farmers.map(f => {
    const hydrated = f.last_soil_moisture != null && f.last_soil_moisture >= 55;
    const critical = f.last_soil_moisture != null && f.last_soil_moisture < 35;
    const badgeClass = critical ? 'badge-red' : (hydrated ? 'badge-sky' : 'badge-neutral');
    const badgeText = critical ? 'Dry • Priority' : (hydrated ? 'Satisfied' : 'Standby');
    return `
      <div class="dt-valve-chip ${hydrated ? 'active' : ''}" data-valve-id="${esc(f.id)}">
        <div style="min-width:0">
          <div style="font-weight:700;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Valve-${esc(f.id)} <span style="font-weight:400;opacity:.72">(${esc(f.name)})</span></div>
          <div style="font-size:0.71rem;color:rgba(187,230,204,0.78)">${esc(f.crop)} &middot; ${f.area_acres} ac</div>
        </div>
        <span class="badge ${badgeClass}">${badgeText}</span>
      </div>`;
  }).join('');
}

function pulseCanalFlow() {
  const pipe = document.getElementById('dt-pipe-anim');
  const valves = document.querySelectorAll('#admin-dt-valves .dt-valve-chip');
  if (pipe) {
    pipe.classList.remove('idle');
    pipe.classList.add('fast');
    setTimeout(() => pipe.classList.remove('fast'), 3800);
  }
  valves.forEach((v, i) => {
    setTimeout(() => v.classList.add('pulse'), i * 180);
    setTimeout(() => v.classList.remove('pulse'), 3600);
  });
  playNotificationChime();
  toast('Hydraulic test pulse sent through main canal manifold', 'info');
}

// ==================== CHARTS (ALL THEME-AWARE) ====================
function destroyChartSafe(canvasId, key) {
  const canvas = document.getElementById(canvasId);
  if (typeof Chart !== 'undefined' && Chart.getChart && canvas) {
    const existing = Chart.getChart(canvas);
    if (existing) existing.destroy();
  } else if (chartInstances[key]) {
    chartInstances[key].destroy();
  }
}

function renderCropChart(dist) {
  const container = document.getElementById('crop-chart-box');
  if (!container) return;
  const labels = Object.keys(dist || {});
  const values = Object.values(dist || {});
  const total = values.reduce((a, b) => a + b, 0);
  const colors = isDarkMode()
    ? ['#38c698', '#4db8ee', '#f5b942', '#b39ddb', '#4fd1c5', '#f57a73', '#a7d158']
    : ['#0f5243', '#0b6291', '#c06a07', '#6c4d9e', '#0f766e', '#c42b2b', '#5d7c1e'];

  const badge = document.getElementById('crop-total-badge');
  if (badge) badge.textContent = `${total} Plot${total === 1 ? '' : 's'}`;

  if (!labels.length || total === 0) {
    container.innerHTML = `<div class="empty-state" style="height:100%;justify-content:center"><div class="empty-state-ico">${ico('sprout')}</div><strong>No crops registered</strong><span>Register farmers to visualize crop distribution.</span></div>`;
    return;
  }

  let rendered = false;
  if (typeof Chart !== 'undefined') {
    try {
      let canvas = document.getElementById('cropChart');
      if (!canvas) {
        container.innerHTML = '<canvas id="cropChart"></canvas>';
        canvas = document.getElementById('cropChart');
      }
      destroyChartSafe('cropChart', 'crop');
      const p = chartPalette();
      chartInstances.crop = new Chart(canvas, {
        type: 'doughnut',
        data: {
          labels,
          datasets: [{
            data: values,
            backgroundColor: colors.slice(0, labels.length),
            borderWidth: 2,
            borderColor: p.surface,
            hoverOffset: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: chartAnimOption(),
          cutout: '66%',
          plugins: {
            legend: {
              position: 'bottom',
              labels: { color: p.text, boxWidth: 10, boxHeight: 10, usePointStyle: true, padding: 14, font: { family: 'Plus Jakarta Sans, sans-serif', size: 11, weight: 600 } }
            },
            tooltip: {
              callbacks: { label: ctx => ` ${ctx.label}: ${ctx.raw} plot(s) (${Math.round((ctx.raw / total) * 100)}%)` }
            }
          }
        }
      });
      rendered = true;
    } catch { /* fall through to SVG */ }
  }

  if (!rendered) {
    renderSvgDonut(container, labels, values, colors, total);
  }
}

function renderSvgDonut(container, labels, data, colors, total) {
  const r = 56;
  const c = 2 * Math.PI * r;
  let offset = 0;
  const circles = labels.map((l, i) => {
    const pct = data[i] / total;
    const html = `<circle cx="90" cy="90" r="${r}" fill="none" stroke="${colors[i % colors.length]}" stroke-width="22" stroke-dasharray="${pct * c} ${c}" stroke-dashoffset="${-offset}"><title>${esc(l)}: ${data[i]} (${Math.round(pct * 100)}%)</title></circle>`;
    offset += pct * c;
    return html;
  }).join('');

  const legend = labels.map((l, i) => `
    <span class="badge badge-neutral">
      <span style="width:8px;height:8px;border-radius:50%;background:${colors[i % colors.length]}"></span>
      ${esc(l)}: ${data[i]}
    </span>`).join('');

  container.innerHTML = `
    <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:14px">
      <div style="position:relative;width:168px;height:168px">
        <svg viewBox="0 0 180 180" style="width:100%;height:100%;transform:rotate(-90deg)">${circles}</svg>
        <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center">
          <div class="mono" style="font-size:1.5rem;font-weight:800;color:var(--text);line-height:1">${total}</div>
          <div style="font-size:0.68rem;text-transform:uppercase;letter-spacing:.06em;color:var(--text-muted);font-weight:700">Plots</div>
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center">${legend}</div>
    </div>`;
}

function renderSatisfactionChart(history) {
  const container = document.getElementById('satisfaction-chart-box');
  if (!container) return;
  const runs = (history || []).slice(0, 6).reverse();
  const labels = runs.map((_, i) => `Cycle #${i + 1}`);
  const satisfaction = runs.map(r => Number(r.avg_satisfaction ?? 0));
  const fairness = runs.map(r => +((r.allocation_fairness ?? 0.8) * 100).toFixed(1));

  const badge = document.getElementById('perf-run-badge');
  if (badge) badge.textContent = `${runs.length} Cycle${runs.length === 1 ? '' : 's'}`;

  if (!runs.length) {
    container.innerHTML = `<div class="empty-state" style="height:100%;justify-content:center"><div class="empty-state-ico">${ico('bar-chart')}</div><strong>No cycles recorded yet</strong><span>Run an irrigation allocation to evaluate fairness and satisfaction.</span></div>`;
    return;
  }

  let rendered = false;
  if (typeof Chart !== 'undefined') {
    try {
      let canvas = document.getElementById('satisfactionChart');
      if (!canvas) {
        container.innerHTML = '<canvas id="satisfactionChart"></canvas>';
        canvas = document.getElementById('satisfactionChart');
      }
      destroyChartSafe('satisfactionChart', 'satisfaction');
      const p = chartPalette();
      chartInstances.satisfaction = new Chart(canvas, {
        type: 'bar',
        data: {
          labels,
          datasets: [
            { label: 'Avg Satisfaction (%)', data: satisfaction, backgroundColor: p.greenBright, borderRadius: 6, maxBarThickness: 32 },
            { label: 'Fairness Index (%)', data: fairness, backgroundColor: p.sky, borderRadius: 6, maxBarThickness: 32 }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: chartAnimOption(),
          scales: {
            y: { min: 0, max: 100, ticks: { color: p.muted, callback: v => v + '%' }, grid: { color: p.grid }, border: { display: false } },
            x: { ticks: { color: p.muted }, grid: { display: false }, border: { display: false } }
          },
          plugins: {
            legend: {
              position: 'bottom',
              labels: { color: p.text, boxWidth: 10, boxHeight: 10, usePointStyle: true, padding: 14, font: { size: 11, weight: 600 } }
            }
          }
        }
      });
      rendered = true;
    } catch { /* fallback */ }
  }

  if (!rendered) {
    container.innerHTML = `<div class="empty-state" style="height:100%;justify-content:center"><span>Chart library unavailable.</span></div>`;
  }
}

// ==================== WATER REQUESTS (ADMIN) ====================
async function loadRequests(statusFilter = 'all') {
  currentRequestFilter = statusFilter;

  document.querySelectorAll('#request-filter-tabs .seg-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === statusFilter);
  });

  const all = await api('/api/requests?status=all');
  allRequestsCache = Array.isArray(all) ? all : [];

  const counts = { all: allRequestsCache.length, pending: 0, approved: 0, fulfilled: 0, declined: 0 };
  allRequestsCache.forEach(r => { if (counts[r.status] != null) counts[r.status]++; });
  Object.keys(counts).forEach(k => {
    const el = document.getElementById('req-cnt-' + k);
    if (el) el.textContent = counts[k];
  });

  const filtered = statusFilter === 'all' ? allRequestsCache : allRequestsCache.filter(r => r.status === statusFilter);
  renderRequestsTable(filtered);
}

function renderRequestsTable(list) {
  const wrap = document.getElementById('requests-table-wrap');
  if (!wrap) return;
  if (!list.length) {
    wrap.innerHTML = `<div class="empty-state"><div class="empty-state-ico">${ico('inbox')}</div><strong>No matching requests</strong><span>Requests submitted by farmers will appear here.</span></div>`;
    return;
  }

  const rows = list.map(r => {
    const urgencyBadge = r.urgency === 'emergency'
      ? '<span class="badge badge-red">Emergency</span>'
      : (r.urgency === 'high' ? '<span class="badge badge-amber">High</span>' : '<span class="badge badge-neutral">Normal</span>');

    const statusMap = {
      pending: '<span class="badge badge-amber">Pending</span>',
      approved: '<span class="badge badge-green">Approved</span>',
      declined: '<span class="badge badge-red">Declined</span>',
      fulfilled: '<span class="badge badge-sky">Fulfilled</span>'
    };

    const statusBadge = statusMap[r.status] || statusMap.pending;
    const reqId = esc(r.id);

    return `<tr>
      <td><code class="mono">${reqId}</code></td>
      <td><strong>${esc(r.farmer_name)}</strong><div style="font-size:0.74rem;color:var(--text-muted)" class="mono">${esc(r.farmer_id)}</div></td>
      <td>${esc(r.crop)}<div style="font-size:0.74rem;color:var(--text-muted)" class="mono">${r.area_acres} ac</div></td>
      <td class="mono">${r.soil_moisture != null ? r.soil_moisture + '%' : 'N/A'}</td>
      <td><strong class="mono">${Number(r.requested_litres).toLocaleString()} L</strong><div style="font-size:0.72rem;color:var(--text-muted)" class="mono">Demand: ${Number(r.daily_demand).toLocaleString()} L</div></td>
      <td>${urgencyBadge}</td>
      <td>${statusBadge}</td>
      <td style="white-space:nowrap">
        ${r.status === 'pending' ? `
          <div class="btn-row">
            <button class="btn btn-secondary btn-sm" onclick="openReviewModal('${reqId}')">Review</button>
            <button class="btn btn-sky btn-sm" onclick="fulfillWithNash('${reqId}')">${ico('zap')} Fulfill</button>
          </div>
        ` : `<span style="font-size:0.78rem;color:var(--text-muted)">${r.admin_feedback ? esc(r.admin_feedback) : 'Completed'}</span>`}
      </td>
    </tr>`;
  }).join('');

  wrap.innerHTML = `
    <table>
      <thead><tr>
        <th>Request ID</th><th>Farmer</th><th>Crop &amp; Area</th><th>Moisture</th>
        <th>Volume</th><th>Urgency</th><th>Status</th><th>Actions</th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table>`;
}

function openReviewModal(reqId) {
  reviewingRequestId = reqId;
  const item = allRequestsCache.find(r => r.id === reqId);
  document.getElementById('rev-modal-title').innerHTML = `${ico('inbox')} Review ${esc(reqId)}`;
  document.getElementById('rev-details-box').innerHTML = item ? `
    <div class="slip-kv-grid" style="margin-bottom:${item.notes ? '10px' : '0'}">
      <div><div class="slip-kv-label">Farmer</div><div class="slip-kv-val">${esc(item.farmer_name)} (${esc(item.farmer_id)})</div></div>
      <div><div class="slip-kv-label">Requested Volume</div><div class="slip-kv-val">${Number(item.requested_litres).toLocaleString()} L</div></div>
      <div><div class="slip-kv-label">Crop &amp; Area</div><div class="slip-kv-val">${esc(item.crop)} (${item.area_acres} ac)</div></div>
      <div><div class="slip-kv-label">Soil Moisture</div><div class="slip-kv-val">${item.soil_moisture != null ? item.soil_moisture + '%' : 'N/A'}</div></div>
    </div>
    ${item.notes ? `<div style="border-top:1px solid var(--border);padding-top:8px;font-size:0.8rem"><strong>Farmer note:</strong> ${esc(item.notes)}</div>` : ''}
  ` : `<div><strong>Request ID:</strong> ${esc(reqId)}</div>`;

  document.getElementById('rev-feedback-input').value = 'Approved for the next peak solar window. Valve scheduled.';
  document.getElementById('review-request-modal').classList.remove('hidden');
}

async function submitRequestReview(decision) {
  const feedback = document.getElementById('rev-feedback-input').value.trim();
  const res = await api(`/api/requests/${encodeURIComponent(reviewingRequestId)}/review`, 'PATCH', {
    status: decision,
    admin_feedback: feedback
  });
  closeModal('review-request-modal');
  if (res.ok) {
    toast(`Request ${reviewingRequestId} marked as ${decision}.`);
    loadRequests(currentRequestFilter);
    loadDashboard();
    loadNotifications();
  } else {
    toast(res.error || 'Failed to update request', 'error');
  }
}

async function fulfillWithNash(reqId) {
  const ok = await confirmAction({
    title: 'Fulfill via Nash Bargaining',
    message: `Execute priority-weighted Nash Bargaining allocation now to fulfill request ${reqId}?`,
    confirmText: 'Run & Fulfill'
  });
  if (!ok) return;

  const res = await api(`/api/requests/${encodeURIComponent(reqId)}/fulfill-nash`, 'POST', {});
  if (res.ok) {
    playNotificationChime();
    toast(`Request ${reqId} fulfilled via Nash Bargaining.`);
    loadRequests(currentRequestFilter);
    loadDashboard();
    loadNotifications();
  } else {
    toast(res.error || 'Failed to fulfill request', 'error');
  }
}

// ==================== FARMERS MANAGEMENT ====================
async function loadFarmers() {
  const farmers = await api('/api/farmers');
  farmersData = Array.isArray(farmers) ? farmers : [];
  filterFarmersTable();
}

function setFarmerStatusFilter(status) {
  farmerStatusFilter = status;
  document.querySelectorAll('#farmer-status-filter .seg-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.status === status);
  });
  filterFarmersTable();
}

function filterFarmersTable() {
  const q = (document.getElementById('farmer-search-input')?.value || '').toLowerCase();
  const filtered = farmersData.filter(f => {
    const matchesStatus = farmerStatusFilter === 'all' || f.status === farmerStatusFilter;
    const matchesQuery = !q || f.name.toLowerCase().includes(q) || f.id.toLowerCase().includes(q) || f.crop.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });
  renderFarmersTable(filtered);
}

function renderFarmersTable(list) {
  const badge = document.getElementById('farmer-count-badge');
  if (badge) badge.textContent = `${list.length} farmer${list.length === 1 ? '' : 's'}`;
  const wrap = document.getElementById('farmers-table-wrap');
  if (!wrap) return;

  if (!list.length) {
    wrap.innerHTML = `<div class="empty-state"><div class="empty-state-ico">${ico('users')}</div><strong>No farmers match</strong><span>Try adjusting your search or register a new farmer.</span></div>`;
    return;
  }

  const rows = list.map(f => {
    const fid = esc(f.id);
    const fname = esc(f.name);
    return `<tr>
      <td><code class="mono">${fid}</code></td>
      <td><strong>${fname}</strong></td>
      <td><span class="badge badge-neutral">${esc(f.crop)}</span></td>
      <td class="mono">${f.area_acres} ac</td>
      <td class="mono">${f.crop_age_days} d</td>
      <td class="mono">${Number(f.daily_water_estimate).toLocaleString()} L/d</td>
      <td><span class="badge ${f.status === 'active' ? 'badge-green' : 'badge-red'}">${f.status === 'active' ? 'Active' : 'Inactive'}</span></td>
      <td>${f.has_password ? '<span class="badge badge-green">Configured</span>' : '<span class="badge badge-amber">Not set</span>'}</td>
      <td style="white-space:nowrap">
        <div class="btn-row">
          <button class="btn btn-warning btn-sm" onclick="openPasswordModal('${fid}','${fname}')" title="Set password">${ico('key')} Password</button>
          <button class="btn btn-secondary btn-sm btn-icon" onclick="openEditFarmer('${fid}')" title="Edit farmer">${ico('edit')}</button>
          ${f.status === 'active'
            ? `<button class="btn btn-secondary btn-sm btn-icon" onclick="toggleActive('${fid}','deactivate')" title="Deactivate">${ico('ban')}</button>`
            : `<button class="btn btn-sky btn-sm btn-icon" onclick="toggleActive('${fid}','reactivate')" title="Reactivate">${ico('check')}</button>`}
          <button class="btn btn-ghost-danger btn-sm btn-icon" onclick="confirmDeleteFarmer('${fid}','${fname}')" title="Delete farmer">${ico('trash')}</button>
        </div>
      </td>
    </tr>`;
  }).join('');

  wrap.innerHTML = `
    <table>
      <thead><tr>
        <th>ID</th><th>Farmer Name</th><th>Crop</th><th>Area</th><th>Age</th>
        <th>Daily Need</th><th>Status</th><th>Portal Access</th><th>Actions</th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table>`;
}

function openPasswordModal(id, name) {
  pwTargetFarmerId = id;
  document.getElementById('pw-farmer-name').value = `${name} (${id})`;
  document.getElementById('pw-new-input').value = '';
  document.getElementById('password-modal').classList.remove('hidden');
}

async function submitFarmerPassword() {
  const pw = document.getElementById('pw-new-input').value.trim();
  if (pw.length < 6) {
    toast('Password must be at least 6 characters long.', 'warning');
    return;
  }
  const res = await api(`/api/farmers/${encodeURIComponent(pwTargetFarmerId)}/password`, 'POST', { password: pw });
  if (res.ok) {
    closeModal('password-modal');
    toast(`Password updated for farmer ${pwTargetFarmerId}.`);
    loadFarmers();
  } else {
    toast(res.error || 'Failed to update password', 'error');
  }
}

function calcAdminCropAge() {
  const dVal = document.getElementById('fm-sowing-date')?.value;
  if (!dVal) return;
  const sown = new Date(dVal + 'T00:00:00');
  const diffDays = Math.max(0, Math.floor((Date.now() - sown) / 86400000));
  const ageEl = document.getElementById('fm-age');
  if (ageEl) ageEl.value = diffDays;
  updateAdminStagePreview(diffDays);
}

function syncAdminDateFromAge() {
  const age = Math.max(0, parseInt(document.getElementById('fm-age')?.value, 10) || 0);
  const dateEl = document.getElementById('fm-sowing-date');
  if (dateEl) dateEl.value = new Date(Date.now() - age * 86400000).toISOString().split('T')[0];
  updateAdminStagePreview(age);
}

function updateAdminStagePreview(days) {
  const cropName = document.getElementById('fm-crop')?.value;
  const cropObj = crops.find(c => c.name === cropName) || { duration_days: 120 };
  const dur = cropObj.duration_days;
  const pct = days / dur;
  let stage = 'Initial Stage';
  if (pct >= 1) stage = 'Harvest Ready';
  else if (pct > 0.8) stage = 'Late / Ripening';
  else if (pct > 0.2) stage = 'Vegetative / Mid-Season';
  const prev = document.getElementById('fm-stage-preview');
  if (prev) prev.textContent = `${stage} · ${days}/${dur}d (~${Math.max(0, dur - days)}d left)`;
}

function populateCropDropdown(selectedCrop = '') {
  const sel = document.getElementById('fm-crop');
  if (!sel) return;
  sel.innerHTML = crops.map(c =>
    `<option value="${esc(c.name)}" ${c.name === selectedCrop ? 'selected' : ''}>${esc(c.name)} (${c.duration_days} days)</option>`
  ).join('');
}

function openAddFarmer() {
  editingFarmerId = null;
  document.getElementById('farmer-modal-title').innerHTML = `${ico('users')} Register New Farmer`;
  document.getElementById('farmer-modal-btn').textContent = 'Register Farmer';
  document.getElementById('fm-id').disabled = false;
  ['fm-id', 'fm-name', 'fm-area', 'fm-age', 'fm-password'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('fm-pw-hint').textContent = '(min 6 chars — enables farmer login)';
  document.getElementById('farmer-modal-error').style.display = 'none';
  populateCropDropdown();
  document.getElementById('fm-sowing-date').value = new Date().toISOString().split('T')[0];
  calcAdminCropAge();
  document.getElementById('farmer-modal').classList.remove('hidden');
}

function openEditFarmer(id) {
  const f = farmersData.find(x => x.id === id);
  if (!f) return;
  editingFarmerId = id;
  document.getElementById('farmer-modal-title').innerHTML = `${ico('edit')} Edit Farmer: ${esc(f.name)}`;
  document.getElementById('farmer-modal-btn').textContent = 'Save Changes';
  document.getElementById('fm-id').value = f.id;
  document.getElementById('fm-id').disabled = true;
  document.getElementById('fm-name').value = f.name;
  populateCropDropdown(f.crop);
  document.getElementById('fm-area').value = f.area_acres;
  document.getElementById('fm-age').value = f.crop_age_days;
  document.getElementById('fm-sowing-date').value = f.planting_date || new Date(Date.now() - (f.crop_age_days || 0) * 86400000).toISOString().split('T')[0];
  updateAdminStagePreview(f.crop_age_days || 0);
  document.getElementById('fm-password').value = '';
  document.getElementById('fm-pw-hint').textContent = f.has_password ? '(leave blank to keep current)' : '(not set yet — enter min 6 chars)';
  document.getElementById('farmer-modal-error').style.display = 'none';
  document.getElementById('farmer-modal').classList.remove('hidden');
}

async function submitFarmer() {
  const errEl = document.getElementById('farmer-modal-error');
  errEl.style.display = 'none';
  const body = {
    id: document.getElementById('fm-id').value.trim(),
    name: document.getElementById('fm-name').value.trim(),
    crop: document.getElementById('fm-crop').value,
    area_acres: document.getElementById('fm-area').value,
    crop_age_days: document.getElementById('fm-age').value,
    password: document.getElementById('fm-password').value || undefined
  };

  if ((!editingFarmerId && !body.id) || !body.name || !body.area_acres || body.crop_age_days === '') {
    errEl.textContent = 'Please complete all required fields.';
    errEl.style.display = 'block';
    return;
  }

  const res = editingFarmerId
    ? await api(`/api/farmers/${encodeURIComponent(editingFarmerId)}`, 'PUT', body)
    : await api('/api/farmers', 'POST', body);

  if (res.ok) {
    closeModal('farmer-modal');
    toast(editingFarmerId ? 'Farmer details updated.' : 'New farmer registered.');
    loadFarmers();
  } else {
    errEl.textContent = res.error || 'Failed to save farmer.';
    errEl.style.display = 'block';
  }
}

async function toggleActive(id, action) {
  const res = await api(`/api/farmers/${encodeURIComponent(id)}/${action}`, 'PATCH');
  if (res.ok) {
    toast(`Farmer ${action === 'deactivate' ? 'deactivated' : 'reactivated'}.`);
    loadFarmers();
  } else {
    toast(res.error || 'Action failed', 'error');
  }
}

async function confirmDeleteFarmer(id, name) {
  const ok = await confirmAction({
    title: 'Delete Farmer Permanently',
    message: `Permanently delete farmer "${name}" (${id})? Their saved record will be removed from the system.`,
    confirmText: 'Delete Farmer',
    danger: true
  });
  if (!ok) return;
  const res = await api(`/api/farmers/${encodeURIComponent(id)}`, 'DELETE');
  if (res.ok) {
    toast(`Farmer ${name} deleted.`);
    loadFarmers();
  } else {
    toast(res.error || 'Failed to delete farmer', 'error');
  }
}

// ==================== RUN IRRIGATION ====================
function setIrrWater(val) {
  document.getElementById('irr-water').value = val;
}

async function runIrrigation() {
  const water = parseFloat(document.getElementById('irr-water').value);
  if (isNaN(water) || water < 0) {
    toast('Enter a valid non-negative water volume.', 'warning');
    return;
  }

  const btn = document.getElementById('btn-run-irr');
  btn.disabled = true;
  btn.innerHTML = `<span class="spin">${ico('refresh')}</span> Calculating…`;
  let res = await api('/api/irrigation/run', 'POST', { water });
  btn.disabled = false;
  btn.innerHTML = `${ico('droplets')} Calculate &amp; Run Allocation`;

  if (res.error) {
    if (res.interlock_triggered) {
      const bypass = await confirmAction({
        title: 'Solar Battery Interlock Active',
        message: `${res.error}\n\nDo you want to override the battery safety reserve and force the pump run?`,
        confirmText: 'Override & Run',
        danger: true
      });
      if (!bypass) return;
      res = await api('/api/irrigation/run', 'POST', { water, bypass_solar_lock: true });
      if (res.error) {
        toast(res.error, 'error');
        return;
      }
    } else {
      toast(res.error, 'error');
      return;
    }
  }

  renderIrrigationResults(res);
  toast('Allocation cycle completed and recorded.');
}

function renderIrrigationResults(res) {
  lastIrrResult = res;
  document.getElementById('irrigation-results').style.display = 'block';

  document.getElementById('irr-stats').innerHTML = `
    <div class="stat-card">
      <div class="stat-card-top"><span class="stat-label">Available Supply</span><span class="stat-icon sky">${ico('droplets')}</span></div>
      <div class="stat-value">${Number(res.water_available).toLocaleString()}<span class="stat-unit">L</span></div>
      <div class="stat-sub">${res.water_available >= res.total_demand ? 'Full demand covered' : 'Scarcity mode active'}</div>
    </div>
    <div class="stat-card">
      <div class="stat-card-top"><span class="stat-label">Total Allocated</span><span class="stat-icon">${ico('check-circle')}</span></div>
      <div class="stat-value">${Number(res.total_allocated).toLocaleString()}<span class="stat-unit">L</span></div>
      <div class="stat-sub">of ${Number(res.total_demand).toLocaleString()} L demand</div>
    </div>
    <div class="stat-card">
      <div class="stat-card-top"><span class="stat-label">Avg Satisfaction</span><span class="stat-icon">${ico('scale')}</span></div>
      <div class="stat-value">${res.metrics.average_satisfaction}%</div>
      <div class="stat-sub">Jain Fairness: ${res.metrics.allocation_fairness}</div>
    </div>
    <div class="stat-card">
      <div class="stat-card-top"><span class="stat-label">Unmet Demand</span><span class="stat-icon ${res.metrics.unmet > 0 ? 'gold' : ''}">${ico('alert-triangle')}</span></div>
      <div class="stat-value">${Number(res.metrics.unmet).toLocaleString()}<span class="stat-unit">L</span></div>
      <div class="stat-sub">${((res.metrics.unmet / Math.max(1, res.total_demand)) * 100).toFixed(1)}% deficit</div>
    </div>`;

  renderIrrResultChart(res.rows);

  const rows = res.rows.map(r => `<tr>
    <td><strong>${esc(r.farmer)}</strong> <code class="mono" style="margin-left:4px">${esc(r.farmerId)}</code></td>
    <td><span class="badge badge-neutral">${esc(r.crop)}</span></td>
    <td class="mono">${r.soil_moisture}%</td>
    <td class="mono">${Number(r.demand).toLocaleString()} L</td>
    <td class="mono"><strong>${Number(r.allocated).toLocaleString()} L</strong></td>
    <td class="mono">${Number(r.delivered).toLocaleString()} L</td>
    <td style="min-width:150px">
      <div style="display:flex;align-items:center;gap:8px">
        <span class="mono" style="font-weight:700;min-width:46px">${r.satisfied_pct}%</span>
        <div class="progress-wrap" style="flex:1">
          <div class="progress-fill" style="width:${Math.min(100, r.satisfied_pct)}%;background:${r.satisfied_pct >= 90 ? 'var(--success)' : (r.satisfied_pct >= 50 ? 'var(--warning)' : 'var(--danger)')}"></div>
        </div>
      </div>
    </td>
  </tr>`).join('');

  document.getElementById('irr-table').innerHTML = `
    <table>
      <thead><tr>
        <th>Farmer</th><th>Crop</th><th>Moisture</th><th>Demand (ETc)</th><th>Allocated</th><th>Delivered</th><th>Satisfaction</th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table>`;

  if (res.schedule && !res.schedule.error) {
    const s = res.schedule;
    const totalDur = Math.max(1, s.total_duration);
    const srows = s.rows.map(r => {
      const leftPct = (r['Start (min)'] / totalDur) * 100;
      const widthPct = Math.max(12, ((r['End (min)'] - r['Start (min)']) / totalDur) * 100);
      return `<tr>
        <td><strong>${esc(r.Farmer)}</strong></td>
        <td><code class="mono">${esc(r.Valve)}</code></td>
        <td class="mono">${Number(r['Allocated (L)']).toLocaleString()} L</td>
        <td class="mono">${r['Flow (L/min)']} L/m</td>
        <td class="mono">${r['Start (min)']} min</td>
        <td class="mono">${r['End (min)']} min</td>
        <td>
          <div class="gantt-track">
            <div class="gantt-bar" style="left:${leftPct}%;width:${Math.min(widthPct, 100 - leftPct)}%">${r['Start (min)']}–${r['End (min)']}m</div>
          </div>
        </td>
      </tr>`;
    }).join('');

    document.getElementById('irr-schedule-content').innerHTML = `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Farmer</th><th>Valve</th><th>Volume</th><th>Flow</th><th>Start</th><th>End</th><th>Timeline</th></tr></thead>
          <tbody>${srows}</tbody>
        </table>
      </div>
      <div style="padding:14px 20px;background:var(--surface-2);border-top:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;font-size:0.84rem">
        <span>Total Hydraulic Runtime: <strong class="mono">${s.total_duration.toFixed(1)} min</strong> (~${(s.total_duration / 60).toFixed(1)} hrs)</span>
        <span class="badge ${s.fits_window ? 'badge-green' : 'badge-red'}">${s.fits_window ? 'Fits Solar Window' : 'Exceeds Solar Window'}</span>
      </div>`;
  }

  loadDashboard();
}

function renderIrrResultChart(rows) {
  const ctx = document.getElementById('irrResultChart');
  if (!ctx || typeof Chart === 'undefined') return;
  destroyChartSafe('irrResultChart', 'irrResult');
  const p = chartPalette();

  chartInstances.irrResult = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: rows.map(r => `${r.farmer} (${r.farmerId})`),
      datasets: [
        { label: 'Estimated Demand (L)', data: rows.map(r => r.demand), backgroundColor: p.sky, borderRadius: 6 },
        { label: 'Allocated (Nash) (L)', data: rows.map(r => r.allocated), backgroundColor: p.greenBright, borderRadius: 6 },
        { label: 'Simulated Delivered (L)', data: rows.map(r => r.delivered), backgroundColor: p.gold, borderRadius: 6 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: chartAnimOption(),
      scales: {
        y: { ticks: { color: p.muted, callback: v => Number(v).toLocaleString() + ' L' }, grid: { color: p.grid }, border: { display: false } },
        x: { ticks: { color: p.muted }, grid: { display: false }, border: { display: false } }
      },
      plugins: { legend: { position: 'bottom', labels: { color: p.text, usePointStyle: true, boxWidth: 10 } } }
    }
  });
}

// ==================== COMPARE STRATEGIES ====================
async function compareStrategies() {
  const water = parseFloat(document.getElementById('cmp-water').value);
  if (isNaN(water) || water < 0) {
    toast('Enter a valid non-negative water volume.', 'warning');
    return;
  }
  const btn = document.getElementById('btn-cmp-run');
  btn.disabled = true;
  const res = await api('/api/irrigation/compare', 'POST', { water });
  btn.disabled = false;
  if (res.error) { toast(res.error, 'error'); return; }

  lastCompareResult = res;
  document.getElementById('compare-results').style.display = 'block';
  renderCompareChart(res.performance);

  const prows = res.performance.map(p => {
    const isOurs = p.role === 'OUR METHOD';
    return `<tr class="${isOurs ? 'row-highlight' : ''}">
      <td><strong>${esc(p.strategy)}</strong></td>
      <td><span class="badge ${isOurs ? 'badge-gold' : 'badge-neutral'}">${isOurs ? 'Active Method' : 'Benchmark'}</span></td>
      <td class="mono">${Number(p.allocated).toLocaleString()} L</td>
      <td class="mono">${Number(p.unmet).toLocaleString()} L</td>
      <td class="mono">${p.allocation_fairness}</td>
      <td class="mono">${p.satisfaction_fairness}</td>
      <td class="mono"><strong style="color:${p.avg_satisfaction >= 80 ? 'var(--success)' : 'var(--warning)'}">${p.avg_satisfaction}%</strong></td>
    </tr>`;
  }).join('');
  document.getElementById('cmp-perf-table').innerHTML = `
    <table><thead><tr>
      <th>Strategy</th><th>Role</th><th>Allocated</th><th>Unmet</th><th>Alloc. Fairness</th><th>Sat. Fairness</th><th>Avg Satisfaction</th>
    </tr></thead><tbody>${prows}</tbody></table>`;

  const strats = ['FCFS', 'Equal Allocation', 'Need-Proportional', 'Need-Weighted Nash Bargaining'];
  const arows = res.allocation_data.map(r => `<tr>
    <td><strong>${esc(r.farmer)}</strong></td>
    ${strats.map(s => `<td class="mono">${Number(r[s]).toLocaleString()} L</td>`).join('')}
  </tr>`).join('');
  document.getElementById('cmp-alloc-table').innerHTML = `
    <table><thead><tr>
      <th>Farmer</th><th>FCFS</th><th>Equal</th><th>Need-Proportional</th><th class="col-highlight">Nash Bargaining</th>
    </tr></thead><tbody>${arows}</tbody></table>`;

  const irows = res.input_data.map(r => `<tr>
    <td><strong>${esc(r.farmer)}</strong></td>
    <td><span class="badge badge-neutral">${esc(r.crop)}</span></td>
    <td class="mono">${r.area_acres} ac</td>
    <td class="mono">${r.soil_moisture}%</td>
    <td class="mono"><strong>${Number(r.demand).toLocaleString()} L</strong></td>
  </tr>`).join('');
  document.getElementById('cmp-input-table').innerHTML = `
    <table><thead><tr><th>Farmer</th><th>Crop</th><th>Area</th><th>Soil Moisture</th><th>Demand</th></tr></thead><tbody>${irows}</tbody></table>`;
}

function renderCompareChart(perf) {
  const ctx = document.getElementById('compareChart');
  if (!ctx || typeof Chart === 'undefined') return;
  destroyChartSafe('compareChart', 'compare');
  const p = chartPalette();

  chartInstances.compare = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: perf.map(item => item.strategy),
      datasets: [
        { label: 'Avg Satisfaction (%)', data: perf.map(item => item.avg_satisfaction), backgroundColor: perf.map(item => item.role === 'OUR METHOD' ? p.greenBright : p.neutral), borderRadius: 6 },
        { label: 'Satisfaction Fairness (%)', data: perf.map(item => +(item.satisfaction_fairness * 100).toFixed(1)), backgroundColor: perf.map(item => item.role === 'OUR METHOD' ? p.sky : 'rgba(148,163,184,0.45)'), borderRadius: 6 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: chartAnimOption(),
      scales: {
        y: { min: 0, max: 100, ticks: { color: p.muted, callback: v => v + '%' }, grid: { color: p.grid }, border: { display: false } },
        x: { ticks: { color: p.muted }, grid: { display: false }, border: { display: false } }
      },
      plugins: { legend: { position: 'bottom', labels: { color: p.text, usePointStyle: true, boxWidth: 10 } } }
    }
  });
}

// ==================== MULTI-EPOCH SIMULATION ====================
async function runSimulation() {
  const body = {
    epochs: document.getElementById('sim-epochs').value,
    normal_water: document.getElementById('sim-normal').value,
    scarce_water: document.getElementById('sim-scarce').value,
    scarcity_start: document.getElementById('sim-start').value
  };
  const btn = document.getElementById('btn-sim-run');
  btn.disabled = true;
  const res = await api('/api/irrigation/simulation', 'POST', body);
  btn.disabled = false;
  if (res.error) { toast(res.error, 'error'); return; }

  lastSimResult = res;
  document.getElementById('sim-results').style.display = 'block';
  renderSimTrendChart(res.epochs);

  const srows = res.summary.map(s => `<tr>
    <td><code class="mono">${esc(s.id)}</code></td>
    <td><strong>${esc(s.name)}</strong></td>
    <td><span class="badge badge-neutral">${esc(s.crop)}</span></td>
    <td class="mono">${Number(s.total_demand).toLocaleString()} L</td>
    <td class="mono">${Number(s.total_allocated).toLocaleString()} L</td>
    <td class="mono">${Number(s.total_shortage).toLocaleString()} L</td>
    <td class="mono"><strong>${s.demand_met_pct}%</strong></td>
  </tr>`).join('');
  document.getElementById('sim-summary-table').innerHTML = `
    <table><thead><tr>
      <th>ID</th><th>Farmer</th><th>Crop</th><th>Total Demand</th><th>Allocated</th><th>Shortage</th><th>Demand Met</th>
    </tr></thead><tbody>${srows}</tbody></table>`;

  let html = `<table><thead><tr>
    <th>Epoch</th><th>Regime</th><th>Supply</th><th>Demand</th><th>Allocated</th><th>Shortage</th><th>Avg Sat.</th>
  </tr></thead><tbody>`;
  res.epochs.forEach((ep, idx) => {
    const cls = `sim-ep-${idx}`;
    html += `<tr style="cursor:pointer" onclick="toggleEpochRow('${cls}')">
      <td class="mono"><strong>#${ep.epoch}</strong> ${ico('chevron-right')}</td>
      <td><span class="badge ${ep.regime === 'Normal' ? 'badge-green' : 'badge-red'}">${ep.regime}</span></td>
      <td class="mono">${Number(ep.supply).toLocaleString()} L</td>
      <td class="mono">${Number(ep.total_demand).toLocaleString()} L</td>
      <td class="mono">${Number(ep.total_allocated).toLocaleString()} L</td>
      <td class="mono">${Number(ep.shortage).toLocaleString()} L</td>
      <td class="mono"><strong>${ep.avg_satisfaction}%</strong></td>
    </tr>`;
    ep.farmers.forEach(f => {
      html += `<tr class="${cls} row-detail" style="display:none">
        <td style="padding-left:34px"><strong>${esc(f.farmer)}</strong></td>
        <td><span class="badge badge-neutral">${esc(f.crop)}</span></td>
        <td class="mono">Demand: ${Number(f.demand).toLocaleString()} L</td>
        <td class="mono">Alloc: ${Number(f.allocated).toLocaleString()} L</td>
        <td class="mono" colspan="2">Shortage: ${Number(f.shortage).toLocaleString()} L</td>
        <td class="mono"><strong>${f.demand_met_pct}%</strong></td>
      </tr>`;
    });
  });
  html += '</tbody></table>';
  document.getElementById('sim-epoch-table').innerHTML = html;
  toast(`Completed ${res.epochs.length}-epoch scarcity simulation.`);
}

function toggleEpochRow(cls) {
  document.querySelectorAll('.' + cls).forEach(r => {
    r.style.display = r.style.display === 'none' ? 'table-row' : 'none';
  });
}

function renderSimTrendChart(epochs) {
  const ctx = document.getElementById('simTrendChart');
  if (!ctx || typeof Chart === 'undefined') return;
  destroyChartSafe('simTrendChart', 'sim');
  const p = chartPalette();

  chartInstances.sim = new Chart(ctx, {
    type: 'line',
    data: {
      labels: epochs.map(e => `#${e.epoch}`),
      datasets: [
        { label: 'Water Supply (L)', data: epochs.map(e => e.supply), borderColor: p.sky, backgroundColor: isDarkMode() ? 'rgba(56,189,248,0.12)' : 'rgba(2,132,199,0.08)', fill: true, tension: 0.32, borderWidth: 2 },
        { label: 'Allocated (L)', data: epochs.map(e => e.total_allocated), borderColor: p.greenBright, tension: 0.32, borderWidth: 2 },
        { label: 'Shortage (L)', data: epochs.map(e => e.shortage), borderColor: p.danger, borderDash: [5, 5], tension: 0.32, borderWidth: 2 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: chartAnimOption(),
      scales: {
        y: { ticks: { color: p.muted, callback: v => Number(v).toLocaleString() + ' L' }, grid: { color: p.grid }, border: { display: false } },
        x: { ticks: { color: p.muted }, grid: { display: false }, border: { display: false } }
      },
      plugins: { legend: { position: 'bottom', labels: { color: p.text, usePointStyle: true, boxWidth: 10 } } }
    }
  });
}

// ==================== CONFIGURATION ====================
const CONFIG_GROUPS = [
  {
    title: 'Hydraulic Network',
    icon: 'droplets',
    fields: [
      { key: 'pipe_capacity_lpm', label: 'Pipe Capacity (L/min)', step: '1' },
      { key: 'valve_flow_lpm', label: 'Valve Flow Rate (L/min)', step: '1' },
      { key: 'operating_window_minutes', label: 'Solar Pumping Window (min)', step: '10' },
      { key: 'irrigation_efficiency', label: 'Irrigation Efficiency (0.1–1.0)', step: '0.01' }
    ]
  },
  {
    title: 'Agronomic & Weather Baselines',
    icon: 'sprout',
    fields: [
      { key: 'reference_et0_mm_day', label: 'Reference ET0 (mm/day)', step: '0.1' },
      { key: 'effective_rainfall_mm_day', label: 'Effective Rainfall (mm/day)', step: '0.1' },
      { key: 'target_moisture', label: 'Target Soil Moisture (%)', step: '1' }
    ]
  },
  {
    title: 'Simulation & Sensor Noise',
    icon: 'sliders',
    fields: [
      { key: 'soil_sensor_noise', label: 'Soil Sensor Noise (Gaussian σ)', step: '0.1' },
      { key: 'flow_sensor_noise', label: 'Flow Sensor Noise Fraction', step: '0.005' },
      { key: 'random_seed', label: 'Random Seed', step: '1' }
    ]
  }
];

async function loadConfig() {
  const cfg = await api('/api/config');
  if (!cfg || cfg.error) return;
  configData = cfg;
  const host = document.getElementById('config-form');
  if (!host) return;
  host.innerHTML = CONFIG_GROUPS.map(g => `
    <div class="config-group-title">${ico(g.icon)} ${g.title}</div>
    <div class="form-row">
      ${g.fields.map(f => `
        <div class="form-group">
          <label for="cfg-${f.key}">${f.label}</label>
          <input class="form-control mono" id="cfg-${f.key}" type="number" step="${f.step}" value="${cfg[f.key]}"/>
        </div>`).join('')}
    </div>`).join('');
}

function applyPreset(type) {
  if (type === 'commercial') {
    document.getElementById('cfg-pipe_capacity_lpm').value = 350;
    document.getElementById('cfg-valve_flow_lpm').value = 180;
    document.getElementById('cfg-operating_window_minutes').value = 360;
    document.getElementById('cfg-reference_et0_mm_day').value = 5.0;
    document.getElementById('cfg-irrigation_efficiency').value = 0.85;
    toast('Loaded 5HP Commercial Farm preset. Save to apply.', 'info');
  } else {
    document.getElementById('cfg-pipe_capacity_lpm').value = 15;
    document.getElementById('cfg-valve_flow_lpm').value = 8;
    document.getElementById('cfg-operating_window_minutes').value = 240;
    document.getElementById('cfg-reference_et0_mm_day').value = 5.0;
    document.getElementById('cfg-irrigation_efficiency').value = 0.85;
    toast('Loaded Demo Prototype preset. Save to apply.', 'info');
  }
}

async function saveConfig() {
  const body = {};
  CONFIG_GROUPS.forEach(g => g.fields.forEach(f => {
    const val = document.getElementById('cfg-' + f.key).value;
    body[f.key] = f.key === 'random_seed' ? parseInt(val, 10) : parseFloat(val);
  }));
  const res = await api('/api/config', 'PUT', body);
  if (res.ok) {
    toast('System configuration saved.');
    loadConfig();
  } else {
    toast(res.error || 'Failed to save configuration', 'error');
  }
}

// ==================== AUDIT LOG ====================
async function loadAudit() {
  const res = await api('/api/audit');
  rawAuditLog = res.log || '';
  filterAuditLog();
}

function filterAuditLog() {
  const q = (document.getElementById('audit-search-input')?.value || '').toLowerCase();
  const lines = rawAuditLog ? rawAuditLog.trim().split('\n').filter(Boolean) : [];
  const filtered = q ? lines.filter(l => l.toLowerCase().includes(q)) : lines;
  const countEl = document.getElementById('audit-line-count');
  if (countEl) countEl.textContent = `${filtered.length} entr${filtered.length === 1 ? 'y' : 'ies'}`;
  const logEl = document.getElementById('audit-log');
  if (logEl) logEl.textContent = filtered.length ? filtered.slice().reverse().join('\n') : 'No matching audit entries.';
}

// ==================== ADMIN CREDENTIALS ====================
document.getElementById('cred-password')?.addEventListener('input', function () {
  document.getElementById('cred-confirm-grp').style.display = this.value ? 'block' : 'none';
});

async function changeCredentials() {
  const current = document.getElementById('cred-current').value;
  const newUser = document.getElementById('cred-username').value.trim();
  const newPw = document.getElementById('cred-password').value;
  const confirmPw = document.getElementById('cred-confirm').value;

  if (!current) { toast('Enter your current password first.', 'warning'); return; }
  if (newPw && newPw !== confirmPw) { toast('New passwords do not match.', 'warning'); return; }
  if (newPw && newPw.length < 10) { toast('New password must be at least 10 characters.', 'warning'); return; }

  const res = await api('/api/auth/admin/change-credentials', 'POST', {
    current_password: current,
    new_username: newUser || undefined,
    new_password: newPw || undefined
  });

  if (res.ok) {
    toast('Coordinator credentials updated.');
    document.getElementById('admin-username-display').textContent = res.username;
    const av = document.getElementById('admin-avatar');
    if (av) av.textContent = initials(res.username);
    ['cred-current', 'cred-username', 'cred-password', 'cred-confirm'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('cred-confirm-grp').style.display = 'none';
  } else {
    toast(res.error || 'Failed to update credentials', 'error');
  }
}

// ==================== DUAL-MODE HELPERS ====================
function simpleStageName(stageOrAge, duration) {
  if (typeof stageOrAge === 'string') {
    const s = stageOrAge.toLowerCase();
    if (s.includes('harvest')) return 'Ready to Harvest';
    if (s.includes('late') || s.includes('ripening')) return 'Almost Ready';
    if (s.includes('vegetative') || s.includes('mid')) return 'Growing Strong';
    return 'Just Planted';
  }
  const pct = duration > 0 ? stageOrAge / duration : 0;
  if (pct >= 1) return 'Ready to Harvest';
  if (pct > 0.8) return 'Almost Ready';
  if (pct > 0.2) return 'Growing Strong';
  return 'Just Planted';
}

function simpleSoilLabel(soilType) {
  const s = String(soilType || '').toLowerCase();
  if (s.includes('clay')) return 'Holds water well';
  if (s.includes('sandy')) return 'Drains quickly';
  if (s.includes('alluvial')) return 'River soil';
  if (s.includes('black')) return 'Rich dark soil';
  if (s.includes('red')) return 'Red farm soil';
  return soilType || 'Farm soil';
}

function simpleWeatherWord(cond) {
  if (cond === 'Rainy') return 'Rainy';
  if (cond === 'Overcast') return 'Cloudy';
  if (cond === 'Partly Cloudy') return 'Some Clouds';
  return 'Sunny';
}

function simpleUrgencyLabel(u) {
  if (u === 'emergency') return 'Very Urgent';
  if (u === 'high') return 'Needed Soon';
  return 'Normal';
}

function simpleStatusLabel(s) {
  if (s === 'fulfilled') return 'Water Given';
  if (s === 'approved') return 'Approved';
  if (s === 'declined') return 'Not Approved';
  return 'Waiting';
}

function setFarmerTab(tab) {
  currentFarmerTab = tab;
  document.querySelectorAll('.farmer-subnav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  document.querySelectorAll('.farmer-tab-pane').forEach(p => p.classList.toggle('active', p.id === `ftab-${tab}`));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function selectPreviewFarmer(farmerId) {
  previewFarmerId = farmerId;
  await loadFarmerPortal();
}

async function loadFarmerPortal() {
  const simpleHost = document.getElementById('farmer-data-container');
  if (!simpleHost) return;

  try {
    // Admin previewing Farmer Mode pulls live data from /api/dashboard (no auth bypass)
    if (authRole === 'admin') {
      const dash = await api('/api/dashboard');
      if (!dash || dash.error) {
        simpleHost.innerHTML = `<div class="card empty-state"><strong>Could not load farm data</strong><span>${esc(dash?.error || 'Try again in a moment.')}</span></div>`;
        return;
      }
      lastDashboardData = dash;
      farmersData = dash.farmers || [];
      if (!farmersData.length) {
        simpleHost.innerHTML = `
          <div class="farmer-simple-context">
            <span><strong>Edge Coordinator Preview:</strong> No active farmers yet.</span>
            <button class="btn btn-primary btn-sm" onclick="switchInterfaceMode('coordinator')">Back to Edge Coordinator</button>
          </div>
          <div class="card empty-state"><strong>Add a farmer first</strong><span>Switch to Edge Coordinator to register a farmer.</span></div>`;
        return;
      }
      const chosen = farmersData.find(x => x.id === previewFarmerId) || farmersData[0];
      previewFarmerId = chosen.id;
      const profile = {
        ...chosen,
        crop_duration: (crops.find(c => c.name === chosen.crop) || {}).duration_days || 120,
        days_to_harvest: Math.max(0, ((crops.find(c => c.name === chosen.crop) || {}).duration_days || 120) - (chosen.crop_age_days || 0)),
        my_requests: (dash.recent_requests || []).filter(r => r.farmer_id === chosen.id),
        irrigation_history: (dash.recent_history || [])
          .filter(h => h.farmer_rows && h.farmer_rows.some(r => r.farmerId === chosen.id))
          .map(h => {
            const row = h.farmer_rows.find(r => r.farmerId === chosen.id);
            return { date: h.timestamp, allocated: row?.allocated, delivered: row?.delivered, satisfied_pct: row?.satisfied_pct };
          }),
        solar_telemetry: dash.solar_telemetry,
        weather_forecast: dash.weather_forecast
      };
      currentFarmerProfile = profile;
      renderSimpleFarmerUI(profile, true);
      return;
    }

    const prevLive = currentFarmerProfile?.weather_forecast?.is_live ? currentFarmerProfile.weather_forecast : null;
    const f = await api('/api/farmer/me');
    if (!f || f.error) {
      const errHtml = `
        <div class="card empty-state" style="padding:48px 20px">
          <div class="empty-state-ico">${ico('alert-triangle')}</div>
          <strong>Could not load your farm</strong>
          <span>Please check your connection and try again.</span>
          <button class="btn btn-primary btn-farmer-lg" style="margin-top:10px" onclick="loadFarmerPortal()">${ico('refresh')} Try Again</button>
        </div>`;
      simpleHost.innerHTML = errHtml;
      return;
    }
    if (prevLive) f.weather_forecast = prevLive;
    currentFarmerProfile = f;

    renderSimpleFarmerUI(f, false);
  } catch (err) {
    simpleHost.innerHTML = `<div class="card empty-state" style="padding:40px"><strong>Something went wrong</strong><span>${esc(err.message)}</span></div>`;
  }
}

// ==================== 1. FARMER MODE (SIMPLE, WARM, JARGON-FREE) ====================
function renderSimpleFarmerUI(f, isAdminPreview = false) {
  const container = document.getElementById('farmer-data-container');
  if (!container) return;

  const duration = Number(f.crop_duration) || 120;
  const age = Number(f.crop_age_days) || 0;
  const pct = Math.min(100, Math.max(0, Math.round((age / duration) * 100)));
  const moisture = Math.round(Number(f.last_soil_moisture != null ? f.last_soil_moisture : 72));
  const dailyNeed = Math.round(Number(f.daily_water_estimate) || 0);
  const totalReceived = Math.round(Number(f.total_delivered_litres) || 0);
  const daysLeft = Math.max(0, f.days_to_harvest != null ? f.days_to_harvest : duration - age);
  const hasPendingReq = (f.my_requests || []).some(r => r.status === 'pending' || r.status === 'approved');
  const recentFulfilled = (f.my_requests || []).find(r => r.status === 'fulfilled');

  const sol = f.solar_telemetry || { weather: 'Sunny', battery_soc_pct: 84, pump_interlock_safe: true };
  const isPumpReady = !!sol.pump_interlock_safe;
  const batteryPct = Math.round(sol.battery_soc_pct ?? 84);
  const farmerPlots = (f.plots && f.plots.length) ? f.plots : [{
    id: 'PLOT-' + f.id + '-1', name: 'My ' + f.crop + ' Field', crop: f.crop,
    area_acres: f.area_acres, sowing_date: f.planting_date, crop_age_days: age, soil_type: 'Clay Loam', duration_days: duration
  }];

  // Coordinator preview switcher strip
  const previewBar = isAdminPreview ? `
    <div class="farmer-simple-context">
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
        <span class="badge badge-gold">Previewing Farmer Mode</span>
        <label for="preview-farmer-select" style="font-weight:600;margin:0">Viewing farm:</label>
        <select class="form-control" id="preview-farmer-select" onchange="selectPreviewFarmer(this.value)">
          ${farmersData.map(x => `<option value="${esc(x.id)}" ${x.id === f.id ? 'selected' : ''}>${esc(x.name)} — ${esc(x.crop)} (${esc(x.id)})</option>`).join('')}
        </select>
      </div>
      <button type="button" class="btn btn-secondary btn-sm" onclick="switchInterfaceMode('coordinator')">Back to Edge Coordinator</button>
    </div>` : '';

  // Big traffic-light status hero
  let heroTone = 'good';
  let heroIcon = 'check-circle';
  let heroTitle = `Hello ${f.name}, your farm looks good today!`;
  let heroDesc = `Your soil has enough water (${moisture}%). The solar water pump is ${isPumpReady ? 'ready whenever you need it' : 'charging in the sun'}.`;
  let heroCta = `<button class="btn btn-primary btn-farmer-lg" onclick="openWaterRequestModal(false)">${ico('droplets')} Ask for Water</button>`;

  if (moisture < 35) {
    heroTone = 'urgent';
    heroIcon = 'alert-triangle';
    heroTitle = `Your soil is very dry (${moisture}%)`;
    heroDesc = 'Your plants need water right away. Press the button to ask for water now.';
    heroCta = `<button class="btn btn-danger btn-farmer-lg" onclick="openWaterRequestModal(true)">${ico('zap')} Ask for Water Now</button>`;
  } else if (hasPendingReq) {
    heroTone = 'info';
    heroIcon = 'clock';
    heroTitle = 'Your water request is waiting';
    heroDesc = 'We received your request. Water will come to your field during the next turn.';
    heroCta = `<button class="btn btn-secondary btn-farmer-lg" onclick="setFarmerTab('history')">${ico('clock')} Check My Request</button>`;
  } else if (moisture < 55) {
    heroTone = 'warn';
    heroIcon = 'droplets';
    heroTitle = `Your soil is getting dry (${moisture}%)`;
    heroDesc = 'It is a good time to plan a watering for your crop today.';
    heroCta = `<button class="btn btn-gold btn-farmer-lg" onclick="openWaterRequestModal(false)">${ico('droplets')} Ask for Water</button>`;
  } else if (recentFulfilled && moisture >= 55) {
    heroDesc = `Your latest water request is done. Soil water is healthy at ${moisture}%.`;
  }

  // Big touch-friendly quick action buttons
  const quickActions = `
    <div class="farmer-quick-actions">
      <button type="button" class="fqa-card primary-action" onclick="openWaterRequestModal(false)">
        <div class="fqa-ico">${ico('droplets')}</div>
        <div>
          <div class="fqa-title">Ask for Water</div>
          <div class="fqa-sub">Send a request in one tap</div>
        </div>
      </button>
      <button type="button" class="fqa-card" onclick="openRegisterPlotModal()">
        <div class="fqa-ico gold">${ico('plus')}</div>
        <div>
          <div class="fqa-title">Add a Field</div>
          <div class="fqa-sub">Save another crop you grow</div>
        </div>
      </button>
      <button type="button" class="fqa-card" id="voice-advisory-btn" onclick="speakFieldAdvisory()">
        <div class="fqa-ico sky">${ico('volume-2')}</div>
        <div>
          <div class="fqa-title">Listen to Update</div>
          <div class="fqa-sub">Hear today's farm report</div>
        </div>
      </button>
    </div>`;

  // Simple 3-card visual snapshot (no jargon!)
  const soilWord = moisture >= 55 && moisture <= 80 ? 'Just Right' : (moisture > 80 ? 'Very Wet' : (moisture >= 30 ? 'Getting Dry' : 'Too Dry'));
  const soilColor = moisture >= 55 && moisture <= 80 ? 'var(--success)' : (moisture > 80 ? 'var(--sky)' : (moisture >= 30 ? 'var(--warning)' : 'var(--danger)'));
  const soilBadgeCls = moisture >= 55 && moisture <= 80 ? 'badge-green' : (moisture > 80 ? 'badge-sky' : (moisture >= 30 ? 'badge-amber' : 'badge-red'));

  const visualSnapshot = `
    <div class="farmer-visual-grid">
      <div class="fv-card">
        <div class="fv-top">
          <span class="fv-label">Check Water in Your Soil</span>
          <span class="badge ${soilBadgeCls}">${soilWord}</span>
        </div>
        <div class="fv-big" style="color:${soilColor}">${moisture}%</div>
        <div class="progress-wrap" style="height:12px">
          <div class="progress-fill" style="width:${Math.min(100, moisture)}%;background:${soilColor}"></div>
        </div>
        <div class="fv-hint">${moisture >= 55 ? 'Your plants have plenty of water.' : 'Water your field soon so plants stay fresh.'}</div>
      </div>

      <div class="fv-card">
        <div class="fv-top">
          <span class="fv-label">Solar Water Pump</span>
          <span class="badge ${isPumpReady ? 'badge-green' : 'badge-amber'}">${isPumpReady ? 'Ready' : 'Charging'}</span>
        </div>
        <div class="fv-big">${batteryPct}%</div>
        <div class="progress-wrap" style="height:12px">
          <div class="progress-fill" style="width:${Math.min(100, batteryPct)}%;background:${batteryPct >= 50 ? '#22c55e' : '#f59e0b'}"></div>
        </div>
        <div class="fv-hint">${isPumpReady ? 'Free sun power is ready. Best time: 10 AM – 3:30 PM.' : 'Waiting for sunlight to charge the pump battery.'}</div>
      </div>

      <div class="fv-card">
        <div class="fv-top">
          <span class="fv-label">Water Needed Today</span>
          <span class="badge badge-sky">For Your Crop</span>
        </div>
        <div class="fv-big">${dailyNeed.toLocaleString()} <span style="font-size:1rem;font-weight:600;color:var(--text-muted)">L</span></div>
        <div class="fv-hint">${(dailyNeed === 0 && sol.weather === 'Rainy') ? 'Rain is watering your crop today — no extra pumping needed.' : `Based on your ${esc(f.crop)} (${f.area_acres} acres) and today's weather.`}</div>
      </div>
    </div>`;

  // Simple 3-step visual water pipe
  const pipeCard = `
    <div class="farmer-pipe-card">
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
        <div>
          <div style="font-size:1.08rem;font-weight:800;color:var(--text)">Water Pipe to Your Farm</div>
          <div style="font-size:0.86rem;color:var(--text-muted);margin-top:2px">See if water can reach your field tap right now.</div>
        </div>
        <button type="button" class="btn btn-secondary btn-farmer-lg" onclick="testFarmerValvePulse(this)">${ico('play')} Test My Tap</button>
      </div>
      <div class="farmer-pipe-steps">
        <div class="fp-box ${isPumpReady ? 'ready' : ''}">
          <div style="color:var(--primary)">${ico('sun')}</div>
          <div class="fp-title">Solar Pump</div>
          <div class="fp-sub">${isPumpReady ? 'Ready to pump' : 'Charging now'}</div>
        </div>
        <div class="fp-connector"><div class="fp-connector-flow ${isPumpReady ? '' : 'idle'}" id="farmer-pipe-anim"></div></div>
        <div class="fp-box">
          <div style="color:var(--sky)">${ico('droplets')}</div>
          <div class="fp-title">Village Water Pipe</div>
          <div class="fp-sub">${isPumpReady ? 'Connected' : 'Waiting'}</div>
        </div>
        <div class="fp-connector"><div class="fp-connector-flow ${isPumpReady ? '' : 'idle'}"></div></div>
        <div class="fp-box ${isPumpReady ? 'ready' : ''}" id="farmer-valve-self">
          <div style="color:var(--success)">${ico('check-circle')}</div>
          <div class="fp-title">Your Field Tap</div>
          <div class="fp-sub">${hasPendingReq ? 'Waiting for turn' : (recentFulfilled ? 'Watered recently' : 'Ready to open')}</div>
        </div>
      </div>
    </div>`;

  // Simple Crop Growth Card
  const cropGrowthCard = `
    <div class="card">
      <div class="card-header">
        <div>
          <div class="card-title" style="font-size:1.08rem">${ico('sprout')} How Your ${esc(f.crop)} is Growing</div>
          <div class="card-subtitle" style="font-size:0.86rem">Day ${age} of about ${duration} days</div>
        </div>
        <span class="badge badge-gold" style="font-size:0.82rem;padding:5px 12px">Ready in ~${daysLeft} days</span>
      </div>
      <div class="progress-wrap" style="height:12px">
        <div class="progress-fill" style="width:${pct}%;background:linear-gradient(90deg,var(--primary),var(--gold-bright))"></div>
      </div>
      <div class="crop-timeline">
        <div class="timeline-step ${pct >= 20 ? 'completed' : 'active'}"><div class="timeline-dot">1</div><div class="timeline-label">Just Planted</div></div>
        <div class="timeline-step ${pct >= 50 ? 'completed' : (pct >= 20 ? 'active' : '')}"><div class="timeline-dot">2</div><div class="timeline-label">Growing Strong</div></div>
        <div class="timeline-step ${pct >= 80 ? 'completed' : (pct >= 50 ? 'active' : '')}"><div class="timeline-dot">3</div><div class="timeline-label">Almost Ready</div></div>
        <div class="timeline-step ${pct >= 100 ? 'completed' : (pct >= 80 ? 'active' : '')}"><div class="timeline-dot">4</div><div class="timeline-label">Harvest!</div></div>
      </div>
    </div>`;

  // Weather quick switcher (simple words)
  const weatherChips = `
    <div class="card" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
      <div>
        <div style="font-weight:800;font-size:0.98rem;color:var(--text)">Today's Sky at Your Farm</div>
        <div style="font-size:0.82rem;color:var(--text-muted)">Tap if the weather changes outside</div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        ${[['Sunny', 'Sunny'], ['Partly Cloudy', 'Some Clouds'], ['Overcast', 'Cloudy'], ['Rainy', 'Rainy']].map(([val, lbl]) => `
          <button type="button" class="btn ${sol.weather === val ? 'btn-primary' : 'btn-secondary'} btn-sm" style="min-height:40px;padding:0 14px" onclick="setWeather('${val}')">
            ${ico(weatherIconName(val))} ${lbl}
          </button>`).join('')}
      </div>
    </div>`;

  // My Fields tab (plain language!)
  const plotsHtml = `
    <div class="card">
      <div class="card-header">
        <div>
          <div class="card-title" style="font-size:1.12rem">${ico('layers')} Your Farm Fields (${farmerPlots.length})</div>
          <div class="card-subtitle" style="font-size:0.86rem">Keep track of every crop you grow and how much water it needs.</div>
        </div>
        <button class="btn btn-gold btn-farmer-lg" onclick="openRegisterPlotModal()">${ico('plus')} Add a New Field</button>
      </div>
      <div class="plots-grid">
        ${farmerPlots.map(p => {
          const pAge = p.crop_age_days || 0;
          const pDur = p.duration_days || 120;
          const pPct = Math.min(100, Math.max(4, Math.round((pAge / pDur) * 100)));
          const pDaysLeft = Math.max(0, pDur - pAge);
          const pWater = Math.round(p.daily_water_litres || ((p.area_acres * 4046.85 * 5.0) / 0.85));
          return `
            <div class="plot-card">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
                <div>
                  <div style="font-weight:800;font-size:1.08rem;color:var(--text)">${esc(p.name || 'My Field')}</div>
                  <div style="font-size:0.82rem;color:var(--text-muted);margin-top:2px">${simpleSoilLabel(p.soil_type)}</div>
                </div>
                <span class="badge badge-green" style="font-size:0.78rem">${esc(p.crop)}</span>
              </div>
              <div>
                <div style="display:flex;justify-content:space-between;font-size:0.82rem;margin-bottom:6px;color:var(--text-secondary)">
                  <strong>${simpleStageName(p.stage || pAge, pDur)}</strong>
                  <span>Ready in ~${pDaysLeft} days</span>
                </div>
                <div class="progress-wrap" style="height:10px"><div class="progress-fill" style="width:${pPct}%;background:linear-gradient(90deg,var(--primary),var(--gold-bright))"></div></div>
              </div>
              <div class="plot-metrics-grid">
                <div><div class="plot-metric-label">Field Size</div><div class="plot-metric-val">${Number(p.area_acres).toFixed(2)} acres</div></div>
                <div><div class="plot-metric-label">Water Today</div><div class="plot-metric-val" style="color:var(--sky)">${pWater.toLocaleString()} L</div></div>
                <div><div class="plot-metric-label">Planted On</div><div class="plot-metric-val">${esc(p.sowing_date || '—')}</div></div>
                <div><div class="plot-metric-label">Crop Age</div><div class="plot-metric-val">${pAge} days</div></div>
              </div>
              <div style="display:flex;align-items:center;justify-content:flex-end;gap:8px;margin-top:auto">
                <button class="btn btn-secondary btn-sm" style="min-height:40px" onclick="openEditPlotModal('${esc(p.id)}')">${ico('edit')} Change Details</button>
                ${farmerPlots.length > 1 ? `<button class="btn btn-ghost-danger btn-sm" style="min-height:40px" onclick="deletePlot('${esc(p.id)}')">${ico('trash')} Remove</button>` : ''}
              </div>
            </div>`;
        }).join('')}
      </div>
    </div>`;

  // Weather tab (friendly language!)
  const wf = f.weather_forecast || { current: { condition: sol.weather || 'Sunny', temperature_c: 32, humidity_pct: 55, wind_speed_kmh: 12, rainfall_24h_mm: 0 }, forecast: [], smart_advisory: 'Nice weather for your crops today.' };
  const curW = wf.current || {};
  const forecastDays = Array.isArray(wf.forecast) ? wf.forecast : [];

  const weatherTabHtml = `
    <div class="card">
      <div class="card-header">
        <div>
          <div class="card-title" style="font-size:1.12rem">${ico('cloud-sun')} Weather &amp; Next 5 Days</div>
          <div class="card-subtitle" style="font-size:0.84rem">${ico('map-pin')} ${esc(wf.location_name || 'Your Farm Area')}</div>
        </div>
        <div class="btn-row">
          <button class="btn btn-gold btn-farmer-lg" style="min-height:42px;padding:8px 16px" onclick="detectLiveLocation(this)">${ico('map-pin')} Find My Farm</button>
          <select class="form-control" style="width:auto;min-height:42px;font-size:0.84rem" onchange="changeFarmerWeatherRegion(this.value)">
            <option value="">Choose area…</option>
            <option value="thanjavur">Thanjavur / Cauvery</option>
            <option value="punjab">Punjab / Ludhiana</option>
            <option value="nashik">Nashik</option>
            <option value="mandya">Mandya</option>
            <option value="karnal">Karnal</option>
          </select>
        </div>
      </div>

      <div class="weather-current-panel">
        <div class="weather-temp-badge">
          <div class="weather-temp-ico">${ico(weatherIconName(curW.condition))}</div>
          <span>${curW.temperature_c ?? 30}°C</span>
        </div>
        <div class="weather-pills-row">
          <span class="weather-pill">${ico('sun')} Sky: <strong>${simpleWeatherWord(curW.condition)}</strong></span>
          <span class="weather-pill">${ico('cloud-rain')} Rain today: <strong>${(curW.rainfall_24h_mm || 0) > 0 ? curW.rainfall_24h_mm + ' mm' : 'No rain'}</strong></span>
          <span class="weather-pill">${ico('wind')} Wind: <strong>${(curW.wind_speed_kmh || 12) > 20 ? 'Breezy' : 'Gentle'}</strong></span>
        </div>
      </div>

      <div class="weather-advisory-banner" style="font-size:0.94rem">
        ${ico('info')}
        <div><strong>Today's Farming Tip:</strong> ${esc(wf.smart_advisory || 'Good day to check your soil before watering.')}</div>
      </div>

      <div class="forecast-cards-strip">
        ${forecastDays.map((day, idx) => `
          <div class="fc-day-card ${idx === 0 ? 'today' : ''}">
            <div class="fc-day-name" style="font-size:0.86rem">${esc(day.label || 'Day ' + (idx + 1))}</div>
            <div class="fc-day-icon">${ico(weatherIconName(day.condition))}</div>
            <div class="fc-day-condition" style="font-size:0.8rem">${simpleWeatherWord(day.condition)}</div>
            <div class="fc-day-temps">${day.temp_max}° / ${day.temp_min}°</div>
            <div class="fc-day-rain">${ico('droplets')} ${day.rain_chance_pct || 0}% rain</div>
          </div>`).join('')}
      </div>
    </div>`;

  // Simple mobile-friendly Water History card list (no wide data tables!)
  const reqCards = (f.my_requests && f.my_requests.length)
    ? f.my_requests.map(r => {
      const badgeCls = r.status === 'fulfilled' ? 'badge-sky' : (r.status === 'approved' ? 'badge-green' : (r.status === 'declined' ? 'badge-red' : 'badge-amber'));
      return `
        <div class="fh-item">
          <div class="fh-main">
            <div class="fh-ico">${ico('droplets')}</div>
            <div>
              <div class="fh-title">${Number(r.requested_litres || 0).toLocaleString()} Litres &middot; ${simpleUrgencyLabel(r.urgency)}</div>
              <div class="fh-sub">Asked on ${new Date(r.created_at).toLocaleDateString()}${r.admin_feedback ? ' &middot; ' + esc(r.admin_feedback) : ''}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px">
            <span class="badge ${badgeCls}" style="font-size:0.78rem;padding:4px 10px">${simpleStatusLabel(r.status)}</span>
            <button class="btn btn-secondary btn-sm" style="min-height:38px" onclick="showIrrigationSlip('${esc(r.id)}', ${Number(r.requested_litres) || 0})">${ico('file-text')} Slip</button>
          </div>
        </div>`;
    }).join('')
    : `<div class="empty-state"><strong>No water requests yet</strong><span>Press "Ask for Water" whenever your crop needs watering.</span></div>`;

  const histCards = (f.irrigation_history && f.irrigation_history.length)
    ? f.irrigation_history.map(h => `
        <div class="fh-item">
          <div class="fh-main">
            <div class="fh-ico" style="background:var(--success-soft);color:var(--success)">${ico('check-circle')}</div>
            <div>
              <div class="fh-title">${Math.round(Number(h.delivered || 0)).toLocaleString()} Litres received</div>
              <div class="fh-sub">${new Date(h.date).toLocaleDateString()} at ${new Date(h.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
            </div>
          </div>
          <button class="btn btn-secondary btn-sm" style="min-height:38px" onclick="showPastSlip('${esc(new Date(h.date).toLocaleDateString())}', ${Number(h.allocated) || 0}, ${Number(h.delivered) || 0})">${ico('file-text')} Receipt</button>
        </div>`).join('')
    : `<div class="empty-state"><strong>No past waterings yet</strong><span>Your completed water deliveries will show up here.</span></div>`;

  const historyTabHtml = `
    <div class="card">
      <div class="card-header">
        <div>
          <div class="card-title" style="font-size:1.12rem">${ico('inbox')} Your Water Requests</div>
          <div class="card-subtitle">Total water received so far: <strong>${totalReceived.toLocaleString()} Litres</strong></div>
        </div>
        <button class="btn btn-primary btn-farmer-lg" onclick="openWaterRequestModal(false)">${ico('droplets')} Ask for Water</button>
      </div>
      <div class="farmer-history-list">${reqCards}</div>
    </div>
    <div class="card">
      <div class="card-header">
        <div class="card-title" style="font-size:1.12rem">${ico('clock')} Past Water Deliveries</div>
      </div>
      <div class="farmer-history-list">${histCards}</div>
    </div>`;

  container.innerHTML = `
    ${previewBar}
    <div class="farmer-status-hero ${heroTone}">
      <div class="fsh-left">
        <div class="fsh-ico">${ico(heroIcon)}</div>
        <div>
          <div class="fsh-title">${esc(heroTitle)}</div>
          <div class="fsh-desc">${esc(heroDesc)}</div>
        </div>
      </div>
      ${heroCta}
    </div>

    <nav class="farmer-subnav" aria-label="Farmer Menu">
      <button type="button" class="farmer-subnav-btn ${currentFarmerTab === 'overview' ? 'active' : ''}" data-tab="overview" onclick="setFarmerTab('overview')">${ico('layout-dashboard')} <span>Home</span></button>
      <button type="button" class="farmer-subnav-btn ${currentFarmerTab === 'plots' ? 'active' : ''}" data-tab="plots" onclick="setFarmerTab('plots')">${ico('layers')} <span>My Fields</span></button>
      <button type="button" class="farmer-subnav-btn ${currentFarmerTab === 'weather' ? 'active' : ''}" data-tab="weather" onclick="setFarmerTab('weather')">${ico('cloud-sun')} <span>Weather</span></button>
      <button type="button" class="farmer-subnav-btn ${currentFarmerTab === 'history' ? 'active' : ''}" data-tab="history" onclick="setFarmerTab('history')">${ico('clock')} <span>Water List</span></button>
    </nav>

    <div class="farmer-tab-pane ${currentFarmerTab === 'overview' ? 'active' : ''}" id="ftab-overview">
      ${quickActions}
      ${visualSnapshot}
      ${weatherChips}
      ${pipeCard}
      ${cropGrowthCard}
    </div>

    <div class="farmer-tab-pane ${currentFarmerTab === 'plots' ? 'active' : ''}" id="ftab-plots">
      ${plotsHtml}
    </div>

    <div class="farmer-tab-pane ${currentFarmerTab === 'weather' ? 'active' : ''}" id="ftab-weather">
      ${weatherTabHtml}
    </div>

    <div class="farmer-tab-pane ${currentFarmerTab === 'history' ? 'active' : ''}" id="ftab-history">
      ${historyTabHtml}
    </div>`;
}

// ==================== WATER REQUEST MODAL ====================
function openWaterRequestModal(isEmergency = false) {
  if (!currentFarmerProfile) return;
  const f = currentFarmerProfile;
  document.getElementById('req-litres-input').value = Math.max(10, Math.round(f.daily_water_estimate || 500));
  document.getElementById('req-rec-hint').textContent = interfaceMode === 'coordinator'
    ? `FAO-56 ETc estimate for ${f.crop}: ${Number(f.daily_water_estimate || 0).toLocaleString()} L/day`
    : `Suggested amount for your ${f.crop} today: ${Math.round(f.daily_water_estimate || 0).toLocaleString()} Litres`;
  document.getElementById('req-urgency-select').value = isEmergency ? 'emergency' : (f.moisture_status === 'critical_deficit' ? 'high' : 'normal');
  document.getElementById('req-notes-input').value = isEmergency ? 'Leaves wilting, urgent irrigation requested' : '';
  document.getElementById('water-request-modal').classList.remove('hidden');
}

async function submitWaterRequest() {
  const litres = parseFloat(document.getElementById('req-litres-input').value);
  const urgency = document.getElementById('req-urgency-select').value;
  const preferred_time = document.getElementById('req-time-select').value;
  const notes = document.getElementById('req-notes-input').value.trim();

  if (isNaN(litres) || litres <= 0) {
    toast('Enter a valid positive water volume.', 'warning');
    return;
  }

  const res = await api('/api/requests', 'POST', { requested_litres: litres, urgency, preferred_time, notes });
  closeModal('water-request-modal');
  if (res.ok) {
    playNotificationChime();
    toast('Water request sent. Edge coordinator notified.');
    loadFarmerPortal();
    loadNotifications();
  } else {
    toast(res.error || 'Failed to submit request', 'error');
  }
}

// ==================== BRANDED PRINTABLE RECEIPT / PASS ====================
function buildSlipHTML({ heading, refLabel, refValue, fields, footerNote }) {
  const rows = fields.map(([k, v]) => `
    <div>
      <div class="slip-kv-label">${esc(k)}</div>
      <div class="slip-kv-val">${esc(v)}</div>
    </div>`).join('');

  return `
    <div class="slip-document">
      <div class="slip-doc-head">
        <div>
          <div style="font-size:0.68rem;letter-spacing:.1em;text-transform:uppercase;color:#fde68a;font-weight:700">FarmFlow</div>
          <div style="font-size:1.1rem;font-weight:800;margin-top:2px">${esc(heading)}</div>
        </div>
        <div style="text-align:right">
          <div style="font-size:0.68rem;opacity:.72">${esc(refLabel)}</div>
          <div class="mono" style="font-size:0.86rem;font-weight:700;color:#86efac">${esc(refValue)}</div>
        </div>
      </div>
      <div class="slip-doc-body">
        <div class="slip-kv-grid">${rows}</div>
      </div>
      <div class="slip-doc-foot">
        <span>${esc(footerNote)}</span>
        <span class="badge badge-green">${interfaceMode === 'coordinator' ? 'Verified' : 'Confirmed'}</span>
      </div>
    </div>`;
}

function showIrrigationSlip(reqId, litres) {
  const f = currentFarmerProfile || {};
  const isTech = interfaceMode === 'coordinator';
  document.getElementById('slip-content').innerHTML = buildSlipHTML({
    heading: isTech ? 'Irrigation Allocation Pass' : 'Your Water Request Slip',
    refLabel: isTech ? 'REQUEST REF' : 'SLIP NUMBER',
    refValue: reqId,
    fields: [
      [isTech ? 'Farmer' : 'Name', `${f.name || ''} (${f.id || ''})`],
      [isTech ? 'Assigned Valve' : 'Your Pipe Tap', `Valve-${f.id || ''}`],
      [isTech ? 'Crop & Area' : 'Crop & Field Size', `${f.crop || ''} (${f.area_acres || 0} acres)`],
      [isTech ? 'Requested Volume' : 'Water Asked', `${Number(litres || 0).toLocaleString()} Litres`],
      ['Date', new Date().toLocaleDateString()],
      [isTech ? 'Power Source' : 'Powered By', isTech ? '4 kW Solar PV / 48V LiFePO4' : 'Free Solar Power']
    ],
    footerNote: isTech ? 'Need-Weighted Nash Bargaining • 4 kW Solar PV' : 'Fair Water Sharing • Solar Powered'
  });
  document.getElementById('slip-modal').classList.remove('hidden');
}

function showPastSlip(dateStr, allocated, delivered) {
  const f = currentFarmerProfile || {};
  const isTech = interfaceMode === 'coordinator';
  document.getElementById('slip-content').innerHTML = buildSlipHTML({
    heading: isTech ? 'Irrigation Delivery Receipt' : 'Water Delivery Receipt',
    refLabel: isTech ? 'CYCLE DATE' : 'DATE',
    refValue: dateStr,
    fields: [
      [isTech ? 'Farmer' : 'Name', `${f.name || ''} (${f.id || ''})`],
      [isTech ? 'Assigned Valve' : 'Your Pipe Tap', `Valve-${f.id || ''}`],
      [isTech ? 'Crop & Area' : 'Crop & Field Size', `${f.crop || ''} (${f.area_acres || 0} acres)`],
      [isTech ? 'Allocated Volume' : 'Water Planned', `${Number(allocated || 0).toLocaleString()} Litres`],
      [isTech ? 'Delivered Volume' : 'Water Received', `${Number(delivered || 0).toLocaleString()} Litres`],
      [isTech ? 'Program' : 'Power', isTech ? 'PM-KUSUM Solar Smart Grid' : 'Solar Water Pump']
    ],
    footerNote: isTech ? 'Need-Weighted Nash Bargaining • 4 kW Solar PV' : 'Fair Water Sharing • Solar Powered'
  });
  document.getElementById('slip-modal').classList.remove('hidden');
}

// ==================== MULTI-PLOT CRUD ====================
function populatePlotCropDropdown(selectedCrop = '') {
  const sel = document.getElementById('plot-form-crop');
  if (!sel) return;
  sel.innerHTML = crops.map(c =>
    `<option value="${esc(c.name)}" ${c.name === selectedCrop ? 'selected' : ''}>${esc(c.name)} (${c.duration_days} days)</option>`
  ).join('');
}

function openRegisterPlotModal() {
  editingPlotId = null;
  document.getElementById('plot-modal-title').innerHTML = `${ico('layers')} Register New Plot`;
  document.getElementById('plot-modal-btn').textContent = 'Save Plot';
  document.getElementById('plot-modal-id').value = '';
  document.getElementById('plot-modal-error').style.display = 'none';
  document.getElementById('plot-form-name').value = '';
  document.getElementById('plot-form-area').value = '0.50';
  document.getElementById('plot-form-notes').value = '';
  document.getElementById('plot-form-soil').value = 'Clay Loam';
  document.getElementById('plot-form-date').value = new Date().toISOString().split('T')[0];
  populatePlotCropDropdown('Rice (Paddy)');
  updatePlotDateAgeCalc();
  document.getElementById('plot-modal').classList.remove('hidden');
}

function openEditPlotModal(plotId) {
  const plot = currentFarmerProfile?.plots?.find(p => p.id === plotId);
  if (!plot) return;
  editingPlotId = plotId;
  document.getElementById('plot-modal-title').innerHTML = `${ico('edit')} Edit Plot: ${esc(plot.name || plot.id)}`;
  document.getElementById('plot-modal-btn').textContent = 'Update Plot';
  document.getElementById('plot-modal-id').value = plot.id;
  document.getElementById('plot-modal-error').style.display = 'none';
  document.getElementById('plot-form-name').value = plot.name || '';
  document.getElementById('plot-form-area').value = plot.area_acres;
  document.getElementById('plot-form-date').value = plot.sowing_date || new Date().toISOString().split('T')[0];
  document.getElementById('plot-form-soil').value = plot.soil_type || 'Clay Loam';
  document.getElementById('plot-form-notes').value = plot.notes || '';
  populatePlotCropDropdown(plot.crop);
  updatePlotDateAgeCalc();
  document.getElementById('plot-modal').classList.remove('hidden');
}

function updatePlotDateAgeCalc() {
  const dVal = document.getElementById('plot-form-date')?.value;
  const cropName = document.getElementById('plot-form-crop')?.value;
  const areaVal = parseFloat(document.getElementById('plot-form-area')?.value) || 0.1;
  if (!dVal || !cropName) return;

  const ageDays = Math.max(0, Math.floor((Date.now() - new Date(dVal + 'T00:00:00')) / 86400000));
  const dur = (crops.find(c => c.name === cropName) || { duration_days: 120 }).duration_days;
  const daysLeft = Math.max(0, dur - ageDays);
  const pct = ageDays / dur;

  const stage = interfaceMode === 'coordinator'
    ? (pct >= 1 ? 'Harvest Ready' : (pct > 0.8 ? 'Late / Ripening' : (pct > 0.2 ? 'Vegetative / Mid-Season' : 'Initial Stage')))
    : (pct >= 1 ? 'Ready to Harvest' : (pct > 0.8 ? 'Almost Ready' : (pct > 0.2 ? 'Growing Strong' : 'Just Planted')));
  const kc = pct <= 0.2 ? 0.4 : (pct <= 0.8 ? 1.15 : 0.7);
  const dailyLitres = Math.round((kc * 5.0 * (areaVal * 4046.856)) / 0.85);
  const totalLitres = Math.round(dailyLitres * Math.max(1, daysLeft));

  document.getElementById('plot-prev-age-badge').textContent = `${ageDays} Days Old`;
  document.getElementById('plot-prev-stage').textContent = stage;
  document.getElementById('plot-prev-harvest').textContent = `~${daysLeft}d (${dur}d cycle)`;
  document.getElementById('plot-prev-water').textContent = interfaceMode === 'coordinator'
    ? `~${dailyLitres.toLocaleString()} L/d (Kc ${kc})`
    : `~${dailyLitres.toLocaleString()} Litres/day`;
  document.getElementById('plot-prev-total-water').textContent = `~${totalLitres.toLocaleString()} L`;
}

async function submitPlotForm() {
  const errEl = document.getElementById('plot-modal-error');
  errEl.style.display = 'none';
  const body = {
    name: document.getElementById('plot-form-name').value.trim(),
    crop: document.getElementById('plot-form-crop').value,
    area_acres: document.getElementById('plot-form-area').value,
    sowing_date: document.getElementById('plot-form-date').value,
    soil_type: document.getElementById('plot-form-soil').value,
    notes: document.getElementById('plot-form-notes').value.trim()
  };

  if (!body.name || !body.crop || !body.area_acres || !body.sowing_date) {
    errEl.textContent = 'Please fill all required fields.';
    errEl.style.display = 'block';
    return;
  }

  const res = editingPlotId
    ? await api(`/api/farmer/plots/${encodeURIComponent(editingPlotId)}`, 'PUT', body)
    : await api('/api/farmer/plots', 'POST', body);

  if (res.ok) {
    closeModal('plot-modal');
    toast(editingPlotId ? 'Plot updated.' : 'New plot registered.');
    loadFarmerPortal();
    loadNotifications();
  } else {
    errEl.textContent = res.error || 'Failed to save plot.';
    errEl.style.display = 'block';
  }
}

async function deletePlot(plotId) {
  const ok = await confirmAction({
    title: 'Remove Plot',
    message: 'Remove this cultivated plot from your farm profile? Remaining plots and history stay intact.',
    confirmText: 'Remove Plot',
    danger: true
  });
  if (!ok) return;
  const res = await api(`/api/farmer/plots/${encodeURIComponent(plotId)}`, 'DELETE');
  if (res.ok) {
    toast('Plot removed.');
    loadFarmerPortal();
  } else {
    toast(res.error || 'Failed to remove plot', 'error');
  }
}

// ==================== GEOLOCATION WEATHER ====================
let farmerLiveLocation = { lat: 10.78, lon: 79.13, name: 'Cauvery Delta / Thanjavur' };
const AG_REGIONS = {
  thanjavur: { lat: 10.78, lon: 79.13, name: 'Cauvery Delta / Thanjavur (10.78° N, 79.13° E)' },
  punjab: { lat: 30.90, lon: 75.85, name: 'Punjab / Ludhiana (30.90° N, 75.85° E)' },
  nashik: { lat: 19.99, lon: 73.78, name: 'Maharashtra / Nashik (19.99° N, 73.78° E)' },
  mandya: { lat: 12.52, lon: 76.89, name: 'Karnataka / Mandya (12.52° N, 76.89° E)' },
  karnal: { lat: 29.68, lon: 76.99, name: 'Haryana / Karnal (29.68° N, 76.99° E)' }
};

async function changeFarmerWeatherRegion(val) {
  if (!AG_REGIONS[val]) return;
  farmerLiveLocation = AG_REGIONS[val];
  await fetchLiveWeather();
  toast(`Weather updated for ${AG_REGIONS[val].name.split('(')[0].trim()}`, 'info');
}

function detectLiveLocation(btn) {
  if (!navigator.geolocation) {
    toast('Geolocation is not supported in this browser.', 'warning');
    return;
  }
  const orig = btn ? btn.innerHTML : '';
  if (btn) btn.innerHTML = `<span class="spin">${ico('refresh')}</span> Locating…`;
  navigator.geolocation.getCurrentPosition(
    async pos => {
      farmerLiveLocation = {
        lat: pos.coords.latitude,
        lon: pos.coords.longitude,
        name: `Live GPS (${pos.coords.latitude.toFixed(2)}° N, ${pos.coords.longitude.toFixed(2)}° E)`
      };
      await fetchLiveWeather();
      toast('Live GPS forecast acquired.');
      if (btn) btn.innerHTML = orig;
    },
    err => {
      toast('Could not acquire GPS location: ' + err.message, 'warning');
      if (btn) btn.innerHTML = orig;
    },
    { timeout: 8000, enableHighAccuracy: true }
  );
}

async function fetchLiveWeather() {
  const url = `/api/weather/live?lat=${farmerLiveLocation.lat}&lon=${farmerLiveLocation.lon}&location_name=${encodeURIComponent(farmerLiveLocation.name)}`;
  const res = await api(url);
  if (res && res.current && currentFarmerProfile) {
    currentFarmerProfile.weather_forecast = res;
    loadFarmerPortal();
  }
}

async function refreshFarmerTelemetry(btn) {
  if (btn) { btn.disabled = true; btn.innerHTML = `<span class="spin">${ico('refresh')}</span>`; }
  await loadFarmerPortal();
  toast('Field telemetry refreshed.', 'info');
}

// ==================== VOICE ASSISTANT & VALVE PULSE ====================
function speakFieldAdvisory() {
  if (!('speechSynthesis' in window)) {
    toast('Audio briefing is not supported in this browser.', 'warning');
    return;
  }
  if (isSpeaking) {
    window.speechSynthesis.cancel();
    isSpeaking = false;
    updateVoiceButton(false);
    return;
  }
  const f = currentFarmerProfile;
  if (!f) return;
  const moisture = Math.round(f.last_soil_moisture || 72);
  const soilMsg = moisture >= 55 ? 'Your soil has enough water.' : 'Your soil is getting dry, so please ask for water soon.';
  const text = `Hello ${f.name}. Your ${f.crop} has been growing for ${f.crop_age_days} days. ${soilMsg} The best time to water with free sunlight is between 10 in the morning and 3:30 in the afternoon.`;
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = 0.96;
  utter.onstart = () => { isSpeaking = true; updateVoiceButton(true); };
  utter.onend = () => { isSpeaking = false; updateVoiceButton(false); };
  utter.onerror = () => { isSpeaking = false; updateVoiceButton(false); };
  window.speechSynthesis.speak(utter);
}

function updateVoiceButton(active) {
  const btn = document.getElementById('voice-advisory-btn');
  if (!btn) return;
  btn.classList.toggle('speaking', active);
  btn.innerHTML = active
    ? `<div class="fqa-ico sky"><span class="sound-wave"><span class="sound-bar"></span><span class="sound-bar"></span><span class="sound-bar"></span><span class="sound-bar"></span></span></div><div><div class="fqa-title">Stop Listening</div><div class="fqa-sub">Playing today's update…</div></div>`
    : `<div class="fqa-ico sky">${ico('volume-2')}</div><div><div class="fqa-title">Listen to Update</div><div class="fqa-sub">Hear today's farm report</div></div>`;
}

function testFarmerValvePulse(btn) {
  if (btn) { btn.disabled = true; btn.innerHTML = `<span class="spin">${ico('refresh')}</span> Testing…`; }
  const pipe = document.getElementById('farmer-pipe-anim');
  const valve = document.getElementById('farmer-valve-self');
  if (pipe) { pipe.classList.remove('idle'); pipe.classList.add('fast'); }
  if (valve) valve.classList.add('pulse');
  playNotificationChime();
  toast(interfaceMode === 'coordinator' ? 'Valve test pulse sent — solenoid responded.' : 'Your water tap is working and ready!', 'info');
  setTimeout(() => {
    if (pipe) pipe.classList.remove('fast');
    if (valve) valve.classList.remove('pulse');
    if (btn) { btn.disabled = false; btn.innerHTML = `${ico('play')} Test My Tap`; }
  }, 3600);
}

// ==================== CSV EXPORTS ====================
function exportFarmersCSV() {
  if (!farmersData.length) { toast('No farmers to export.', 'warning'); return; }
  let csv = 'ID,Name,Crop,Area (Acres),Age (Days),Daily Water Need (L),Has Password,Status\n';
  farmersData.forEach(f => {
    csv += `"${f.id}","${f.name}","${f.crop}",${f.area_acres},${f.crop_age_days},${f.daily_water_estimate},${f.has_password ? 'Yes' : 'No'},${f.status}\n`;
  });
  downloadCSV(csv, 'farmflow_farmers.csv');
  toast('Farmers CSV exported.');
}

function exportIrrigationCSV() {
  if (!lastIrrResult || !lastIrrResult.rows) { toast('Run an irrigation allocation first.', 'warning'); return; }
  let csv = 'Farmer,Farmer ID,Crop,Soil Moisture (%),Demand (L),Allocated (L),Delivered (L),Satisfaction (%)\n';
  lastIrrResult.rows.forEach(r => {
    csv += `"${r.farmer}","${r.farmerId}","${r.crop}",${r.soil_moisture},${r.demand},${r.allocated},${r.delivered},${r.satisfied_pct}\n`;
  });
  downloadCSV(csv, 'farmflow_irrigation_result.csv');
  toast('Allocation CSV exported.');
}

function downloadCSV(content, filename) {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

// ==================== GLOBAL EVENTS ====================
document.querySelectorAll('.modal-overlay').forEach(el => {
  el.addEventListener('click', e => {
    if (e.target === el) {
      if (el.id === 'confirm-modal') resolveConfirm(false);
      else el.classList.add('hidden');
    }
  });
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay:not(.hidden)').forEach(m => {
      if (m.id === 'confirm-modal') resolveConfirm(false);
      else m.classList.add('hidden');
    });
    document.getElementById('notif-drawer')?.classList.remove('open');
    toggleSidebar(false);
    closeNavMenus();
  } else if (e.key === 'Enter' && document.getElementById('login-page').classList.contains('active')) {
    if (e.target.tagName === 'INPUT') {
      if (currentRole === 'farmer') farmerLogin();
      else adminLogin();
    }
  }
});

// ==================== BOOTSTRAP ====================
async function init() {
  hydrateIcons();
  initTheme();
  initLandingNavScroll();
  initLandingReveals();
  updateFairnessDemo(document.getElementById('fairness-slider')?.value || 55);
  loadLoginTelemetryPreview();

  const res = await api('/api/auth/status');
  if (res.adminSetupRequired) {
    adminSetupRequired = true;
    switchRole('admin');
    document.getElementById('admin-setup-note').style.display = 'block';
    document.getElementById('admin-confirm-group').style.display = 'block';
    document.getElementById('admin-pass-hint').style.display = 'inline';
    document.getElementById('admin-login-btn').textContent = 'Create Admin Account';
  } else {
    adminSetupRequired = false;
    document.getElementById('admin-setup-note').style.display = 'none';
    document.getElementById('admin-confirm-group').style.display = 'none';
    document.getElementById('admin-pass-hint').style.display = 'none';
  }

  const cropsData = await api('/api/crops');
  if (Array.isArray(cropsData)) {
    crops = cropsData;
    const cropCntEl = document.getElementById('ff-crop-count');
    if (cropCntEl && cropsData.length) {
      cropCntEl.dataset.countTo = String(cropsData.length);
      cropCntEl.textContent = String(cropsData.length);
    }
  }
  populateCropDropdown();

  if (res.loggedIn) {
    if (res.role === 'admin') showAdmin(res.username);
    else if (res.role === 'farmer') showFarmer(res.username);
  }

  setInterval(() => {
    if (document.getElementById('admin-page').classList.contains('active') ||
        document.getElementById('farmer-page').classList.contains('active')) {
      loadNotifications();
    }
  }, 15000);
}

init();
