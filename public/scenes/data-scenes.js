/* ==========================================================================
   FARMFLOW — DATA & INTERACTIVE 3D SCENES (v50)
   4. IrrigationNetworkScene (#irrigation-sim) — 6 Acrylic Hydraulic Field Prisms
   5. EcosystemScene         (#ecosystem-net)  — 3D Orbital Signal Constellation
   6. CropCutawayScene       (#crop-science)   — Subsurface Soil & Root Cross-Section
   7. FairnessScene          (#fairness-demo)  — Twin 3D Water-Balance Basins
   8. ProcessChainScene      (#how-it-works)   — 4-Station Mechanical Clockwork
   ========================================================================== */

function makeTracker() {
  const list = [];
  return {
    g: x => { list.push(x); return x; },
    m: x => { list.push(x); return x; },
    dispose: () => list.forEach(i => { if (i && typeof i.dispose === 'function') i.dispose(); })
  };
}

/* ---------- SCENE 04: 3D Operational Prism Table (#irrigation-sim) ---------- */
export function createIrrigationNetworkScene(THREE) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
  const tr = makeTracker();

  scene.add(new THREE.HemisphereLight(0xeef7f4, 0x0d1f16, 1.2));
  const key = new THREE.DirectionalLight(0x8ef7ee, 1.15);
  key.position.set(5, 8, 6);
  scene.add(key);

  const root = new THREE.Group();
  scene.add(root);

  const grid = new THREE.GridHelper(8.4, 16, 0x3b8f88, 0x183830);
  grid.position.y = -0.3;
  root.add(grid);

  const IDS = ['N1', 'N2', 'N3', 'S1', 'S2', 'S3'];
  const BASE_H = { N1: 1.05, N2: 0.78, N3: 0.92, S1: 0.72, S2: 0.58, S3: 0.85 };
  const prisms = new Map();

  // Central header manifold
  const man = new THREE.Mesh(
    tr.g(new THREE.BoxGeometry(6.6, 0.12, 0.24)),
    tr.m(new THREE.MeshStandardMaterial({ color: 0x69e2d8, emissive: 0x2c8f88, emissiveIntensity: 0.7 }))
  );
  man.position.y = -0.22;
  root.add(man);

  IDS.forEach((id, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const x = (col - 1) * 2.15;
    const z = row === 0 ? -1.15 : 1.15;
    const mat = tr.m(new THREE.MeshStandardMaterial({
      color: 0x3cb3a2, emissive: 0x1f6e62, emissiveIntensity: 0.45,
      transparent: true, opacity: 0.85, roughness: 0.22, metalness: 0.2
    }));
    const mesh = new THREE.Mesh(tr.g(new THREE.BoxGeometry(1.55, 1.0, 1.25)), mat);
    mesh.position.set(x, 0, z);
    root.add(mesh);

    const rimMat = tr.m(new THREE.LineBasicMaterial({ color: 0xd7f39d }));
    const rim = new THREE.LineSegments(tr.g(new THREE.EdgesGeometry(mesh.geometry)), rimMat);
    rim.position.copy(mesh.position);
    root.add(rim);

    // Animated vertical water column bead
    const dropMat = tr.m(new THREE.MeshBasicMaterial({ color: 0xaef8ef }));
    const drop = new THREE.Mesh(tr.g(new THREE.SphereGeometry(0.08, 10, 10)), dropMat);
    drop.position.set(x, 0.3, z);
    root.add(drop);

    prisms.set(id, { mesh, rim, mat, rimMat, drop, open: id !== 'S2', selected: id === 'N1', curH: BASE_H[id], targetH: BASE_H[id], phase: idx * 0.6 });
  });

  const syncFromState = (detail) => {
    const states = detail?.states || {};
    const sel = detail?.selected || null;
    prisms.forEach((p, id) => {
      if (typeof states[id] === 'boolean') p.open = states[id];
      p.selected = sel === id;
      p.targetH = p.open ? BASE_H[id] * (p.selected ? 1.25 : 1.0) : 0.16;
      p.mat.color.setHex(p.open ? 0x3cb3a2 : 0x5c3c3c);
      p.mat.emissive.setHex(p.open ? 0x1f6e62 : 0x3a1818);
      p.rimMat.color.setHex(p.selected ? 0xffe17d : (p.open ? 0x7ef0df : 0xd47e7e));
      p.drop.visible = p.open;
    });
  };
  const onValve = ev => syncFromState(ev.detail);
  window.addEventListener('ff:valve-change', onValve);
  if (window.__ffSimState?.plots) {
    const st = {};
    Object.entries(window.__ffSimState.plots).forEach(([k, v]) => { st[k] = v.open; });
    syncFromState({ states: st, selected: window.__ffSimState.selected });
  }

  return {
    scene, camera,
    clearHex: 0x0b1912, clearAlpha: 1.0,
    resize(w, h) { camera.aspect = w / h; camera.updateProjectionMatrix(); },
    update(progress, elapsed, dt, { ptrX }) {
      const ang = Math.sin(elapsed * 0.25) * 0.12 + ptrX * 0.14;
      camera.position.set(Math.sin(ang) * 7.2, 4.1, Math.cos(ang) * 6.8);
      camera.lookAt(0, 0.15, 0);
      prisms.forEach(p => {
        p.curH += (p.targetH - p.curH) * Math.min(1, dt * 7);
        p.mesh.scale.y = p.curH;
        p.mesh.position.y = -0.28 + p.curH / 2;
        p.rim.scale.y = p.curH;
        p.rim.position.y = p.mesh.position.y;
        p.drop.position.y = -0.15 + ((elapsed * 0.8 + p.phase) % 1) * (p.curH + 0.3);
      });
    },
    dispose() { window.removeEventListener('ff:valve-change', onValve); tr.dispose(); }
  };
}

