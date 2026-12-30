/* ==========================================================================
   FARMFLOW — SCISSOR-POOLED MULTI-SCENE 3D MANAGER (v50)
   ONE shared WebGLRenderer (prevents Chrome 8–16 WebGL context limit crashes!)
   rendering 8 completely INDEPENDENT Three.js scenes, each with its own:
   - THREE.Scene, THREE.PerspectiveCamera, lighting, objects & animation loop
   - init() / resize(w,h) / update(progress,time,dt) / activate() / deactivate() / dispose()
   Only scenes intersecting the viewport are rendered each frame!
   ========================================================================== */

import * as THREE from '/vendor/three/three.module.js';
import { createHeroFarmScene, createWaterAllocationScene, createSolarInfraScene } from '/scenes/core-scenes.js?v=50';
import {
  createIrrigationNetworkScene,
  createEcosystemScene,
  createCropCutawayScene,
  createFairnessScene,
  createProcessChainScene
} from '/scenes/data-scenes.js?v=52';

(function bootFarmSceneManager() {
  const canvas = document.getElementById('ff-scene-pool-canvas');
  if (!canvas) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const slots = Array.from(document.querySelectorAll('.ff-scene-slot[data-ff-scene]'));
  if (!slots.length) return;

  function markAllFallback() {
    canvas.style.display = 'none';
    slots.forEach(s => s.classList.add('ms-fallback'));
    window.__ffSceneManager = { mode: 'fallback', sceneCount: 0, activeCount: 0 };
  }

  if (prefersReduced) { markAllFallback(); return; }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: window.innerWidth >= 768,
      powerPreference: 'high-performance'
    });
  } catch {
    markAllFallback();
    return;
  }

  const getDpr = () => Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2);
  renderer.setPixelRatio(getDpr());
  renderer.setScissorTest(true);
  renderer.autoClear = false;

  const FACTORY_MAP = {
    hero: createHeroFarmScene,
    allocation: createWaterAllocationScene,
    solar: createSolarInfraScene,
    network: createIrrigationNetworkScene,
    ecosystem: createEcosystemScene,
    crop: createCropCutawayScene,
    fairness: createFairnessScene,
    process: createProcessChainScene
  };

  const instances = [];
  const bgColor = new THREE.Color();

  slots.forEach(slotEl => {
    const key = slotEl.dataset.ffScene;
    const factory = FACTORY_MAP[key];
    if (!factory) return;
    const sectionEl = slotEl.closest('section') || slotEl;
    const inst = factory(THREE, { slotEl, sectionEl });
    inst.key = key;
    inst.slotEl = slotEl;
    inst.sectionEl = sectionEl;
    inst.active = false;
    inst.lastW = 0;
    inst.lastH = 0;
    if (typeof inst.init === 'function') inst.init();
    slotEl.classList.add('ms-webgl-active');
    instances.push(inst);
  });

  let contextLost = false;
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); contextLost = true; markAllFallback(); });
  canvas.addEventListener('webglcontextrestored', () => {
    contextLost = false;
    canvas.style.display = 'block';
    slots.forEach(s => s.classList.remove('ms-fallback'));
  });

  const resizeCanvas = () => {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    renderer.setPixelRatio(getDpr());
    renderer.setSize(w, h, false);
  };
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });
  window.addEventListener('orientationchange', resizeCanvas, { passive: true });

  // Pointer normalized helper shared gently across scenes
  let ptrX = 0; let ptrY = 0;
  const onPointer = e => {
    ptrX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
    ptrY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
  };
  window.addEventListener('pointermove', onPointer, { passive: true });

  let rafId = 0;
  const startTime = performance.now();
  let last = startTime;
  const activeKeys = [];

  window.__ffSceneManager = {
    mode: 'scissor-pooled',
    get sceneCount() { return instances.length; },
    get scenes() { return instances.map(i => i.key); },
    get activeScenes() { return activeKeys.slice(); },
    get contextCount() { return 1; }
  };

  const animate = now => {
    rafId = requestAnimationFrame(animate);
    if (contextLost || !document.getElementById('login-page')?.classList.contains('active')) {
      canvas.style.visibility = 'hidden';
      last = now;
      return;
    }

    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const elapsed = (now - startTime) / 1000;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    canvas.style.visibility = 'visible';

    // Clear whole transparent overlay once outside scissor
    renderer.setScissorTest(false);
    renderer.setClearColor(0x000000, 0);
    renderer.clear(true, true, false);
    renderer.setScissorTest(true);

    activeKeys.length = 0;

    for (const inst of instances) {
      const r = inst.slotEl.getBoundingClientRect();
      const inView = r.bottom > -20 && r.top < vh + 20 && r.right > 0 && r.left < vw && r.width > 8 && r.height > 8;
      if (!inView) {
        if (inst.active) {
          inst.active = false;
          if (typeof inst.deactivate === 'function') inst.deactivate();
        }
        continue;
      }

      if (!inst.active) {
        inst.active = true;
        if (typeof inst.activate === 'function') inst.activate();
      }
      activeKeys.push(inst.key);

      // Resize scene camera only when slot dimensions change
      const rw = Math.max(1, Math.round(r.width));
      const rh = Math.max(1, Math.round(r.height));
      if (rw !== inst.lastW || rh !== inst.lastH) {
        inst.lastW = rw;
        inst.lastH = rh;
        if (typeof inst.resize === 'function') inst.resize(rw, rh);
      }

      // Compute normalized scroll progress across the host section [0..1]
      const sr = inst.sectionEl.getBoundingClientRect();
      const total = Math.max(1, sr.height + vh);
      const progress = Math.max(0, Math.min(1, (vh - sr.top) / total));

      // Compute scissor rectangle clipped strictly to viewport
      const left = Math.max(0, Math.floor(r.left));
      const right = Math.min(vw, Math.ceil(r.right));
      const top = Math.max(0, Math.floor(r.top));
      const bottom = Math.min(vh, Math.ceil(r.bottom));
      if (right <= left || bottom <= top) continue;

      const glBottom = vh - bottom;
      const glW = right - left;
      const glH = bottom - top;

      // Full slot viewport preserves exact perspective framing even when partially scrolled!
      const fullGlBottom = vh - Math.round(r.bottom);
      renderer.setViewport(Math.round(r.left), fullGlBottom, Math.round(r.width), Math.round(r.height));
      renderer.setScissor(left, glBottom, glW, glH);

      bgColor.setHex(inst.clearHex ?? 0x0b170d);
      renderer.setClearColor(bgColor, inst.clearAlpha ?? 1.0);
      renderer.clear(true, true, false);

      inst.update(progress, elapsed, dt, { ptrX, ptrY, vw, vh });
      renderer.render(inst.scene, inst.camera);
    }
  };
  rafId = requestAnimationFrame(animate);

  window.addEventListener('beforeunload', () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resizeCanvas);
    window.removeEventListener('orientationchange', resizeCanvas);
    window.removeEventListener('pointermove', onPointer);
    instances.forEach(i => { if (typeof i.dispose === 'function') i.dispose(); });
    renderer.dispose();
  });
})();
