/* ==========================================================================
   FARMFLOW — ONE CONTINUOUS PERSISTENT 3D WORLD CONTROLLER (v46)
   ONE WebGLRenderer · ONE Scene · ONE Camera · ONE buildFarmWorld() · ONE rAF
   Continuously spans:
     1. Hero sunlit diorama (clearAlpha: 0.0, rounded frame clip)
     2. Pinned 355vh 7-stage spline flight (#farm-world-journey, alpha: 1.0)
     3. Continuous ambient evolving backdrop across Chapters 02–11 behind
        translucent dark Cypress bands — zero resets, zero second canvas!
   ========================================================================== */

import * as THREE from '/vendor/three/three.module.js';
import { buildFarmWorld } from '/farm-world-builder.js?v=43';

const STAGES = [
  {
    idx: 0, p: 0.00,
    tag: '01 · Wide Aerial World',
    title: 'One sunlit farm, six shared plots.',
    body: 'Every acre starts beneath the same morning sky. Boundaries glow across the canal grid before the first valve opens.',
    metricL: 'Array & Bus', metricV: '4 kW · 48V',
    cam: [9.2, 7.0, 12.0], target: [-0.30, -0.35, 0.0],
    solar: 0.35, pump: 0.25, mainline: 0.35, bp: 0.0, focus: null
  },
  {
    idx: 1, p: 0.17,
    tag: '02 · Sunlight to Solar Array',
    title: 'Daylight sweeps the panels into DC power.',
    body: 'A 4.0 kW tilted PV array charges the 48V / 12 kWh LiFePO4 battery cabinet directly — 20% SoC floor protects reserve life.',
    metricL: 'DC Feed', metricV: '48V · 12 kWh',
    cam: [-1.15, 3.05, 5.25], target: [-3.35, 0.20, 1.45],
    solar: 1.0, pump: 0.35, mainline: 0.40, bp: 0.0, focus: null
  },
  {
    idx: 2, p: 0.34,
    tag: '03 · Pump & Reservoir Ignition',
    title: 'Energy becomes calm, steady pressure.',
    body: 'Inside the pump shed, the 5 HP DC impeller spins up and buffers the shared reservoir so passing clouds never break flow.',
    metricL: 'Head Pressure', metricV: '1.85 bar / 18m',
    cam: [-0.95, 2.75, 4.10], target: [-3.35, 0.25, -0.25],
    solar: 0.85, pump: 1.0, mainline: 0.65, bp: 0.0, focus: null
  },
  {
    idx: 3, p: 0.52,
    tag: '04 · Along the 100mm Mainline',
    title: 'Water travels past every solenoid gate.',
    body: 'Glowing pulses trace the pressurized 100mm PVC canal straight to active lateral branches — synced live with the simulator valves.',
    metricL: 'Active Valves', metricV: '5 / 6 OPEN',
    cam: [2.00, 2.25, 4.60], target: [0.25, -0.10, 0.0],
    solar: 0.72, pump: 0.96, mainline: 1.0, bp: 0.06, focus: null
  },
  {
    idx: 4, p: 0.69,
    tag: '05 · Into the Tail-End Field',
    title: 'The farthest plot drinks on time.',
    body: 'Descending onto Maize Plot N3 at the far end of the canal — raised boundary highlighting marks its protected fair-share turn.',
    metricL: 'Plot N3 Status', metricV: 'OPEN · 58%',
    cam: [4.85, 2.65, 3.25], target: [2.45, 0.00, -1.35],
    solar: 0.65, pump: 0.85, mainline: 1.0, bp: 0.08, focus: 'N3'
  },
  {
    idx: 5, p: 0.84,
    tag: '06 · Hybrid Technical Map',
    title: 'Real farmland transforms into live telemetry.',
    body: 'Pulling overhead, plot heights morph to illustrate relative crop water demand while glowing cyan vectors reveal the distribution map.',
    metricL: 'View Mode', metricV: 'Blueprint',
    cam: [0.40, 10.60, 3.80], target: [-0.30, -0.50, 0.0],
    solar: 0.60, pump: 0.75, mainline: 1.0, bp: 1.0, focus: null
  },
  {
    idx: 6, p: 1.00,
    tag: '07 · Complete Ecosystem',
    title: 'Sun, water, soil, and proof — connected.',
    body: 'Zooming back out across all six plots, solar energy, hydraulics, and fair scheduling work together as one cooperative system.',
    metricL: 'Diesel Spec', metricV: '0 L / cycle',
    cam: [8.60, 6.40, 11.20], target: [-0.25, -0.25, 0.0],
    solar: 0.80, pump: 0.85, mainline: 1.0, bp: 0.18, focus: null
  }
];