/* ---------- SCENE 07: 3D Orbital Ecosystem Constellation (#ecosystem-net) ---------- */
export function createEcosystemScene(THREE) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60);
  const tr = makeTracker();

  scene.add(new THREE.HemisphereLight(0xf3f9df, 0x0f2214, 1.15));
  const rim = new THREE.DirectionalLight(0xd7f39d, 1.4);
  rim.position.set(6, 7, 6);
  scene.add(rim);

  const root = new THREE.Group();
  scene.add(root);

  // Central Nash Fairness Core octahedron
  const coreMat = tr.m(new THREE.MeshStandardMaterial({ color: 0xd7f39d, emissive: 0x4b7832, emissiveIntensity: 0.65, metalness: 0.5, roughness: 0.25 }));
  const core = new THREE.Mesh(tr.g(new THREE.OctahedronGeometry(0.68, 0)), coreMat);
  root.add(core);
  const coreWire = new THREE.LineSegments(tr.g(new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.92, 0))), tr.m(new THREE.LineBasicMaterial({ color: 0x7ef0df, transparent: true, opacity: 0.5 })));
  root.add(coreWire);

  // 6 Faceted Satellite Nodes around harmonic orbital ring
  const COLORS = [0xd49a45, 0x69a9c7, 0x4ea885, 0x7ba13a, 0xd7f39d, 0xf0c36e];
  const nodes = [];
  const orbs = [];
  const orbMat = tr.m(new THREE.MeshBasicMaterial({ color: 0xf0c36e }));
  const orbGeo = tr.g(new THREE.SphereGeometry(0.085, 10, 10));

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const rad = 2.95;
    const nMat = tr.m(new THREE.MeshStandardMaterial({ color: COLORS[i], emissive: COLORS[i], emissiveIntensity: 0.35, roughness: 0.3, metalness: 0.4 }));
    const mesh = new THREE.Mesh(tr.g(new THREE.IcosahedronGeometry(0.32, 0)), nMat);
    mesh.position.set(Math.cos(a) * rad, Math.sin(i * 1.1) * 0.45, Math.sin(a) * rad);
    root.add(mesh);

    const lineGeo = tr.g(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), mesh.position.clone()]));
    const line = new THREE.Line(lineGeo, tr.m(new THREE.LineBasicMaterial({ color: COLORS[i], transparent: true, opacity: 0.55 })));
    root.add(line);

    const orb = new THREE.Mesh(orbGeo, orbMat);
    root.add(orb);
    nodes.push({ mesh, basePos: mesh.position.clone(), line });
    orbs.push({ mesh: orb, target: mesh.position.clone(), t: i / 6 });
  }

  let pulseSpeed = 0.45;
  const onEco = ev => {
    const map = { moisture: [0xf0c36e, 0.85], rain: [0x8fc4dd, 0.72], request: [0xd7f39d, 0.95], battery: [0xf29494, 1.35] };
    const [hex, spd] = map[ev.detail?.key] || [0xd7f39d, 0.5];
    orbMat.color.setHex(hex);
    coreMat.emissive.setHex(hex);
    pulseSpeed = spd;
  };
  window.addEventListener('ff:eco-event', onEco);

  return {
    scene, camera,
    clearHex: 0x0e1f12, clearAlpha: 1.0,
    resize(w, h) { camera.aspect = w / h; camera.updateProjectionMatrix(); },
    update(progress, elapsed, dt) {
      const assemble = Math.min(1, progress * 1.85);
      root.rotation.y = elapsed * 0.18;
      core.rotation.y -= dt * 0.85;
      core.rotation.x = Math.sin(elapsed * 0.7) * 0.25;
      coreWire.rotation.y += dt * 0.45;

      const spread = 1.65 - assemble * 0.65;
      nodes.forEach((n, i) => {
        n.mesh.position.copy(n.basePos).multiplyScalar(spread);
        n.mesh.position.y += Math.sin(elapsed * 1.2 + i) * 0.12;
        orbs[i].target.copy(n.mesh.position);
        const posArr = n.line.geometry.attributes.position;
        posArr.setXYZ(1, n.mesh.position.x, n.mesh.position.y, n.mesh.position.z);
        posArr.needsUpdate = true;
      });

      orbs.forEach(o => {
        o.t = (o.t + dt * pulseSpeed) % 1;
        o.mesh.position.lerpVectors(new THREE.Vector3(0, 0, 0), o.target, o.t);
      });

      camera.position.set(0, 2.55, 7.6);
      camera.lookAt(0, 0, 0);
    },
    dispose() { window.removeEventListener('ff:eco-event', onEco); tr.dispose(); }
  };
}

