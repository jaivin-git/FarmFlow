/* ==========================================================================
   FARMFLOW — HERO 3D ISOMETRIC WORLD (v42)
   Reuses buildFarmWorld() with scroll-linked gentle camera push-in on exit,
   live sync with Chapter C valves, responsive framing & WebGL fallback.
   ========================================================================== */

import * as THREE from '/vendor/three/three.module.js';
import { buildFarmWorld } from '/farm-world-builder.js?v=43';

(function initHeroField3D() {
  const host = document.getElementById('ff-hero-3d-wrap');
  const canvas = document.getElementById('ff-hero-3d-canvas');
  if (!host || !canvas) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    host.classList.add('webgl-fallback');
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
    host.classList.add('webgl-fallback');
    return;
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  const baseCamPos = new THREE.Vector3(6.8, 6.2, 10.2);
  const lookTarget = new THREE.Vector3(-0.2, 0.3, -0.15);
  camera.position.copy(baseCamPos);
  camera.lookAt(lookTarget);

  // Warm dawn agricultural lighting
  scene.add(new THREE.HemisphereLight(0xf3f9df, 0x162d14, 1.18));
  const sun = new THREE.DirectionalLight(0xfff1c9, 1.55);
  sun.position.set(8, 12, 6);
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0x69c7b6, 0.65);
  rim.position.set(-7, 5, -5);
  scene.add(rim);

  const isNarrow = window.innerWidth < 768;
  const world = buildFarmWorld(THREE, { simplified: isNarrow, translucentBase: true });
  scene.add(world.root);

  window.addEventListener('ff:valve-change', ev => {
    const detail = ev.detail || {};
    if (detail.states) world.setValveStates(detail.states);
  });

  // Responsive framing: park the diorama cleanly in the open sunlit upper-center pocket
  const applyResponsiveFraming = w => {
    if (w < 640) {
      world.root.scale.setScalar(0.50);
      world.root.position.set(0.32, 0.32, -0.4);
      baseCamPos.set(6.4, 6.4, 11.8);
      lookTarget.set(0.0, 0.1, 0.0);
    } else if (w < 1024) {
      world.root.scale.setScalar(0.55);
      world.root.position.set(1.0, 0.48, -0.35);
      baseCamPos.set(6.5, 6.1, 10.8);
      lookTarget.set(0.18, 0.16, 0.0);
    } else {
      world.root.scale.setScalar(0.58);
      world.root.position.set(-0.35, 1.08, -0.52);
      baseCamPos.set(6.8, 5.9, 10.4);
      lookTarget.set(-0.22, 0.32, -0.15);
    }
  };

  const resize = () => {
    const rect = host.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    applyResponsiveFraming(w);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  // Scroll-linked gentle push-in as visitor leaves the hero (continuous bridge into World Journey!)
  let scrollPush = 0;
  const heroEl = document.getElementById('main-landing-content');
  const onScroll = () => {
    if (!heroEl) return;
    const h = Math.max(1, heroEl.offsetHeight);
    scrollPush = Math.max(0, Math.min(1, window.scrollY / h));
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  // Pointer parallax
  let ptrX = 0; let ptrY = 0;
  const onPointer = e => {
    const r = host.getBoundingClientRect();
    ptrX = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 1.1;
    ptrY = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 0.5;
  };
  host.addEventListener('pointermove', onPointer, { passive: true });

  // Pause rendering when hero is off-screen
  let visible = true;
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => { visible = entries[0].isIntersecting; })
    : null;
  if (io) io.observe(host);

  let rafId = 0;
  const startTime = performance.now();
  let last = startTime;

  const animate = now => {
    rafId = requestAnimationFrame(animate);
    if (!visible || !document.getElementById('login-page')?.classList.contains('active')) {
      last = now;
      return;
    }
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const elapsed = (now - startTime) / 1000;

    // Gentle progressive plot rise on first second
    const riseProgress = Math.min(1.4, elapsed / 0.85);
    world.updateVisuals(elapsed, dt, {
      solarBoost: 0.45 + scrollPush * 0.55,
      pumpBoost: 0.5 + scrollPush * 0.5,
      riseProgress
    });

    // Subtle floating motion + scroll-driven camera zoom approach
    world.root.rotation.y = -0.22 + Math.sin(elapsed * 0.35) * 0.03 + ptrX * 0.1 + scrollPush * 0.18;
    const tx = baseCamPos.x * (1 - scrollPush * 0.24) + ptrX * 0.6;
    const ty = baseCamPos.y * (1 - scrollPush * 0.22) - ptrY * 0.36;
    const tz = baseCamPos.z * (1 - scrollPush * 0.28);
    camera.position.x += (tx - camera.position.x) * 0.08;
    camera.position.y += (ty - camera.position.y) * 0.08;
    camera.position.z += (tz - camera.position.z) * 0.08;
    camera.lookAt(lookTarget);

    renderer.render(scene, camera);
  };
  rafId = requestAnimationFrame(animate);

  host.classList.add('webgl-ready');

  window.addEventListener('beforeunload', () => {
    cancelAnimationFrame(rafId);
    if (io) io.disconnect();
    window.removeEventListener('resize', resize);
    window.removeEventListener('scroll', onScroll);
    host.removeEventListener('pointermove', onPointer);
    world.dispose();
    renderer.dispose();
  });
})();