// Ambient camera choreography mapped directly to all 11 landing chapters
const AMBIENT_CHAPTER_POSES = {
  'main-landing-content': { cam: [8.6, 6.4, 11.2], target: [-0.25, -0.25, 0.0], solar: 0.8, pump: 0.8, bp: 0.18, focus: null },
  'the-story':            { cam: [4.2, 4.4, 7.6], target: [0.4, 0.0, 0.0], solar: 0.45, pump: 0.55, bp: 0.1, focus: null },
  'blueprint-system':     { cam: [-2.2, 3.8, 6.2], target: [-3.2, 0.2, 0.6], solar: 0.95, pump: 0.75, bp: 0.45, focus: null },
  'irrigation-sim':       { cam: [1.2, 5.2, 7.4], target: [0.5, 0.0, 0.0], solar: 0.65, pump: 0.92, bp: 0.35, focus: null },
  'farmers-day':          { cam: [4.6, 3.2, 4.8], target: [2.6, 0.1, -1.2], solar: 0.55, pump: 0.62, bp: 0.05, focus: 'N3' },
  'command-centre':       { cam: [0.6, 10.2, 4.8], target: [0.0, -0.2, 0.0], solar: 0.75, pump: 0.88, bp: 0.88, focus: null },
  'ecosystem-net':        { cam: [7.8, 5.8, 10.2], target: [0.0, 0.0, 0.0], solar: 0.7, pump: 0.8, bp: 0.35, focus: null },
  'crop-science':         { cam: [4.2, 2.8, 3.8], target: [2.8, 0.2, -1.38], solar: 0.55, pump: 0.65, bp: 0.12, focus: 'N3' },
  'fairness-demo':        { cam: [3.0, 5.4, 7.8], target: [0.5, 0.0, 0.0], solar: 0.5, pump: 0.6, bp: 0.22, focus: null },
  'how-it-works':         { cam: [7.2, 6.0, 9.8], target: [0.0, 0.0, 0.0], solar: 0.72, pump: 0.7, bp: 0.14, focus: null },
  'auth-card':            { cam: [9.0, 6.8, 11.8], target: [0.0, 0.1, 0.0], solar: 0.35, pump: 0.3, bp: 0.08, focus: null }
};

function lerp(a, b, t) { return a + (b - a) * t; }
function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

