/* ==========================================================================
   FARMFLOW — FROM SUN TO SOIL INTERACTIVE ENGINE (v40)
   Waterline Scroll Conduit · Split-Flap Display · 7-Stage Blueprint
   Genuine 6-Plot Irrigation Simulator · Warm-Paper Farmer's Day
   Coordinator Command Centre · Connected Ecosystem Signal Propagation
   ========================================================================== */

(function () {
  'use strict';

  const prefersReduced = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Split-Flap Mechanical Typography Engine ---------- */
  window.updateSplitFlap = function (elOrId, rawText, tone = '') {
    const el = typeof elOrId === 'string' ? document.getElementById(elOrId) : elOrId;
    if (!el) return;
    const text = String(rawText).trim().toUpperCase();
    const prev = el.dataset.flapText || '';
    if (prev === text && el.children.length === text.length) return;
    el.dataset.flapText = text;

    const chars = text.split('');
    el.innerHTML = chars.map((ch, idx) => {
      if (ch === ' ') return '<span class="ff-flap-gap" aria-hidden="true"></span>';
      const changed = prev[idx] !== ch && !prefersReduced();
      const cls = ['ff-flap', tone, changed ? 'flipping' : ''].filter(Boolean).join(' ');
      const delay = changed ? ` style="animation-delay:${idx * 28}ms"` : '';
      return `<span class="${cls}"${delay}>${ch}</span>`;
    }).join('');
  };

  /* ---------- 2. Recurring FarmFlow Waterline Scroll Conduit ---------- */
  function initWaterline() {
    const topFill = document.getElementById('ff-waterline-top-fill');
    const spine = document.getElementById('ff-waterline-spine');
    const spineFill = document.getElementById('ff-waterline-spine-fill');
    if (!topFill && !spineFill) return;

    let tick = false;
    const update = () => {
      tick = false;
      const landing = document.getElementById('login-page');
      if (!landing || !landing.classList.contains('active')) {
        if (spine) spine.classList.remove('visible');
        return;
      }
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const prog = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      if (topFill) topFill.style.width = `${(prog * 100).toFixed(2)}%`;
      if (spine) spine.classList.toggle('visible', window.scrollY > 360);
      if (spineFill) spineFill.style.transform = `scaleY(${prog.toFixed(4)})`;
    };
    window.addEventListener('scroll', () => {
      if (!tick) { tick = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------- 3. Chapter A — Split-Flap Fairness Contrast Sync ---------- */
  function wrapFairnessSplitFlap() {
    if (typeof window.updateFairnessDemo !== 'function') return;
    const orig = window.updateFairnessDemo;
    window.updateFairnessDemo = function (val) {
      orig(val);
      const pct = Math.max(25, Math.min(100, parseInt(val, 10) || 55));
      const oldStatus = pct >= 95 ? '100% OK' : (pct <= 45 ? '2 DRY' : (pct <= 70 ? '1 DRY' : 'UNEVEN'));
      const oldTone = pct >= 95 ? 'accent-ok' : (pct <= 70 ? 'accent-dry' : 'accent-warn');
      window.updateSplitFlap('ff-flap-old', oldStatus, oldTone);
      window.updateSplitFlap('ff-flap-new', `${pct}% OK`, 'accent-ok');
      window.dispatchEvent(new CustomEvent('ff:fairness-change', { detail: { pct } }));
    };
    window.updateSplitFlap('ff-flap-old', '1 DRY', 'accent-dry');
    window.updateSplitFlap('ff-flap-new', '55% OK', 'accent-ok');
  }

  /* ---------- 4. Chapter B — 7-Stage Technical Blueprint ---------- */
  const BP_STEPS = [
    { title: '01 · Sunlight Hits the Field Array', desc: 'Direct daylight drives peak irrigation between 10:00 AM and 3:30 PM — eliminating diesel fuel runs during sunny weeks.', m1l: 'Peak Window', m1v: '10:00–15:30', m2l: 'Fuel Spec', m2v: '0 L diesel' },
    { title: '02 · Solar PV Panels Convert Energy', desc: '4.0 kW DC solar array feeds both the pump controller and the 48V LiFePO4 battery bank simultaneously.', m1l: 'Array Output', m1v: '4.0 kW peak', m2l: 'Bus Voltage', m2v: '48V DC' },
    { title: '03 · 5HP DC Pump Builds Head', desc: 'Pressurized water lifts into the shared network smoothly without grid surges or exhaust fumes.', m1l: 'Operating Head', m1v: '18 m / 1.85 bar', m2l: 'Safety Floor', m2v: '20% SoC' },
    { title: '04 · Shared Canal Reservoir Buffers Flow', desc: 'A calm central reservoir absorbs cloudy intervals so lateral lines maintain steady pressure when valves open.', m1l: 'Buffer Role', m1v: 'Cloud smooth', m2l: 'Main Line', m2v: '100mm PVC' },
    { title: '05 · Pressurized Mainline Distributes', desc: 'Water travels cleanly down the 100mm mainline instead of seeping away in unlined head-end ditches.', m1l: 'Zones Fed', m1v: '6 plots', m2l: 'Allocation', m2v: 'Nash split' },
    { title: '06 · Solenoid Valves Sequence Turns', desc: 'Each lateral valve opens or throttles according to crop age, root moisture, and incoming 5-day rain probability.', m1l: 'Valve Logic', m1v: 'ETc weighted', m2l: 'Upstream Cap', m2v: 'Enabled' },
    { title: '07 · Individual Fields Receive Proof', desc: 'Both head-end and tail-end rows receive their documented share, logged straight into a printable Water Slip.', m1l: 'Tail-End Guard', m1v: '0% prevented', m2l: 'Receipt', m2v: 'Timestamped' }
  ];

  window.selectBlueprintStep = function (idx) {
    const step = Math.max(0, Math.min(BP_STEPS.length - 1, Number(idx) || 0));
    const cfg = BP_STEPS[step];
    if (typeof window.playSoftTap === 'function') window.playSoftTap(460 + step * 35);
    document.querySelectorAll('.ff-bp-step').forEach((el, i) => {
      el.classList.toggle('active', i === step);
      el.classList.toggle('done', i < step);
      el.setAttribute('aria-pressed', String(i === step));
    });
    const prog = document.getElementById('ff-bp-prog-fill');
    if (prog) prog.style.width = `${(((step + 1) / BP_STEPS.length) * 100).toFixed(1)}%`;
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('ff-bp-title', cfg.title);
    set('ff-bp-desc', cfg.desc);
    set('ff-bp-m1-l', cfg.m1l);
    set('ff-bp-m1-v', cfg.m1v);
    set('ff-bp-m2-l', cfg.m2l);
    set('ff-bp-m2-v', cfg.m2v);
    window.dispatchEvent(new CustomEvent('ff:bp-step', { detail: { step } }));
  };

  /* ---------- 5. Chapter C — Genuine 6-Plot Irrigation Network Simulator ---------- */
  const SIM_PLOTS = {
    N1: { name: 'N1 · Rice (Paddy)', crop: 'Rice (Paddy)', moisture: 72, kc: 1.15, demand: 420, zone: 'Upstream', open: true },
    N2: { name: 'N2 · Tomato Row', crop: 'Tomato', moisture: 46, kc: 1.05, demand: 290, zone: 'Midstream', open: true },
    N3: { name: 'N3 · Maize Plot', crop: 'Maize', moisture: 58, kc: 0.92, demand: 260, zone: 'Tail-End', open: true },
    S1: { name: 'S1 · Groundnut', crop: 'Groundnut', moisture: 41, kc: 0.88, demand: 230, zone: 'Upstream', open: true },
    S2: { name: 'S2 · Pearl Millet', crop: 'Pearl millet', moisture: 68, kc: 0.72, demand: 190, zone: 'Midstream', open: false },
    S3: { name: 'S3 · Green Pulses', crop: 'Pulses', moisture: 39, kc: 0.95, demand: 240, zone: 'Tail-End', open: true }
  };
  let selectedSimPlot = 'N1';

  function emitValveSync() {
    const states = {};
    Object.entries(SIM_PLOTS).forEach(([k, v]) => { states[k] = v.open; });
    const openCount = Object.values(SIM_PLOTS).filter(p => p.open).length;
    window.__ffSimState = { plots: SIM_PLOTS, openCount, selected: selectedSimPlot };
    window.dispatchEvent(new CustomEvent('ff:valve-change', { detail: { states, plots: SIM_PLOTS, openCount, selected: selectedSimPlot } }));
  }

  function appendCmdLog(msg, tone = '') {
    const list = document.getElementById('ff-cmd-log');
    if (!list) return;
    const now = new Date();
    const ts = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    const li = document.createElement('li');
    if (tone) li.className = tone;
    li.innerHTML = `<time>${ts}</time>${msg}`;
    list.prepend(li);
    while (list.children.length > 7) list.removeChild(list.lastChild);
  }

  function renderSimUI() {
    const active = Object.values(SIM_PLOTS).filter(p => p.open);
    const activeCount = active.length;
    const totalFlowLpm = active.reduce((s, p) => s + Math.round(p.demand / 60), 0);
    const pressureBar = activeCount === 0 ? 0.0 : +(2.15 - activeCount * 0.08).toFixed(2);
    const fairness = activeCount === 0 ? '0.00' : (activeCount >= 4 ? '0.94' : '0.86');
    const cur = SIM_PLOTS[selectedSimPlot];

    // SVG plot visuals + pipe flow animation
    Object.entries(SIM_PLOTS).forEach(([id, p]) => {
      const g = document.querySelector(`.ff-sim-plot[data-plot="${id}"]`);
      if (g) {
        g.classList.toggle('selected', id === selectedSimPlot);
        g.classList.toggle('closed', !p.open);
        g.setAttribute('aria-pressed', String(id === selectedSimPlot));
      }
      const pipe = document.getElementById(`ff-sim-pipe-${id}`);
      if (pipe) pipe.classList.toggle('closed', !p.open);
      const st = document.getElementById(`ff-sim-st-${id}`);
      if (st) st.textContent = p.open ? `OPEN · ${p.moisture}%` : 'CLOSED';
      const chip = document.querySelector(`.ff-si-chip[data-chip-plot="${id}"]`);
      if (chip) {
        chip.classList.toggle('selected', id === selectedSimPlot);
        chip.classList.toggle('closed', !p.open);
      }
      // Sync Chapter E Command Centre valve matrix
      const cv = document.getElementById(`ff-cv-${id}`);
      if (cv) {
        cv.textContent = p.open ? `OPEN (${Math.round(p.demand / 60)} L/m)` : 'CLOSED';
        cv.classList.toggle('closed', !p.open);
      }
    });

    // Inspector panel
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('ff-si-name', cur.name);
    set('ff-si-meta', `${cur.zone} · Kc ${cur.kc.toFixed(2)} · Illustrative`);
    set('ff-si-moist', `${cur.moisture}%`);
    set('ff-si-alloc', cur.open ? `${cur.demand} L/d` : '0 L/d');
    set('ff-si-flow', `${totalFlowLpm} L/min`);
    set('ff-si-press', `${pressureBar.toFixed(2)} bar`);
    set('ff-si-open-cnt', `${activeCount} / 6 open`);

    const btn = document.getElementById('ff-valve-toggle-btn');
    if (btn) {
      btn.textContent = cur.open ? 'Valve OPEN — Close' : 'Valve CLOSED — Open';
      btn.classList.toggle('is-closed', !cur.open);
    }

    // Sync Command Centre top KPIs + split-flap
    set('ff-cmd-flow', `${totalFlowLpm} L/m`);
    set('ff-cmd-press', `${pressureBar.toFixed(2)} bar`);
    set('ff-cmd-fair', fairness);
    set('ff-cmd-open', `${activeCount}/6`);
    window.updateSplitFlap('ff-flap-sim', `${activeCount} ON`, activeCount >= 4 ? 'accent-ok' : (activeCount > 0 ? 'accent-warn' : 'accent-dry'));
  }

  window.selectSimPlot = function (id) {
    if (!SIM_PLOTS[id]) return;
    selectedSimPlot = id;
    if (typeof window.playSoftTap === 'function') window.playSoftTap(520);
    renderSimUI();
    emitValveSync();
  };

  window.toggleSimValve = function () {
    const p = SIM_PLOTS[selectedSimPlot];
    if (!p) return;
    p.open = !p.open;
    if (typeof window.playSoftTap === 'function') window.playSoftTap(p.open ? 640 : 380);
    renderSimUI();
    emitValveSync();
    appendCmdLog(`Simulated valve <b>${selectedSimPlot}</b> (${p.crop}) switched <b>${p.open ? 'OPEN' : 'CLOSED'}</b>.`, p.open ? '' : 'warn');
  };

  /* ---------- 6. Chapter D — Tactile Warm-Paper Farmer's Day ---------- */
  const FARMER_FIELDS = {
    rice: {
      title: 'Rice Parcel · Plot N1', window: '10:30 AM – 11:45 AM', water: '420 L (Solar)',
      moisture: '72%', arcPct: 72, state: 'Healthy',
      note: 'Roots sit comfortably moist ahead of midday sun. Wait for peak solar window before topping up the standing water depth.',
      slipPlot: 'Rice Field (Plot N1)', slipAmt: '420 L · Solar DC'
    },
    tomato: {
      title: 'Tomato Row · Plot N2', window: '11:45 AM – 12:30 PM', water: '290 L (Solar)',
      moisture: '46%', arcPct: 46, state: 'Water Today',
      note: 'Flowering tomatoes need steady moisture under dry winds. Your turn is scheduled automatically inside the peak solar window.',
      slipPlot: 'Tomato Row (Plot N2)', slipAmt: '290 L · Solar DC'
    },
    millet: {
      title: 'Pearl Millet · Plot S2', window: 'Rest Today', water: '0 L (Saved)',
      moisture: '68%', arcPct: 68, state: 'Resting',
      note: 'Drought-hardy millet has ample soil reserve today. Your unused share is redirected to thirstier flowering rows down the canal.',
      slipPlot: 'Pearl Millet (Plot S2)', slipAmt: 'Saved for neighbors'
    }
  };

  window.selectFarmerDayField = function (key) {
    const f = FARMER_FIELDS[key];
    if (!f) return;
    if (typeof window.playSoftTap === 'function') window.playSoftTap(540);
    document.querySelectorAll('.ff-ftag').forEach(b => b.classList.toggle('active', b.dataset.ffield === key));
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('ff-fd-title', f.title);
    set('ff-fd-window', f.window);
    set('ff-fd-water', f.water);
    set('ff-fd-moist', f.moisture);
    set('ff-fd-state', f.state);
    set('ff-fd-note', f.note);
    set('ff-fd-phone-pct', f.moisture);
    set('ff-fd-phone-pill', f.state);
    set('ff-fd-phone-plot', f.slipPlot);
    set('ff-fd-phone-amt', f.slipAmt);
  };

  /* ---------- 7. Chapter F — Connected Ecosystem Signal Propagation ---------- */
  const ECO_EVENTS = {
    moisture: {
      title: 'Low moisture signal · Tail-End S3 (39%)',
      desc: 'Plot S3 soil sensor → Allocation Engine raises ETc priority → Coordinator Desk highlights S3 valve.',
      log: 'Ecosystem event: <b>Low moisture (39%)</b> on S3 routed to Fairness Engine & Command Centre.',
      tone: 'warn'
    },
    rain: {
      title: '5-Day rain forecast · 14mm incoming',
      desc: 'Weather feed → Irrigation demand drops automatically → Solar reserve stays conserved for sunny days.',
      log: 'Ecosystem event: <b>Rain forecast (14mm)</b> lowered estimated pump load automatically.',
      tone: ''
    },
    request: {
      title: 'One-tap water request · Farmer Portal',
      desc: 'Farmer phone → Request queued → Need-weighted solver checks fair share → Coordinator approves.',
      log: 'Ecosystem event: <b>Water request</b> tapped by Plot N2 grower; queued for Nash turn.',
      tone: ''
    },
    battery: {
      title: '20% LiFePO4 cutoff guard triggered',
      desc: 'Battery monitor → Interlock pauses 5HP DC pump → All valves close safely → Alert logged.',
      log: 'Ecosystem alert: <b>20% battery floor</b> simulated — pump interlock paused cycle safely.',
      tone: 'alert'
    }
  };

  window.triggerEcoEvent = function (key) {
    const cfg = ECO_EVENTS[key];
    if (!cfg) return;
    if (typeof window.playSoftTap === 'function') window.playSoftTap(key === 'battery' ? 370 : 600);
    document.querySelectorAll('.ff-eco-btn').forEach(b => b.classList.toggle('active', b.dataset.eco === key));
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('ff-eco-title', cfg.title);
    set('ff-eco-desc', cfg.desc);

    const pulse = document.getElementById('ff-eco-signal-pulse');
    if (pulse) {
      const colorMap = { moisture: '#f0c36e', rain: '#8fc4dd', request: '#d7f39d', battery: '#f29494' };
      const haloColor = colorMap[key] || '#d7f39d';
      const core = pulse.querySelector('.ff-eco-pulse-core');
      const halo = pulse.querySelector('.ff-eco-pulse-halo');
      if (core) core.setAttribute('fill', haloColor);
      if (halo) halo.setAttribute('fill', haloColor);
      if (!prefersReduced()) {
        pulse.style.display = 'inline';
        const anim = pulse.querySelector('animateMotion');
        if (anim && typeof anim.beginElement === 'function') anim.beginElement();
      }
    }
    appendCmdLog(cfg.log, cfg.tone);
    window.dispatchEvent(new CustomEvent('ff:eco-event', { detail: { key } }));
  };

  /* ---------- 8. Crop Science 3D Cutaway Bridge ---------- */
  function wrapCropScience() {
    if (typeof window.updateCropScienceStage !== 'function') return;
    const orig = window.updateCropScienceStage;
    window.updateCropScienceStage = function (day) {
      orig(day);
      window.dispatchEvent(new CustomEvent('ff:crop-day', { detail: { day: Number(day) || 65 } }));
    };
  }

  /* ---------- Bootstrap ---------- */
  function bootSunToSoil() {
    initWaterline();
    wrapFairnessSplitFlap();
    wrapCropScience();
    window.selectBlueprintStep(0);
    renderSimUI();
    emitValveSync();
    window.selectFarmerDayField('rice');
    appendCmdLog('Command Centre preview synced with 6-plot simulator (illustrative data).');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootSunToSoil);
  else bootSunToSoil();
})();
