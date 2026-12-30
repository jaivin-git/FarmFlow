/* ==========================================================================
   FARMFLOW — 3D ISOMETRIC AGRICULTURAL FIELD GRID (Three.js ESM, v41)
   Real-time terraced farm plots, glowing canal network, water-pulse spheres,
   solar PV station & mouse parallax. Graceful WebGL fallback included.
   ========================================================================== */

import * as THREE from '/vendor/three/three.module.js';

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

  // Pulled-back isometric-feel camera angled cleanly over the sunlit upper-center pocket
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  const baseCamPos = new THREE.Vector3(6.8, 6.2, 9.8);
  const lookTarget = new THREE.Vector3(0.0, 0.25, 0.0);
  camera.position.copy(baseCamPos);
  camera.lookAt(lookTarget);

  // Warm dawn agricultural lighting
  const hemi = new THREE.HemisphereLight(0xf3f9df, 0x162d14, 1.15);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xfff1c9, 1.55);
  sun.position.set(8, 12, 6);
  scene.add(sun);

  const rim = new THREE.DirectionalLight(0x69c7b6, 0.65);
  rim.position.set(-7, 5, -5);
  scene.add(rim);

  const world = new THREE.Group();
  scene.add(world);

  // Translucent Cypress plinth with delicate lime architectural border
  const baseGeo = new THREE.BoxGeometry(8.2, 0.26, 5.6);
  const baseMat = new THREE.MeshStandardMaterial({
    color: 0x102612,
    roughness: 0.85,
    metalness: 0.1,
    transparent: true,
    opacity: 0.68
  });
  const baseMesh = new THREE.Mesh(baseGeo, baseMat);
  baseMesh.position.set(0, -0.15, 0);
  world.add(baseMesh);

  const baseRim = new THREE.LineSegments(
    new THREE.EdgesGeometry(baseGeo),
    new THREE.LineBasicMaterial({ color: 0x7eb87a, transparent: true, opacity: 0.34 })
  );
  baseRim.position.copy(baseMesh.position);
  world.add(baseRim);

  // Subtle topographic grid lines on base
  const grid = new THREE.GridHelper(8.2, 16, 0x3b7236, 0x224621);
  grid.position.set(0, -0.015, 0);
  if (Array.isArray(grid.material)) {
    grid.material.forEach(m => { m.transparent = true; m.opacity = 0.55; });
  } else {
    grid.material.transparent = true;
    grid.material.opacity = 0.55;
  }
  world.add(grid);

  // 6 Structured terraced crop plots (synced to Chapter C plot IDs!)
  const PLOT_DEFS = [
    { id: 'N1', x: -1.6, z: -1.35, w: 1.9, d: 1.55, h: 0.28, color: 0x4b8730, open: true },
    { id: 'N2', x: 0.65, z: -1.35, w: 1.9, d: 1.55, h: 0.24, color: 0x3f782b, open: true },
    { id: 'N3', x: 2.85, z: -1.35, w: 1.75, d: 1.55, h: 0.32, color: 0x5c9638, open: true },
    { id: 'S1', x: -1.6, z: 1.35, w: 1.9, d: 1.55, h: 0.22, color: 0x386c36, open: true },
    { id: 'S2', x: 0.65, z: 1.35, w: 1.9, d: 1.55, h: 0.20, color: 0x4d8033, open: false },
    { id: 'S3', x: 2.85, z: 1.35, w: 1.75, d: 1.55, h: 0.26, color: 0x306338, open: true }
  ];

  const plots = new Map();
  const pulses = [];

  // Shared canal mainline (x = -3.3 -> +2.9, z = 0)
  const mainCurve = new THREE.LineCurve3(
    new THREE.Vector3(-3.3, 0.08, 0),
    new THREE.Vector3(2.9, 0.08, 0)
  );
  const mainPipeMat = new THREE.MeshStandardMaterial({
    color: 0x4ea8a0,
    emissive: 0x206e68,
    emissiveIntensity: 0.85,
    roughness: 0.28,
    metalness: 0.32
  });
  const mainPipe = new THREE.Mesh(new THREE.TubeGeometry(mainCurve, 12, 0.085, 8, false), mainPipeMat);
  world.add(mainPipe);

  // Reservoir cylinder & Solar PV Station on left edge
  const resTank = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.48, 0.78, 24),
    new THREE.MeshStandardMaterial({
      color: 0x3a889e,
      emissive: 0x16495c,
      emissiveIntensity: 0.5,
      roughness: 0.24,
      metalness: 0.3
    })
  );
  resTank.position.set(-3.35, 0.39, -0.7);
  world.add(resTank);

  // Water cap ring on reservoir
  const resCap = new THREE.Mesh(
    new THREE.RingGeometry(0.32, 0.44, 24),
    new THREE.MeshBasicMaterial({ color: 0x8fe3f0, side: THREE.DoubleSide })
  );
  resCap.rotation.x = -Math.PI / 2;
  resCap.position.set(-3.35, 0.79, -0.7);
  world.add(resCap);

  // Solar PV Array tilted toward the sun
  const pvGroup = new THREE.Group();
  pvGroup.position.set(-3.25, 0.26, 0.95);
  const panelMat = new THREE.MeshStandardMaterial({
    color: 0x1a3548,
    emissive: 0xd49a45,
    emissiveIntensity: 0.2,
    roughness: 0.22,
    metalness: 0.75
  });
  const frameMat = new THREE.LineBasicMaterial({ color: 0xe5b869 });
  for (let i = 0; i < 2; i++) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.04, 0.56), panelMat);
    p.position.set(0, 0.26, i * 0.68 - 0.34);
    p.rotation.z = -0.46;
    pvGroup.add(p);
    const border = new THREE.LineSegments(new THREE.EdgesGeometry(p.geometry), frameMat);
    border.position.copy(p.position);
    border.rotation.copy(p.rotation);
    pvGroup.add(border);
  }
  world.add(pvGroup);

  // Build extruded plots + lateral water pipes + allocation-free 2-segment pulse beads
  const pulseGeo = new THREE.SphereGeometry(0.082, 12, 12);
  const MAIN_START_X = -3.3;
  const PIPE_Y = 0.1;

  PLOT_DEFS.forEach((def, idx) => {
    const geo = new THREE.BoxGeometry(def.w, def.h, def.d);
    const mat = new THREE.MeshStandardMaterial({
      color: def.color,
      emissive: def.open ? 0x2c6e3b : 0x1b1f1a,
      emissiveIntensity: def.open ? 0.3 : 0.04,
      roughness: 0.72,
      metalness: 0.05
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(def.x, 0.02 + def.h / 2, def.z);
    mesh.scale.y = 0.05;
    world.add(mesh);

    const edgeMat = new THREE.LineBasicMaterial({
      color: def.open ? 0xd7f39d : 0x61735c,
      transparent: true,
      opacity: def.open ? 0.78 : 0.28
    });
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat);
    edges.position.copy(mesh.position);
    edges.scale.y = 0.05;
    world.add(edges);

    // Lateral pipe connecting mainline (z=0) to plot
    const targetZ = def.z > 0 ? def.z - def.d / 2 : def.z + def.d / 2;
    const latCurve = new THREE.LineCurve3(
      new THREE.Vector3(def.x, 0.08, 0),
      new THREE.Vector3(def.x, 0.08, targetZ)
    );
    const latMat = new THREE.MeshStandardMaterial({
      color: def.open ? 0x69c7c0 : 0x3b4d47,
      emissive: def.open ? 0x2c8a85 : 0x000000,
      emissiveIntensity: def.open ? 0.8 : 0,
      roughness: 0.34
    });
    const latPipe = new THREE.Mesh(new THREE.TubeGeometry(latCurve, 6, 0.048, 8, false), latMat);
    world.add(latPipe);

    // Pulse sphere traveling reservoir -> mainline (seg1) -> lateral (seg2)
    const pMat = new THREE.MeshBasicMaterial({
      color: 0xaef8ef,
      transparent: true,
      opacity: def.open ? 0.96 : 0
    });
    const sphere = new THREE.Mesh(pulseGeo, pMat);
    sphere.position.set(MAIN_START_X, PIPE_Y, 0);
    world.add(sphere);

    const seg1Len = Math.max(0.01, Math.abs(def.x - MAIN_START_X));
    const seg2Len = Math.max(0.01, Math.abs(targetZ));
    const totalLen = seg1Len + seg2Len;

    pulses.push({
      id: def.id,
      sphere,
      pMat,
      branchX: def.x,
      targetZ,
      splitRatio: seg1Len / totalLen,
      t: (idx * 0.19) % 1,
      speed: 0.17 + (idx % 3) * 0.025,
      open: def.open
    });

    plots.set(def.id, { mesh, edges, mat, edgeMat, latMat, targetH: def.h, open: def.open, idx });
  });

  // Sync live with Chapter C simulator valve events!
  window.addEventListener('ff:valve-change', ev => {
    const detail = ev.detail || {};
    if (!detail.states) return;
    Object.entries(detail.states).forEach(([id, isOpen]) => {
      const p = plots.get(id);
      if (p) {
        p.open = !!isOpen;
        p.mat.emissive.setHex(p.open ? 0x2c6e3b : 0x1b1f1a);
        p.mat.emissiveIntensity = p.open ? 0.32 : 0.03;
        p.edgeMat.color.setHex(p.open ? 0xd7f39d : 0x61735c);
        p.edgeMat.opacity = p.open ? 0.8 : 0.25;
        p.latMat.color.setHex(p.open ? 0x69c7c0 : 0x3b4d47);
        p.latMat.emissive.setHex(p.open ? 0x2c8a85 : 0x000000);
        p.latMat.emissiveIntensity = p.open ? 0.8 : 0;
      }
      const bead = pulses.find(b => b.id === id);
      if (bead) {
        bead.open = !!isOpen;
        bead.pMat.opacity = bead.open ? 0.96 : 0;
      }
    });
  });

  // Responsive framing: park the diorama cleanly in the open sunlit upper-center pocket
  // so it never collides with bottom-left H1, top-right weather card, or bottom-right CTAs.
  const applyResponsiveFraming = w => {
    if (w < 640) {
      // Mobile: delicate background diorama behind scrim
      world.scale.setScalar(0.52);
      world.position.set(0.35, 0.35, -0.4);
      baseCamPos.set(6.2, 6.4, 11.4);
      lookTarget.set(0.0, 0.1, 0.0);
    } else if (w < 1024) {
      // Tablet: nestled cleanly on upper-right side of sunlit meadow
      world.scale.setScalar(0.56);
      world.position.set(1.0, 0.45, -0.35);
      baseCamPos.set(6.5, 6.2, 10.6);
      lookTarget.set(0.2, 0.15, 0.0);
    } else {
      // Desktop & Laptop: floating neatly in the open upper-center sky/field window
      world.scale.setScalar(0.60);
      world.position.set(-0.35, 1.05, -0.5);
      baseCamPos.set(6.6, 5.8, 10.2);
      lookTarget.set(-0.2, 0.32, -0.15);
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

  // Pointer parallax
  let ptrX = 0; let ptrY = 0;
  const onPointer = e => {
    const r = host.getBoundingClientRect();
    ptrX = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 1.1;
    ptrY = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 0.5;
  };
  host.addEventListener('pointermove', onPointer, { passive: true });

  // Pause when off-screen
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

    // Gentle progressive plot rise on initial load
    plots.forEach(p => {
      const delay = p.idx * 0.12;
      const prog = Math.min(1, Math.max(0.05, (elapsed - delay) / 0.85));
      const eased = 1 - Math.pow(1 - prog, 3);
      p.mesh.scale.y = eased;
      p.mesh.position.y = 0.02 + (p.targetH * eased) / 2;
      p.edges.scale.y = eased;
      p.edges.position.y = p.mesh.position.y;
    });

    // Solar panel gentle glint pulse
    panelMat.emissiveIntensity = 0.18 + 0.12 * Math.sin(elapsed * 2.1);

    // Subtle floating motion + mouse parallax
    world.rotation.y = -0.22 + Math.sin(elapsed * 0.35) * 0.032 + ptrX * 0.11;
    camera.position.x += (baseCamPos.x + ptrX * 0.65 - camera.position.x) * 0.05;
    camera.position.y += (baseCamPos.y - ptrY * 0.4 - camera.position.y) * 0.05;
    camera.position.z += (baseCamPos.z - camera.position.z) * 0.05;
    camera.lookAt(lookTarget);

    // Water pulses travel smoothly along mainline -> lateral branch (zero nulls, zero allocations)
    for (const b of pulses) {
      if (!b.open) continue;
      b.t = (b.t + dt * b.speed) % 1;
      if (b.t <= b.splitRatio) {
        const u = b.t / b.splitRatio;
        b.sphere.position.set(MAIN_START_X + (b.branchX - MAIN_START_X) * u, PIPE_Y, 0);
      } else {
        const u = (b.t - b.splitRatio) / Math.max(0.0001, 1 - b.splitRatio);
        b.sphere.position.set(b.branchX, PIPE_Y, b.targetZ * u);
      }
    }

    renderer.render(scene, camera);
  };
  rafId = requestAnimationFrame(animate);

  host.classList.add('webgl-ready');

  // Cleanup on unload
  window.addEventListener('beforeunload', () => {
    cancelAnimationFrame(rafId);
    if (io) io.disconnect();
    window.removeEventListener('resize', resize);
    host.removeEventListener('pointermove', onPointer);
    renderer.dispose();
  });
})();
