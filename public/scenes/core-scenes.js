/* ==========================================================================
   FARMFLOW — CORE 3D SCENES (v50)
   1. HeroFarmScene          (#main-landing-content) — Sunlit agricultural diorama
   2. WaterAllocationScene   (#the-story)            — 3-Basin Scarcity Canal Weir
   3. SolarInfraScene        (#blueprint-system)     — Exploded Engineering Cutaway
   Each scene owns its own THREE.Scene, PerspectiveCamera, lights & timeline!
   ========================================================================== */

import { buildFarmWorld } from '/farm-world-builder.js?v=43';

function makeDisposableTracker() {
  const list = [];
  return {
    g: x => { list.push(x); return x; },
    m: x => { list.push(x); return x; },
    dispose: () => list.forEach(i => { if (i && typeof i.dispose === 'function') i.dispose(); })
  };
}

/* ---------- SCENE 01: Hero Living Agricultural Diorama ---------- */
export function createHeroFarmScene(THREE) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  const world = buildFarmWorld(THREE, { simplified: window.innerWidth < 768, translucentBase: true });
  scene.add(world.root);

  scene.add(new THREE.HemisphereLight(0xf3f9df, 0x162d14, 1.18));
  const sun = new THREE.DirectionalLight(0xfff1c9, 1.6);
  sun.position.set(8, 12, 6);
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0x69c7b6, 0.65);
  rim.position.set(-7, 5, -5);
  scene.add(rim);

  const onValve = ev => {
    if (ev.detail?.states) world.setValveStates(ev.detail.states);
  };
  window.addEventListener('ff:valve-change', onValve);
  if (window.__ffSimState?.plots) {
    const s = {};
    Object.entries(window.__ffSimState.plots).forEach(([k, v]) => { s[k] = v.open; });
    world.setValveStates(s);
  }

  return {
    scene, camera,
    clearHex: 0x000000, clearAlpha: 0.0,
    resize(w, h) {
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    },
    update(progress, elapsed, dt, { ptrX, ptrY, vw }) {
      const exit = Math.max(0, Math.min(1, (progress - 0.5) * 2.0));
      if (vw < 640) {
        world.root.scale.setScalar(0.48);
        world.root.position.set(0.25, 0.30, -0.4);
        camera.position.set(6.4, 6.4, 11.8);
      } else if (vw < 1024) {
        world.root.scale.setScalar(0.54);
        world.root.position.set(0.92, 0.44, -0.35);
        camera.position.set(6.5, 6.1, 10.8);
      } else {
        world.root.scale.setScalar(0.58);
        world.root.position.set(-0.35, 1.04, -0.52);
        camera.position.set(
          6.8 * (1 - exit * 0.2) + ptrX * 0.45,
          5.9 * (1 - exit * 0.16) - ptrY * 0.25,
          10.4 * (1 - exit * 0.22)
        );
      }
      world.root.rotation.y = -0.22 + Math.sin(elapsed * 0.35) * 0.03 + ptrX * 0.06 + exit * 0.16;
      camera.lookAt(-0.22, 0.32, -0.15);
      world.updateVisuals(elapsed, dt, { solarBoost: 0.45 + exit * 0.5, pumpBoost: 0.48 + exit * 0.45, riseProgress: Math.min(1.4, elapsed / 0.85) });
    },
    dispose() {
      window.removeEventListener('ff:valve-change', onValve);
      world.dispose();
    }
  };
}

