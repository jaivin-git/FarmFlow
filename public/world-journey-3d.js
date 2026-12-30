/* ==========================================================================
   FARMFLOW — SCROLL-CONTROLLED 7-STAGE 3D CAMERA JOURNEY (v42)
   Reuses buildFarmWorld() inside a pinned ScrollTrigger stage (desktop >=1024)
   and a sleek tap-through 3D camera storyboard on tablet/mobile.
   Reverse scrolling smoothly scrubs every camera waypoint, energy pulse,
   mainline build-in, crop highlight & hybrid blueprint morph!
   ========================================================================== */

import * as THREE from '/vendor/three/three.module.js';
import { buildFarmWorld } from '/farm-world-builder.js?v=43';

const STAGES = [
  {
    idx: 0, p: 0.00,
    tag: '01 · Wide Aerial World',
    title: 'One sunlit farm, six shared plots.',
    body: 'Every acre starts beneath the same morning sky. Boundaries glow across the canal grid before the first valve opens.',
    metricL: 'Camera Alt', metricV: '28 m',
    cam: [9.4, 7.2, 11.8], target: [0.0, 0.1, 0.0],
    solar: 0.35, pump: 0.25, mainline: 0.35, bp: 0.0, focus: null
  },
  {
    idx: 1, p: 0.17,
    tag: '02 · Sunlight to Solar Array',
    title: 'Daylight sweeps the panels into DC power.',
    body: 'A 4.0 kW tilted PV array charges the 48V LiFePO4 battery cabinet directly — zero diesel trips on clear mornings.',
    metricL: 'DC Feed', metricV: '48 V / 4 kW',
    cam: [-0.95, 3.15, 5.15], target: [-3.22, 0.38, 1.38],
    solar: 1.0, pump: 0.35, mainline: 0.4, bp: 0.0, focus: null
  },
  {
    idx: 2, p: 0.34,
    tag: '03 · Pump & Reservoir Ignition',
    title: 'Energy becomes calm, steady pressure.',
    body: 'Inside the pump shed, the 5HP DC impeller spins up and fills the shared reservoir so passing clouds never break flow.',
    metricL: 'Head Pressure', metricV: '1.85 bar',
    cam: [-1.1, 2.55, 3.9], target: [-3.35, 0.45, -0.35],
    solar: 0.85, pump: 1.0, mainline: 0.65, bp: 0.0, focus: null
  },
  {
    idx: 3, p: 0.52,
    tag: '04 · Along the 100mm Mainline',
    title: 'Water travels past every solenoid gate.',
    body: 'Glowing pulses trace the pressurized canal mainline straight to active lateral branches — while resting S2 Millet stays safely shut.',
    metricL: 'Active Valves', metricV: '5 / 6 OPEN',
    cam: [1.6, 2.15, 4.3], target: [0.55, 0.12, 0.0],
    solar: 0.72, pump: 0.96, mainline: 1.0, bp: 0.06, focus: null
  },
  {
    idx: 4, p: 0.69,
    tag: '05 · Into the Tail-End Field',
    title: 'The farthest plot drinks on time.',
    body: 'Descending onto Maize Plot N3 at the far end of the canal — raised boundary highlighting marks its protected fair-share turn.',
    metricL: 'Plot N3 Moisture', metricV: '58% · Safe',
    cam: [4.65, 2.35, 2.85], target: [2.86, 0.25, -1.38],
    solar: 0.65, pump: 0.85, mainline: 1.0, bp: 0.08, focus: 'N3'
  },
  {
    idx: 5, p: 0.84,
    tag: '06 · Hybrid Technical Map',
    title: 'Real farmland transforms into live telemetry.',
    body: 'Pulling overhead, plot heights morph to illustrate relative crop water demand while glowing cyan vectors reveal the full distribution map.',
    metricL: 'View Mode', metricV: 'Blueprint',
    cam: [0.6, 10.2, 3.6], target: [0.0, 0.0, 0.0],
    solar: 0.6, pump: 0.75, mainline: 1.0, bp: 1.0, focus: null
  },
  {
    idx: 6, p: 1.00,
    tag: '07 · Complete Ecosystem',
    title: 'Sun, water, soil, and proof — connected.',
    body: 'Zooming back out across all six plots, energy, hydraulics, and fair scheduling work together as one village system.',
    metricL: 'Diesel Spec', metricV: '0 L / cycle',
    cam: [8.4, 6.4, 10.8], target: [0.0, 0.12, 0.0],
    solar: 0.8, pump: 0.85, mainline: 1.0, bp: 0.18, focus: null
  }
];