/* ---------- SCENE 08: Subsurface Soil & Root Cutaway (#crop-science) ---------- */
export function createCropCutawayScene(THREE) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
  const tr = makeTracker();

  scene.add(new THREE.HemisphereLight(0xf6f9eb, 0x261d14, 1.2));
  const sun = new THREE.DirectionalLight(0xfff0c7, 1.5);
  sun.position.set(4, 8, 6);
  scene.add(sun);

  const root = new THREE.Group();
  scene.add(root);

  // 3 Distinct Soil Strata Layers (Cutaway Cube)
  const layers = [
    { y: 0.15, h: 0.45, c: 0x3b2c1d },   // Dark organic Topsoil
    { y: -0.45, h: 0.78, c: 0x5c4328 },  // Loamy Active Root Zone
    { y: -1.18, h: 0.72, c: 0x453b31 }   // Deep Subsoil
  ];
  layers.forEach(l => {
    const blk = new THREE.Mesh(tr.g(new THREE.BoxGeometry(3.2, l.h, 2.0)), tr.m(new THREE.MeshStandardMaterial({ color: l.c, roughness: 0.94 })));
    blk.position.y = l.y;
    root.add(blk);
  });

  // Translucent water moisture aura plate sliding inside root zone
  const moistPlate = new THREE.Mesh(
    tr.g(new THREE.BoxGeometry(3.24, 0.36, 2.04)),
    tr.m(new THREE.MeshBasicMaterial({ color: 0x4ea8c7, transparent: true, opacity: 0.22 }))
  );
  moistPlate.position.y = -0.35;
  root.add(moistPlate);

  // Swaying Crop Canopy Stalks (height scales with crop age!)
  const canopyGroup = new THREE.Group();
  canopyGroup.position.y = 0.38;
  const stalkMat = tr.m(new THREE.MeshStandardMaterial({ color: 0x5da03b, roughness: 0.75 }));
  const leafMat = tr.m(new THREE.MeshStandardMaterial({ color: 0x7cb846, roughness: 0.7 }));
  for (let i = 0; i < 7; i++) {
    const sx = (i - 3) * 0.38;
    const stalk = new THREE.Mesh(tr.g(new THREE.CylinderGeometry(0.035, 0.055, 1.35, 8)), stalkMat);
    stalk.position.set(sx, 0.67, (i % 2) * 0.25 - 0.12);
    canopyGroup.add(stalk);
    const leaf = new THREE.Mesh(tr.g(new THREE.BoxGeometry(0.32, 0.04, 0.09)), leafMat);
    leaf.position.set(sx + 0.14, 0.92, stalk.position.z);
    leaf.rotation.z = -0.45;
    canopyGroup.add(leaf);
  }
  root.add(canopyGroup);

  // Branching 3D White Roots growing deeper down front cutaway plane!
  const rootsGroup = new THREE.Group();
  rootsGroup.position.set(0, 0.32, 1.02);
  const rootMat = tr.m(new THREE.MeshBasicMaterial({ color: 0xf2ebd4 }));
  for (let r = 0; r < 9; r++) {
    const offX = (r - 4) * 0.28;
    const len = 0.75 + (r % 3) * 0.28;
    const seg = new THREE.Mesh(tr.g(new THREE.CylinderGeometry(0.014, 0.028, len, 6)), rootMat);
    seg.position.set(offX, -len / 2, 0);
    seg.rotation.z = (r - 4) * 0.07;
    rootsGroup.add(seg);
  }
  root.add(rootsGroup);

  // Descending capillary blue water droplets
  const drops = [];
  const dGeo = tr.g(new THREE.SphereGeometry(0.05, 8, 8));
  const dMat = tr.m(new THREE.MeshBasicMaterial({ color: 0x7fd8f0 }));
  for (let i = 0; i < 10; i++) {
    const sp = new THREE.Mesh(dGeo, dMat);
    root.add(sp);
    drops.push({ mesh: sp, x: (i - 4.5) * 0.3, t: i / 10 });
  }

  let cropDay = 65;
  const onDay = ev => { cropDay = Math.max(5, Math.min(115, Number(ev.detail?.day) || 65)); };
  window.addEventListener('ff:crop-day', onDay);

  return {
    scene, camera,
    clearHex: 0x172415, clearAlpha: 1.0,
    resize(w, h) { camera.aspect = w / h; camera.updateProjectionMatrix(); },
    update(progress, elapsed, dt) {
      const growth = Math.max(0.22, Math.min(1.15, cropDay / 95));
      canopyGroup.scale.y = growth;
      canopyGroup.rotation.z = Math.sin(elapsed * 1.4) * 0.035;
      rootsGroup.scale.y = Math.max(0.28, growth * 1.08);
      moistPlate.position.y = 0.1 - growth * 0.65;

      drops.forEach(d => {
        d.t = (d.t + dt * (0.28 + growth * 0.35)) % 1;
        d.mesh.position.set(d.x, 0.35 - d.t * (0.65 + growth * 0.85), 1.04);
      });

      camera.position.set(0.55 + Math.sin(progress * Math.PI) * 0.35, 0.25 - (progress - 0.5) * 0.45, 5.2);
      camera.lookAt(0, -0.05, 0);
    },
    dispose() { window.removeEventListener('ff:crop-day', onDay); tr.dispose(); }
  };
}