/* ---------- SCENE 02: Split Scarcity Canal Weir (#the-story) ---------- */
export function createWaterAllocationScene(THREE) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 60);
  const tr = makeDisposableTracker();

  scene.add(new THREE.HemisphereLight(0xf6eedb, 0x2f2518, 1.2));
  const sun = new THREE.DirectionalLight(0xffefc7, 1.55);
  sun.position.set(5, 10, 6);
  scene.add(sun);

  const root = new THREE.Group();
  scene.add(root);

  // Concrete canal bed spanning left -> right
  const bed = new THREE.Mesh(
    tr.g(new THREE.BoxGeometry(9.2, 0.4, 1.0)),
    tr.m(new THREE.MeshStandardMaterial({ color: 0x5c6057, roughness: 0.88 }))
  );
  bed.position.set(0, -0.2, -1.05);
  root.add(bed);

  // Back & front low weir walls
  const wallGeo = tr.g(new THREE.BoxGeometry(9.2, 0.45, 0.14));
  const wallMat = tr.m(new THREE.MeshStandardMaterial({ color: 0x7b8075, roughness: 0.85 }));
  const wallBack = new THREE.Mesh(wallGeo, wallMat); wallBack.position.set(0, 0.15, -1.52); root.add(wallBack);
  const wallFront = new THREE.Mesh(wallGeo, wallMat); wallFront.position.set(0, 0.15, -0.58); root.add(wallFront);

  // Stepped 3-basin water scarcity model (Head-End Flooded | Midstream Low | Tail-End Dry!)
  const basins = [
    { x: -2.9, soil: 0x2c4b2d, waterH: 0.56, waterCol: 0x3db5c4, rimCol: 0x7ef0df, label: 'head' },
    { x: 0.0, soil: 0x5a4c2d, waterH: 0.22, waterCol: 0xd49a45, rimCol: 0xf0c36e, label: 'mid' },
    { x: 2.9, soil: 0x7c4632, waterH: 0.015, waterCol: 0x8f563e, rimCol: 0xe0786c, label: 'tail' }
  ];

  const waterMeshes = [];
  const ripples = [];

  basins.forEach((b, idx) => {
    const soilBlock = new THREE.Mesh(
      tr.g(new THREE.BoxGeometry(2.4, 0.65, 2.2)),
      tr.m(new THREE.MeshStandardMaterial({ color: b.soil, roughness: 0.92 }))
    );
    soilBlock.position.set(b.x, -0.35, 0.72);
    root.add(soilBlock);

    const frame = new THREE.LineSegments(
      tr.g(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.42, 0.67, 2.22))),
      tr.m(new THREE.LineBasicMaterial({ color: b.rimCol, transparent: true, opacity: 0.7 }))
    );
    frame.position.copy(soilBlock.position);
    root.add(frame);

    // Side concrete sluice channel
    const chute = new THREE.Mesh(
      tr.g(new THREE.BoxGeometry(0.45, 0.18, 0.55)),
      tr.m(new THREE.MeshStandardMaterial({ color: 0x697065, roughness: 0.85 }))
    );
    chute.position.set(b.x, 0.02, -0.35);
    root.add(chute);

    // Dynamic water slab inside each basin
    const wMat = tr.m(new THREE.MeshStandardMaterial({
      color: b.waterCol,
      emissive: b.waterCol,
      emissiveIntensity: idx === 2 ? 0.02 : 0.28,
      transparent: true,
      opacity: idx === 2 ? 0.25 : 0.84,
      roughness: 0.2
    }));
    const wMesh = new THREE.Mesh(tr.g(new THREE.BoxGeometry(2.26, 1.0, 2.04)), wMat);
    wMesh.position.set(b.x, -0.02, 0.72);
    wMesh.scale.y = b.waterH;
    root.add(wMesh);
    waterMeshes.push({ mesh: wMesh, baseH: b.waterH, idx });

    // Dry cracked plates on tail-end basin
    if (idx === 2) {
      const tileGeo = tr.g(new THREE.BoxGeometry(0.62, 0.06, 0.56));
      const tileMat = tr.m(new THREE.MeshStandardMaterial({ color: 0x9c5a3c, roughness: 0.96 }));
      for (let rx = -1; rx <= 1; rx++) {
        for (let rz = -1; rz <= 1; rz++) {
          const tile = new THREE.Mesh(tileGeo, tileMat);
          tile.position.set(b.x + rx * 0.72, 0.01, 0.72 + rz * 0.64);
          tile.rotation.z = (rx + rz) * 0.04;
          root.add(tile);
        }
      }
    } else {
      // Glowing ripple ring on watered basins
      const rRing = new THREE.Mesh(
        tr.g(new THREE.RingGeometry(0.28, 0.34, 24)),
        tr.m(new THREE.MeshBasicMaterial({ color: b.rimCol, side: THREE.DoubleSide, transparent: true, opacity: 0.55 }))
      );
      rRing.rotation.x = -Math.PI / 2;
      rRing.position.set(b.x, b.waterH / 2 + 0.01, 0.72);
      root.add(rRing);
      ripples.push({ mesh: rRing, phase: idx * 1.4 });
    }
  });

  // Canal flow water stream tapering sharply from left -> right
  const streamBeads = [];
  const bGeo = tr.g(new THREE.SphereGeometry(0.11, 10, 10));
  const bMat = tr.m(new THREE.MeshBasicMaterial({ color: 0x8ef7ee }));
  for (let i = 0; i < 8; i++) {
    const s = new THREE.Mesh(bGeo, bMat);
    root.add(s);
    streamBeads.push({ mesh: s, t: i / 8 });
  }

  return {
    scene, camera,
    clearHex: 0x172415, clearAlpha: 1.0,
    resize(w, h) { camera.aspect = w / h; camera.updateProjectionMatrix(); },
    update(progress, elapsed, dt) {
      // Pan smoothly left (Head-End overflow) -> right (Tail-End cracked dry!)
      const panX = -2.2 + progress * 4.4;
      camera.position.set(panX, 3.2 - Math.sin(progress * Math.PI) * 0.35, 5.9);
      camera.lookAt(panX * 0.48, 0.0, 0.15);

      waterMeshes.forEach(w => {
        const wave = w.idx < 2 ? Math.sin(elapsed * 2.2 + w.idx) * 0.035 : 0;
        const h = Math.max(0.015, w.baseH + wave);
        w.mesh.scale.y = h;
        w.mesh.position.y = -0.02 + h / 2;
      });
      ripples.forEach(r => {
        const s = 0.7 + ((elapsed * 0.55 + r.phase) % 1.6);
        r.mesh.scale.setScalar(s);
        r.mesh.material.opacity = Math.max(0, 0.65 - (s - 0.7) * 0.42);
      });
      streamBeads.forEach(b => {
        b.t = (b.t + dt * 0.24) % 1;
        const x = -4.2 + b.t * 5.2; // slows & dries up before reaching tail-end!
        b.mesh.position.set(x, 0.12, -1.05);
        b.mesh.scale.setScalar(Math.max(0.15, 1.0 - b.t * 0.85));
      });
    },
    dispose() { tr.dispose(); }
  };
}