function lerp(a, b, t) {
  return a + (b - a) * t;
}

(function initWorldJourney() {
  const section = document.getElementById('farm-world-journey');
  const stageEl = document.getElementById('ff-wj-stage');
  const canvas = document.getElementById('ff-wj-canvas');
  if (!section || !stageEl || !canvas) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesktopPin = () => window.innerWidth >= 1024 && !prefersReduced;

  // DOM HUD refs
  const elTag = document.getElementById('ff-wj-tag');
  const elTitle = document.getElementById('ff-wj-title');
  const elBody = document.getElementById('ff-wj-body');
  const elMetricL = document.getElementById('ff-wj-metric-l');
  const elMetricV = document.getElementById('ff-wj-metric-v');
  const elProg = document.getElementById('ff-wj-prog-fill');
  const elPct = document.getElementById('ff-wj-pct');
  const elPin = document.getElementById('ff-wj-pin');
  const stepBtns = Array.from(section.querySelectorAll('.ff-wj-dot[data-wj-step]'));

  let activeIdx = -1;
  let targetProgress = 0;
  let smoothProgress = 0;
  let stInstance = null;

  function applyHudStage(idx, p) {
    if (elProg) elProg.style.width = `${(Math.max(0, Math.min(1, p)) * 100).toFixed(1)}%`;
    if (elPct) elPct.textContent = `${Math.round(Math.max(0, Math.min(1, p)) * 100)}%`;
    if (idx === activeIdx) return;
    activeIdx = idx;
    const s = STAGES[idx];
    if (elTag) elTag.textContent = s.tag;
    if (elTitle) elTitle.textContent = s.title;
    if (elBody) elBody.textContent = s.body;
    if (elMetricL) elMetricL.textContent = s.metricL;
    if (elMetricV) elMetricV.textContent = s.metricV;
    stepBtns.forEach((btn, i) => {
      btn.classList.toggle('active', i === idx);
      btn.classList.toggle('done', i < idx);
      btn.setAttribute('aria-pressed', String(i === idx));
    });
  }

  function closestStageIdx(p) {
    let best = 0;
    let bestD = Infinity;
    STAGES.forEach((s, i) => {
      const d = Math.abs(s.p - p);
      if (d < bestD) { bestD = d; best = i; }
    });
    return best;
  }

  // Click any stage dot -> smooth scroll (desktop) or snap waypoint (mobile)
  window.jumpWorldStage = function (idx) {
    const i = Math.max(0, Math.min(STAGES.length - 1, Number(idx) || 0));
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

  applyHudStage(0, 0);

  if (prefersReduced) {
    stageEl.classList.add('wj-fallback');
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
  } catch {
    stageEl.classList.add('wj-fallback');
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x0b170d, 1);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0d1c10, 0.032);

  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);

  // Rich dawn/noon/blueprint lights
  const hemi = new THREE.HemisphereLight(0xf3f9df, 0x162d14, 1.15);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff1c9, 1.65);
  sun.position.set(8, 14, 7);
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0x69e2d8, 0.72);
  rim.position.set(-8, 6, -6);
  scene.add(rim);

  const world = buildFarmWorld(THREE, { simplified: window.innerWidth < 768 });
  scene.add(world.root);

  window.addEventListener('ff:valve-change', ev => {
    const detail = ev.detail || {};
    if (detail.states) world.setValveStates(detail.states);
  });

  // Build smooth Catmull-Rom splines across all 7 camera waypoints
  const camCurve = new THREE.CatmullRomCurve3(STAGES.map(s => new THREE.Vector3(...s.cam)), false, 'catmullrom', 0.45);
  const tgtCurve = new THREE.CatmullRomCurve3(STAGES.map(s => new THREE.Vector3(...s.target)), false, 'catmullrom', 0.45);

  const resize = () => {
    const rect = canvas.parentElement.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  // ScrollTrigger pin on desktop (>=1024px)
  const setupScrollPin = () => {
    if (stInstance) { stInstance.kill(); stInstance = null; }
    if (!isDesktopPin() || !window.ScrollTrigger) {
      section.classList.add('wj-mobile-mode');
      return;
    }
    section.classList.remove('wj-mobile-mode');
    stInstance = window.ScrollTrigger.create({
      trigger: stageEl,
      start: 'top top',
      end: '+=240%',
      pin: true,
      scrub: 0.45,
      anticipatePin: 1,
      onUpdate: self => {
        targetProgress = self.progress;
      }
    });
  };
  setupScrollPin();

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(setupScrollPin, 220);
  });

  // Pause rendering when scrolled away
  let visible = false;
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => { visible = entries[0].isIntersecting; }, { rootMargin: '200px 0px' })
    : null;
  if (io) io.observe(section);
  else visible = true;

  // Reusable vectors (zero per-frame allocations!)
  const tmpCam = new THREE.Vector3();
  const tmpTgt = new THREE.Vector3();
  const tmpPinWorld = new THREE.Vector3(2.86, 0.72, -1.38); // Plot N3 top
  const tmpProj = new THREE.Vector3();
  const colWarmFog = new THREE.Color(0x0d1c10);
  const colMapFog = new THREE.Color(0x0a1c20);

  let rafId = 0;
  const startTime = performance.now();
  let last = startTime;

  function sampleStageScalar(p, key) {
    let prev = STAGES[0];
    let next = STAGES[STAGES.length - 1];
    for (let i = 0; i < STAGES.length - 1; i++) {
      if (p >= STAGES[i].p && p <= STAGES[i + 1].p) {
        prev = STAGES[i];
        next = STAGES[i + 1];
        break;
      }
    }
    const span = Math.max(0.0001, next.p - prev.p);
    const localT = Math.max(0, Math.min(1, (p - prev.p) / span));
    return lerp(prev[key], next[key], localT);
  }

  const animate = now => {
    rafId = requestAnimationFrame(animate);
    if (!visible || !document.getElementById('login-page')?.classList.contains('active')) {
      last = now;
      return;
    }
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const elapsed = (now - startTime) / 1000;

    // Smoothly damp toward exact scroll progress (symmetric forward & reverse!)
    smoothProgress += (targetProgress - smoothProgress) * Math.min(1, dt * 8.5);
    const p = Math.max(0, Math.min(1, smoothProgress));

    camCurve.getPoint(p, tmpCam);
    tgtCurve.getPoint(p, tmpTgt);
    camera.position.copy(tmpCam);
    camera.lookAt(tmpTgt);

    // Sample synced world effects
    const solar = sampleStageScalar(p, 'solar');
    const pump = sampleStageScalar(p, 'pump');
    const mainline = sampleStageScalar(p, 'mainline');
    const bp = sampleStageScalar(p, 'bp');
    const sIdx = closestStageIdx(p);

    world.setMainlineProgress(mainline);
    world.setBlueprintMix(bp);
    world.setFocusPlot(STAGES[sIdx].focus);

    // Atmosphere subtly blends between dawn Cypress and cyan blueprint tone
    scene.fog.color.lerpColors(colWarmFog, colMapFog, bp * 0.85);
    renderer.setClearColor(scene.fog.color, 1);

    world.updateVisuals(elapsed, dt, { solarBoost: solar, pumpBoost: pump, riseProgress: 1 });
    applyHudStage(sIdx, p);

    // Update screen-space floating pin on Plot N3 during Stage 4
    if (elPin) {
      const showPin = p >= 0.59 && p <= 0.77;
      if (showPin) {
        tmpProj.copy(tmpPinWorld).project(camera);
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        const px = (tmpProj.x * 0.5 + 0.5) * w;
        const py = (-tmpProj.y * 0.5 + 0.5) * h;
        elPin.style.transform = `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px) translate(-50%, -115%)`;
        elPin.classList.add('visible');
      } else {
        elPin.classList.remove('visible');
      }
    }

    renderer.render(scene, camera);
  };
  rafId = requestAnimationFrame(animate);

  stageEl.classList.add('wj-ready');

  window.addEventListener('beforeunload', () => {
    cancelAnimationFrame(rafId);
    if (io) io.disconnect();
    if (stInstance) stInstance.kill();
    window.removeEventListener('resize', resize);
    world.dispose();
    renderer.dispose();
  });
})();