/* ---------- SCENE 09: Twin 3D Water-Balance Basins (#fairness-demo) ---------- */
export function createFairnessScene(THREE) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  const tr = makeTracker();

  scene.add(new THREE.HemisphereLight(0xf3f9df, 0x142616, 1.25));
  const key = new THREE.DirectionalLight(0xfff1c9, 1.45);
  key.position.set(4, 9, 6);
  scene.add(key);

  const root = new THREE.Group();
  scene.add(root);

  const floor = new THREE.Mesh(tr.g(new THREE.BoxGeometry(9.6, 0.18, 2.6)), tr.m(new THREE.MeshStandardMaterial({ color: 0x1a2c1c, roughness: 0.9 })));
  floor.position.y = -0.78;
  root.add(floor);

  const makeCols = (offsetX, colorHex) => {
    const arr = [];
    for (let i = 0; i < 3; i++) {
      const mat = tr.m(new THREE.MeshStandardMaterial({ color: colorHex, emissive: colorHex, emissiveIntensity: 0.28, roughness: 0.25, metalness: 0.2 }));
      const m = new THREE.Mesh(tr.g(new THREE.BoxGeometry(0.95, 1.0, 1.1)), mat);
      m.position.set(offsetX + (i - 1) * 1.18, -0.68, 0);
      root.add(m);
      arr.push({ mesh: m, mat, cur: 0.5, tgt: 0.5 });
    }
    return arr;
  };

  const fcfsCols = makeCols(-2.25, 0xd49a45);
  const nashCols = makeCols(2.25, 0x4ea8a0);

  let supplyPct = 55;
  const applySupply = pct => {
    supplyPct = Math.max(25, Math.min(100, Number(pct) || 55));
    const total = (supplyPct / 100) * 3;
    let rem = total;
    fcfsCols.forEach(c => {
      const share = Math.min(1, Math.max(0, rem));
      rem -= share;
      c.tgt = Math.max(0.05, share * 1.65);
      c.mat.color.setHex(share < 0.08 ? 0x9c4545 : 0xd49a45);
    });
    const eq = supplyPct / 100;
    nashCols.forEach(c => {
      c.tgt = Math.max(0.08, eq * 1.65);
    });
  };
  applySupply(55);
  const onFair = ev => applySupply(ev.detail?.pct);
  window.addEventListener('ff:fairness-change', onFair);

  return {
    scene, camera,
    clearHex: 0x102114, clearAlpha: 1.0,
    resize(w, h) { camera.aspect = w / h; camera.updateProjectionMatrix(); },
    update(progress, elapsed, dt) {
      [...fcfsCols, ...nashCols].forEach(c => {
        c.cur += (c.tgt - c.cur) * Math.min(1, dt * 6);
        c.mesh.scale.y = c.cur;
        c.mesh.position.y = -0.68 + c.cur / 2;
      });
      camera.position.set(Math.sin(elapsed * 0.25) * 0.45, 2.55, 8.1);
      camera.lookAt(0, 0.05, 0);
    },
    dispose() { window.removeEventListener('ff:fairness-change', onFair); tr.dispose(); }
  };
}