/* ---------- SCENE 03: Exploded Engineering Cutaway (#blueprint-system) ---------- */
export function createSolarInfraScene(THREE) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 80);
  const tr = makeDisposableTracker();

  scene.add(new THREE.HemisphereLight(0xeef8f2, 0x0d1f16, 1.15));
  const key = new THREE.DirectionalLight(0xfff0c4, 1.55);
  key.position.set(6, 10, 7);
  scene.add(key);
  const cyanRim = new THREE.DirectionalLight(0x5ae2d4, 0.85);
  cyanRim.position.set(-7, 4, -5);
  scene.add(cyanRim);

  const root = new THREE.Group();
  scene.add(root);

  // Blueprint rail floor
  const bpGrid = new THREE.GridHelper(13, 26, 0x4caea4, 0x1d4039);
  bpGrid.position.y = -0.78;
  root.add(bpGrid);

  const steelRail = new THREE.Mesh(
    tr.g(new THREE.BoxGeometry(10.6, 0.12, 0.48)),
    tr.m(new THREE.MeshStandardMaterial({ color: 0x2a3b36, metalness: 0.65, roughness: 0.35 }))
  );
  steelRail.position.y = -0.68;
  root.add(steelRail);

  // 5 Distinct Mechanical Assembly Modules (explode vertically/horizontally on scroll!)
  const modules = [];

  // 0: Stacked PV Glass Array
  const modPV = new THREE.Group();
  const pvPanel = new THREE.Mesh(
    tr.g(new THREE.BoxGeometry(1.5, 0.08, 1.5)),
    tr.m(new THREE.MeshStandardMaterial({ color: 0x19405e, emissive: 0xd49a45, emissiveIntensity: 0.25, metalness: 0.72, roughness: 0.2 }))
  );
  pvPanel.rotation.z = -0.38;
  pvPanel.position.y = 0.55;
  modPV.add(pvPanel);
  modPV.add(new THREE.LineSegments(tr.g(new THREE.EdgesGeometry(pvPanel.geometry)), tr.m(new THREE.LineBasicMaterial({ color: 0xf0c36e }))).translateY(0.55));
  root.add(modPV);
  modules.push({ g: modPV, baseX: -3.9, explodeY: 0.65 });

  // 1: 48V LiFePO4 Battery Core (layered copper bus cells)
  const modBat = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const cell = new THREE.Mesh(
      tr.g(new THREE.BoxGeometry(0.32, 0.85, 0.92)),
      tr.m(new THREE.MeshStandardMaterial({ color: 0x1b3a2e, emissive: 0x2d7a58, emissiveIntensity: 0.22, roughness: 0.4, metalness: 0.45 }))
    );
    cell.position.set(i * 0.4 - 0.4, 0.1, 0);
    modBat.add(cell);
  }
  const busBar = new THREE.Mesh(
    tr.g(new THREE.BoxGeometry(1.3, 0.08, 0.18)),
    tr.m(new THREE.MeshStandardMaterial({ color: 0xe5aa50, emissive: 0xc2862e, emissiveIntensity: 0.55, metalness: 0.85, roughness: 0.2 }))
  );
  busBar.position.y = 0.62;
  modBat.add(busBar);
  root.add(modBat);
  modules.push({ g: modBat, baseX: -1.9, explodeY: 0.95 });

  // 2: Cutaway Centrifugal Pump Volute with spinning brass impeller
  const modPump = new THREE.Group();
  const volute = new THREE.Mesh(
    tr.g(new THREE.TorusGeometry(0.56, 0.18, 12, 24)),
    tr.m(new THREE.MeshStandardMaterial({ color: 0x3b8ea1, transparent: true, opacity: 0.55, roughness: 0.25, metalness: 0.45 }))
  );
  volute.position.y = 0.2;
  modPump.add(volute);
  const impeller = new THREE.Group();
  impeller.position.y = 0.2;
  const bladeGeo = tr.g(new THREE.BoxGeometry(0.76, 0.09, 0.16));
  const bladeMat = tr.m(new THREE.MeshStandardMaterial({ color: 0xf0c36e, metalness: 0.8, roughness: 0.2 }));
  for (let b = 0; b < 3; b++) {
    const bl = new THREE.Mesh(bladeGeo, bladeMat);
    bl.rotation.z = (b * Math.PI) / 3;
    impeller.add(bl);
  }
  modPump.add(impeller);
  root.add(modPump);
  modules.push({ g: modPump, baseX: 0.15, explodeY: 0.55 });

  // 3: Transparent Pressurized Manifold Cylinder
  const modMan = new THREE.Group();
  const tube = new THREE.Mesh(
    tr.g(new THREE.CylinderGeometry(0.32, 0.32, 2.0, 20)),
    tr.m(new THREE.MeshStandardMaterial({ color: 0x69e2d8, emissive: 0x2a8f88, emissiveIntensity: 0.42, transparent: true, opacity: 0.65, roughness: 0.18 }))
  );
  tube.rotation.z = Math.PI / 2;
  tube.position.y = 0.2;
  modMan.add(tube);
  root.add(modMan);
  modules.push({ g: modMan, baseX: 2.15, explodeY: 0.8 });

  // 4: 3 Solenoid Valve Gate Collars
  const modVal = new THREE.Group();
  for (let v = 0; v < 3; v++) {
    const gate = new THREE.Mesh(
      tr.g(new THREE.CylinderGeometry(0.24, 0.24, 0.68, 16)),
      tr.m(new THREE.MeshStandardMaterial({ color: v === 2 ? 0xd49a45 : 0x4ea885, emissive: v === 2 ? 0x6b4715 : 0x1d5e43, emissiveIntensity: 0.55, metalness: 0.35, roughness: 0.28 }))
    );
    gate.position.set(0, 0.18, v * 0.72 - 0.72);
    modVal.add(gate);
  }
  root.add(modVal);
  modules.push({ g: modVal, baseX: 4.1, explodeY: 0.45 });

  // Travelling Energy + Water Pulse Orbs along rail
  const orbs = [];
  const oGeo = tr.g(new THREE.SphereGeometry(0.11, 10, 10));
  for (let i = 0; i < 6; i++) {
    const isEnergy = i < 3;
    const sp = new THREE.Mesh(oGeo, tr.m(new THREE.MeshBasicMaterial({ color: isEnergy ? 0xffe08a : 0x8ef7ee })));
    root.add(sp);
    orbs.push({ mesh: sp, t: (i % 3) / 3, isEnergy });
  }

  let focusedStep = -1;
  window.addEventListener('ff:bp-step', ev => { focusedStep = Number(ev.detail?.step ?? -1); });

  return {
    scene, camera,
    clearHex: 0x0b1a10, clearAlpha: 1.0,
    resize(w, h) { camera.aspect = w / h; camera.updateProjectionMatrix(); },
    update(progress, elapsed, dt) {
      // Smoothly assemble from exploded floating parts -> tight connected rail!
      const explodeAmt = Math.max(0, 1 - Math.sin(Math.min(1, progress * 1.15) * Math.PI * 0.5));
      modules.forEach((m, i) => {
        const focusBoost = focusedStep >= 0 && Math.min(4, Math.floor(focusedStep * 0.75)) === i ? 0.28 : 0;
        m.g.position.x = m.baseX * (1 + explodeAmt * 0.16);
        m.g.position.y = explodeAmt * m.explodeY + focusBoost + Math.sin(elapsed * 1.4 + i) * 0.04;
      });
      impeller.rotation.z += dt * (4.5 + (1 - explodeAmt) * 5.0);

      // Slow engineering turntable sweep controlled by scroll progress
      const angle = (progress - 0.5) * 0.75;
      camera.position.set(Math.sin(angle) * 4.5, 3.0 - explodeAmt * 0.4, 9.2);
      camera.lookAt(0, 0.2, 0);

      orbs.forEach(o => {
        o.t = (o.t + dt * 0.45) % 1;
        const x = o.isEnergy ? -4.2 + o.t * 4.2 : 0.15 + o.t * 4.1;
        o.mesh.position.set(x, 0.22, o.isEnergy ? 0.35 : -0.35);
      });
    },
    dispose() { tr.dispose(); }
  };
}