(function initPersistentFarmWorld() {
  const host = document.getElementById('ff-persistent-world');
  const canvas = document.getElementById('ff-persistent-canvas');
  const heroSection = document.getElementById('main-landing-content');
  const heroFrame = document.querySelector('.ff-farma-frame');
  const wjSection = document.getElementById('farm-world-journey');
  const wjStage = document.getElementById('ff-wj-stage');
  if (!host || !canvas || !heroFrame || !wjSection || !wjStage) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesktopPin = () => window.innerWidth >= 1024 && !prefersReduced;

  // Journey HUD DOM refs
  const elTag = document.getElementById('ff-wj-tag');
  const elTitle = document.getElementById('ff-wj-title');
  const elBody = document.getElementById('ff-wj-body');
  const elMetricL = document.getElementById('ff-wj-metric-l');
  const elMetricV = document.getElementById('ff-wj-metric-v');
  const elProg = document.getElementById('ff-wj-prog-fill');
  const elPct = document.getElementById('ff-wj-pct');
  const elPin = document.getElementById('ff-wj-pin');
  const stepBtns = Array.from(wjSection.querySelectorAll('.ff-wj-dot[data-wj-step]'));

  let activeIdx = -1;
  let targetProgress = 0;
  let smoothProgress = 0;
  let stInstance = null;
  let contextLost = false;
  let webglAvailable = false;

  function getSimSummary() {
    const s = window.__ffSimState;
    if (!s || !s.plots) return { openCount: 5, n3Open: true, n3Moist: 58, closedNames: ['S2 Pearl'] };
    const entries = Object.entries(s.plots);
    const openCount = entries.filter(([, p]) => p.open).length;
    const closedNames = entries.filter(([, p]) => !p.open).map(([id, p]) => `${id} ${p.crop.split(' ')[0]}`);
    const n3 = s.plots.N3 || { open: true, moisture: 58 };
    return { openCount, n3Open: !!n3.open, n3Moist: n3.moisture, closedNames };
  }

  function refreshLiveLabels() {
    const sim = getSimSummary();
    if (elPin) {
      elPin.innerHTML = sim.n3Open
        ? `<strong>N3 &middot; Maize</strong> &nbsp;Tail-End &middot; OPEN &middot; ${sim.n3Moist}%`
        : `<strong style="color:#f4a4a4">N3 &middot; Maize</strong> &nbsp;Tail-End &middot; CLOSED &middot; ${sim.n3Moist}%`;
      elPin.style.borderColor = sim.n3Open ? '#ffe17d' : '#f29494';
    }
    if (activeIdx === 3 && elMetricV) {
      elMetricV.textContent = `${sim.openCount} / 6 OPEN`;
      if (elBody) {
        const closedNote = sim.closedNames.length
          ? `Currently shut: ${sim.closedNames.join(', ')}.`
          : 'All six simulated lateral valves are flowing.';
        elBody.textContent = `Glowing pulses trace the pressurized 100mm PVC canal straight to active branches. ${closedNote}`;
      }
    } else if (activeIdx === 4 && elMetricV) {
      elMetricV.textContent = `${sim.n3Open ? 'OPEN' : 'CLOSED'} · ${sim.n3Moist}%`;
    }
  }

  function applyHudStage(idx, p) {
    if (elProg) elProg.style.width = `${(clamp(p, 0, 1) * 100).toFixed(1)}%`;
    if (elPct) elPct.textContent = `${Math.round(clamp(p, 0, 1) * 100)}%`;
    if (idx === activeIdx) return;
    activeIdx = idx;
    const s = STAGES[idx];
    if (elTag) elTag.textContent = s.tag;
    if (elTitle) elTitle.textContent = s.title;
    if (elBody) elBody.textContent = s.body;
    if (elMetricL) elMetricL.textContent = s.metricL;
    if (elMetricV) elMetricV.textContent = s.metricV;
    refreshLiveLabels();
    stepBtns.forEach((btn, i) => {
      btn.classList.toggle('active', i === idx);
      btn.classList.toggle('done', i < idx);
      btn.setAttribute('aria-pressed', String(i === idx));
    });
    window.dispatchEvent(new CustomEvent('ff:wj-stage', { detail: { idx, total: STAGES.length } }));
  }

  function closestStageIdx(p) {
    let best = 0; let bestD = Infinity;
    STAGES.forEach((s, i) => {
      const d = Math.abs(s.p - p);
      if (d < bestD) { bestD = d; best = i; }
    });
    return best;
  }

  window.jumpWorldStage = function (idx) {
    const i = clamp(Number(idx) || 0, 0, STAGES.length - 1);
    const s = STAGES[i];
    if (typeof window.playSoftTap === 'function') window.playSoftTap(480 + i * 32);
    if (stInstance && isDesktopPin()) {
      const scrollPos = stInstance.start + (stInstance.end - stInstance.start) * s.p;
      if (window.__ffLenis) window.__ffLenis.scrollTo(scrollPos, { duration: 0.9 });
      else window.scrollTo({ top: scrollPos, behavior: 'smooth' });
    } else {
      targetProgress = s.p;
      applyHudStage(i, s.p);
    }
  };

  function activateFallback() {
    host.classList.add('is-fallback');
    heroFrame.classList.add('webgl-fallback');
    wjStage.classList.add('wj-fallback');
    host.dataset.webglMode = 'fallback';
  }

  applyHudStage(0, 0);

  if (prefersReduced) { activateFallback(); return; }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas, alpha: true, antialias: window.innerWidth >= 768, powerPreference: 'high-performance'
    });
  } catch { activateFallback(); return; }

  webglAvailable = true;
  host.dataset.webglMode = 'single-persistent';

  const getDpr = () => Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2);
  renderer.setPixelRatio(getDpr());
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const fog = new THREE.FogExp2(0x0b170d, 0.0);
  scene.fog = fog;

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  scene.add(new THREE.HemisphereLight(0xf3f9df, 0x162d14, 1.18));
  const sun = new THREE.DirectionalLight(0xfff1c9, 1.62);
  sun.position.set(8, 13, 7);
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0x69e2d8, 0.72);
  rim.position.set(-7, 5, -5);
  scene.add(rim);

  const world = buildFarmWorld(THREE, { simplified: window.innerWidth < 768, translucentBase: false });
  scene.add(world.root);

  if (window.__ffSimState?.plots) {
    const initialStates = {};
    Object.entries(window.__ffSimState.plots).forEach(([id, p]) => { initialStates[id] = p.open; });
    world.setValveStates(initialStates);
  }
  window.addEventListener('ff:valve-change', ev => {
    const detail = ev.detail || {};
    if (detail.states) world.setValveStates(detail.states);
    refreshLiveLabels();
  });

  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); contextLost = true; activateFallback(); });
  canvas.addEventListener('webglcontextrestored', () => {
    contextLost = false;
    host.classList.remove('is-fallback');
    heroFrame.classList.remove('webgl-fallback');
    wjStage.classList.remove('wj-fallback');
    host.dataset.webglMode = 'single-persistent';
  });

  const camCurve = new THREE.CatmullRomCurve3(STAGES.map(s => new THREE.Vector3(...s.cam)), false, 'catmullrom', 0.45);
  const tgtCurve = new THREE.CatmullRomCurve3(STAGES.map(s => new THREE.Vector3(...s.target)), false, 'catmullrom', 0.45);

  const resize = () => {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(getDpr());
    renderer.setSize(w, h, false);
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('orientationchange', resize, { passive: true });

  const setupScrollPin = () => {
    if (stInstance) { stInstance.kill(); stInstance = null; }
    if (!isDesktopPin() || !window.ScrollTrigger) {
      wjSection.classList.add('wj-mobile-mode');
      return;
    }
    wjSection.classList.remove('wj-mobile-mode');
    stInstance = window.ScrollTrigger.create({
      trigger: wjStage,
      start: 'top top',
      end: () => '+=' + Math.round(window.innerHeight * 3.55),
      pin: true,
      scrub: 0.45,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: self => { targetProgress = self.progress; }
    });
  };
  setupScrollPin();

  let resizeTimer = 0;
  window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(setupScrollPin, 200); });

  let ptrX = 0; let ptrY = 0;
  const onPointer = e => {
    ptrX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 1.05;
    ptrY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 0.48;
  };
  window.addEventListener('pointermove', onPointer, { passive: true });

  const tmpCam = new THREE.Vector3();
  const tmpTgt = new THREE.Vector3();
  const tmpAmbCam = new THREE.Vector3();
  const tmpAmbTgt = new THREE.Vector3();
  const curLook = new THREE.Vector3(0, 0, 0);
  const tmpPinWorld = new THREE.Vector3(2.86, 0.72, -1.38);
  const tmpProj = new THREE.Vector3();
  const colWarmFog = new THREE.Color(0x0b170d);
  const colMapFog = new THREE.Color(0x0a1c20);
  const colBg = new THREE.Color(0x0b170d);
  let curBp = 0;

  function sampleStageScalar(p, key) {
    let prev = STAGES[0]; let next = STAGES[STAGES.length - 1];
    for (let i = 0; i < STAGES.length - 1; i++) {
      if (p >= STAGES[i].p && p <= STAGES[i + 1].p) { prev = STAGES[i]; next = STAGES[i + 1]; break; }
    }
    const span = Math.max(0.0001, next.p - prev.p);
    return lerp(prev[key], next[key], clamp((p - prev.p) / span, 0, 1));
  }

  function intersectArea(rect, vw, vh) {
    const x1 = Math.max(0, rect.left); const y1 = Math.max(0, rect.top);
    const x2 = Math.min(vw, rect.right); const y2 = Math.min(vh, rect.bottom);
    return (x2 <= x1 || y2 <= y1) ? 0 : (x2 - x1) * (y2 - y1);
  }

  function getHeroPose(w) {
    if (w < 640) return { scale: 0.48, px: 0.25, py: 0.30, pz: -0.4, cx: 6.4, cy: 6.4, cz: 11.8, tx: 0.0, ty: 0.1, tz: 0.0, rot: -0.22 };
    if (w < 1024) return { scale: 0.54, px: 0.92, py: 0.44, pz: -0.35, cx: 6.5, cy: 6.1, cz: 10.8, tx: 0.18, ty: 0.16, tz: 0.0, rot: -0.22 };
    return { scale: 0.58, px: -0.35, py: 1.04, pz: -0.52, cx: 6.8, cy: 5.9, cz: 10.4, tx: -0.22, ty: 0.32, tz: -0.15, rot: -0.22 };
  }

  let rafId = 0;
  const startTime = performance.now();
  let last = startTime;
  let lastMode = 'none';

  const animate = now => {
    rafId = requestAnimationFrame(animate);
    if (!webglAvailable || contextLost || !document.getElementById('login-page')?.classList.contains('active')) {
      if (host.style.visibility !== 'hidden') host.style.visibility = 'hidden';
      last = now;
      return;
    }

    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const elapsed = (now - startTime) / 1000;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const hr = heroFrame.getBoundingClientRect();
    const wr = wjStage.getBoundingClientRect();
    const hArea = intersectArea(hr, vw, vh);
    const wArea = intersectArea(wr, vw, vh);

    // Continuous single shot ONLY from Hero straight through the pinned walkthrough;
    // completely hide & suspend GPU rendering once past #farm-world-journey!
    let mode;
    if (hArea > 0 && hArea >= wArea) mode = 'hero';
    else if (wArea > 0) mode = 'journey';
    else {
      if (host.style.visibility !== 'hidden') host.style.visibility = 'hidden';
      if (elPin) elPin.classList.remove('visible');
      return;
    }

    if (host.style.visibility !== 'visible') host.style.visibility = 'visible';
    if (mode !== lastMode) { lastMode = mode; host.dataset.owner = mode; }

    if (mode === 'hero') {
      const t = Math.max(0, hr.top); const r = Math.max(0, vw - hr.right);
      const b = Math.max(0, vh - hr.bottom); const l = Math.max(0, hr.left);
      host.style.clipPath = `inset(${t.toFixed(1)}px ${r.toFixed(1)}px ${b.toFixed(1)}px ${l.toFixed(1)}px round 22px)`;
      host.style.opacity = vw < 640 ? '0.36' : (vw < 1024 ? '0.58' : '0.96');

      const heroExit = clamp(-heroSection.getBoundingClientRect().top / Math.max(1, heroSection.offsetHeight), 0, 1);
      const hp = getHeroPose(vw);

      world.root.scale.setScalar(hp.scale);
      world.root.position.set(hp.px, hp.py, hp.pz);
      world.root.rotation.y = hp.rot + Math.sin(elapsed * 0.35) * 0.028 + ptrX * 0.1 + heroExit * 0.18;

      tmpCam.set(hp.cx * (1 - heroExit * 0.22) + ptrX * 0.58, hp.cy * (1 - heroExit * 0.2) - ptrY * 0.34, hp.cz * (1 - heroExit * 0.25));
      tmpTgt.set(hp.tx, hp.ty, hp.tz);
      camera.fov = 32; camera.updateProjectionMatrix();
      camera.position.lerp(tmpCam, Math.min(1, dt * 8));
      curLook.lerp(tmpTgt, Math.min(1, dt * 8));
      camera.lookAt(curLook);

      curBp = lerp(curBp, 0, Math.min(1, dt * 6));
      world.setMainlineProgress(1);
      world.setBlueprintMix(curBp);
      world.setFocusPlot(null);
      fog.density = 0;
      renderer.setClearColor(0x000000, 0);

      world.updateVisuals(elapsed, dt, { solarBoost: 0.45 + heroExit * 0.5, pumpBoost: 0.48 + heroExit * 0.45, riseProgress: Math.min(1.4, elapsed / 0.85) });
      if (elPin) elPin.classList.remove('visible');
    } else if (mode === 'journey') {
      const t = Math.max(0, wr.top); const b = Math.max(0, vh - wr.bottom);
      host.style.clipPath = `inset(${t.toFixed(1)}px 0px ${b.toFixed(1)}px 0px round 0px)`;
      host.style.opacity = '1';

      smoothProgress += (targetProgress - smoothProgress) * Math.min(1, dt * 8.5);
      const p = clamp(smoothProgress, 0, 1);

      world.root.scale.setScalar(1.0);
      world.root.position.set(0, 0, 0);
      world.root.rotation.y = 0;

      camCurve.getPoint(p, tmpCam);
      tgtCurve.getPoint(p, tmpTgt);
      camera.fov = 36; camera.updateProjectionMatrix();
      camera.position.copy(tmpCam);
      curLook.copy(tmpTgt);
      camera.lookAt(curLook);

      const solar = sampleStageScalar(p, 'solar');
      const pump = sampleStageScalar(p, 'pump');
      const mainline = sampleStageScalar(p, 'mainline');
      curBp = sampleStageScalar(p, 'bp');
      const sIdx = closestStageIdx(p);

      world.setMainlineProgress(mainline);
      world.setBlueprintMix(curBp);
      world.setFocusPlot(STAGES[sIdx].focus);

      colBg.lerpColors(colWarmFog, colMapFog, curBp * 0.85);
      fog.color.copy(colBg);
      fog.density = 0.032;
      renderer.setClearColor(colBg, 1.0);

      world.updateVisuals(elapsed, dt, { solarBoost: solar, pumpBoost: pump, riseProgress: 1 });
      applyHudStage(sIdx, p);

      if (elPin) {
        const showPin = p >= 0.59 && p <= 0.77;
        if (showPin) {
          tmpProj.copy(tmpPinWorld).project(camera);
          const px = (tmpProj.x * 0.5 + 0.5) * vw;
          const py = (-tmpProj.y * 0.5 + 0.5) * vh - wr.top;
          elPin.style.transform = `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px) translate(-50%, -115%)`;
          elPin.classList.add('visible');
        } else {
          elPin.classList.remove('visible');
        }
      }
    } else {
      // Continuous Ambient World drifting behind translucent dark Cypress bands (Ch 02–11)!
      host.style.clipPath = 'inset(0px 0px 0px 0px round 0px)';
      host.style.opacity = '1';

      const activeId = window.__ffActiveChapter || 'auth-card';
      const pose = AMBIENT_CHAPTER_POSES[activeId] || AMBIENT_CHAPTER_POSES['main-landing-content'];
      const drift = Math.sin(elapsed * 0.25) * 0.35;

      world.root.scale.setScalar(1.0);
      world.root.position.set(0, 0, 0);
      world.root.rotation.y = lerp(world.root.rotation.y, Math.sin(elapsed * 0.16) * 0.04, Math.min(1, dt * 3));

      tmpAmbCam.set(pose.cam[0] + drift, pose.cam[1], pose.cam[2]);
      tmpAmbTgt.set(pose.target[0], pose.target[1], pose.target[2]);
      camera.fov = 36; camera.updateProjectionMatrix();
      camera.position.lerp(tmpAmbCam, Math.min(1, dt * 2.2));
      curLook.lerp(tmpAmbTgt, Math.min(1, dt * 2.4));
      camera.lookAt(curLook);

      curBp = lerp(curBp, pose.bp, Math.min(1, dt * 2.4));
      world.setMainlineProgress(1);
      world.setBlueprintMix(curBp);
      world.setFocusPlot(pose.focus);

      colBg.lerpColors(colWarmFog, colMapFog, curBp * 0.72);
      fog.color.copy(colBg);
      fog.density = 0.028;
      renderer.setClearColor(colBg, 1.0);

      world.updateVisuals(elapsed, dt, { solarBoost: pose.solar, pumpBoost: pose.pump, riseProgress: 1 });
      if (elPin) elPin.classList.remove('visible');
    }

    renderer.render(scene, camera);
  };
  rafId = requestAnimationFrame(animate);

  heroFrame.classList.add('webgl-ready');
  wjStage.classList.add('wj-ready');
  host.classList.add('webgl-ready');

  window.addEventListener('beforeunload', () => {
    cancelAnimationFrame(rafId);
    if (stInstance) stInstance.kill();
    window.removeEventListener('resize', resize);
    window.removeEventListener('orientationchange', resize);
    window.removeEventListener('pointermove', onPointer);
    world.dispose();
    renderer.dispose();
  });
})();