/* ---------- SCENE 10: 4-Station Mechanical Clockwork (#how-it-works) ---------- */
export function createProcessChainScene(THREE) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  const tr = makeTracker();

  scene.add(new THREE.HemisphereLight(0xf3f9df, 0x162916, 1.25));
  const sun = new THREE.DirectionalLight(0xffe7a8, 1.6);
  sun.position.set(5, 8, 5);
  scene.add(sun);

  const root = new THREE.Group();
  scene.add(root);

  const ring = new THREE.Mesh(tr.g(new THREE.TorusGeometry(2.6, 0.035, 10, 48, Math.PI)), tr.m(new THREE.MeshBasicMaterial({ color: 0xd49a45 })));
  ring.position.y = -0.25;
  root.add(ring);

  const discs = [];
  for (let i = 0; i < 4; i++) {
    const a = Math.PI - (i / 3) * Math.PI;
    const mat = tr.m(new THREE.MeshStandardMaterial({ color: 0x244821, emissive: 0x1a3818, emissiveIntensity: 0.35, metalness: 0.45, roughness: 0.3 }));
    const d = new THREE.Mesh(tr.g(new THREE.CylinderGeometry(0.46, 0.52, 0.22, 20)), mat);
    d.position.set(Math.cos(a) * 2.6, -0.25 + Math.sin(a) * 0.2, 0);
    root.add(d);
    discs.push({ mesh: d, mat, a });
  }

  const orb = new THREE.Mesh(tr.g(new THREE.SphereGeometry(0.18, 14, 14)), tr.m(new THREE.MeshBasicMaterial({ color: 0xffe08a })));
  root.add(orb);

  let stepIdx = 0;
  let orbA = Math.PI;
  const onStep = ev => { stepIdx = Math.max(0, Math.min(3, Number(ev.detail?.idx) || 0)); };
  window.addEventListener('ff:timeline-step', onStep);

  return {
    scene, camera,
    clearHex: 0x122214, clearAlpha: 1.0,
    resize(w, h) { camera.aspect = w / h; camera.updateProjectionMatrix(); },
    update(progress, elapsed, dt) {
      const targetA = Math.PI - (stepIdx / 3) * Math.PI;
      orbA += (targetA - orbA) * Math.min(1, dt * 6);
      orb.position.set(Math.cos(orbA) * 2.6, -0.25 + Math.sin(orbA) * 2.6 * 0.98, 0.2);

      discs.forEach((d, i) => {
        const active = i === stepIdx;
        d.mat.color.setHex(active ? 0xd7f39d : 0x244821);
        d.mat.emissive.setHex(active ? 0x6ea645 : 0x1a3818);
        d.mesh.position.y = -0.25 + (active ? 0.28 : 0.0);
      });

      camera.position.set(0, 1.85, 6.8);
      camera.lookAt(0, 0.45, 0);
    },
    dispose() { window.removeEventListener('ff:timeline-step', onStep); tr.dispose(); }
  };
}
