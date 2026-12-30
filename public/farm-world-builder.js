/* ==========================================================================
   FARMFLOW — SHARED PROCEDURAL 3D AGRICULTURAL WORLD BUILDER (Three.js ESM)
   Constructs the rich sunlit isometric farm environment reused by both the
   Hero diorama and the Scroll-Controlled 7-Stage Camera Journey:
   - Furrow-textured crop beds (N1–N3, S1–S3) + raised crop rows
   - 4-panel tilted Solar PV array with cell grid & sunlight sheen
   - 48V LiFePO4 battery cabinet + 5HP Pump House shed with spinning rotor
   - Elevated Reservoir with custom GLSL concentric water-ripple shader
   - Pressurized 100mm PVC mainline + lateral tubes + solenoid valve collars
   - Energy conduits, windbreak trees, canal footpath & blueprint grid layer
   ========================================================================== */

function makeFurrowTexture(THREE, soilHex, rowHex, stripes = 10, waterTint = false) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = soilHex;
  ctx.fillRect(0, 0, 256, 256);

  const step = 256 / stripes;
  for (let i = 0; i < stripes; i++) {
    const y = i * step;
    if (waterTint) {
      ctx.fillStyle = 'rgba(90, 185, 198, 0.24)';
      ctx.fillRect(0, y + step * 0.14, 256, step * 0.22);
    }
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    ctx.fillRect(0, y + step * 0.08, 256, step * 0.16);
    ctx.fillStyle = rowHex;
    ctx.fillRect(0, y + step * 0.42, 256, step * 0.40);
    ctx.fillStyle = 'rgba(215, 243, 157, 0.14)';
    ctx.fillRect(0, y + step * 0.42, 256, step * 0.10);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeSolarCellTexture(THREE) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 256, 256);
  g.addColorStop(0, '#10283d');
  g.addColorStop(0.5, '#193b56');
  g.addColorStop(1, '#0e2234');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = 'rgba(180, 224, 240, 0.32)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 6; i++) {
    const p = (256 / 6) * i;
    ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, 256); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(256, p); ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const PLOT_DEFS = [
  { id: 'N1', label: 'N1 · Rice', crop: 'Rice', x: -1.55, z: -1.38, w: 1.9, d: 1.56, h: 0.30, soil: '#30492e', row: '#539434', color: 0x4f8c34, open: true, moisture: 72, water: true, demandH: 0.72 },
  { id: 'N2', label: 'N2 · Tomato', crop: 'Tomato', x: 0.68, z: -1.38, w: 1.9, d: 1.56, h: 0.26, soil: '#3c3123', row: '#468231', color: 0x437b2d, open: true, moisture: 46, water: false, demandH: 0.56 },
  { id: 'N3', label: 'N3 · Maize', crop: 'Maize', x: 2.86, z: -1.38, w: 1.76, d: 1.56, h: 0.36, soil: '#3b3724', row: '#64a13c', color: 0x5c9638, open: true, moisture: 58, water: false, demandH: 0.62 },
  { id: 'S1', label: 'S1 · Groundnut', crop: 'Groundnut', x: -1.55, z: 1.38, w: 1.9, d: 1.56, h: 0.24, soil: '#453624', row: '#3c733a', color: 0x3b7137, open: true, moisture: 41, water: false, demandH: 0.48 },
  { id: 'S2', label: 'S2 · Millet', crop: 'Millet', x: 0.68, z: 1.38, w: 1.9, d: 1.56, h: 0.22, soil: '#49402e', row: '#54843a', color: 0x4d7e36, open: false, moisture: 68, water: false, demandH: 0.34 },
  { id: 'S3', label: 'S3 · Pulses', crop: 'Pulses', x: 2.86, z: 1.38, w: 1.76, d: 1.56, h: 0.28, soil: '#2f3d28', row: '#386f3f', color: 0x33693b, open: true, moisture: 39, water: false, demandH: 0.52 }
];

export function buildFarmWorld(THREE, opts = {}) {
  const simplified = !!opts.simplified;
  const root = new THREE.Group();
  const disposables = [];
  const trackGeo = g => { disposables.push(g); return g; };
  const trackMat = m => { disposables.push(m); return m; };
  const trackTex = t => { disposables.push(t); return t; };

  /* ---- 1. Ground Strata Plinth & Topographic Grid ---- */
  const baseGeo = trackGeo(new THREE.BoxGeometry(8.9, 0.34, 6.2));
  const baseMat = trackMat(new THREE.MeshStandardMaterial({
    color: 0x162e16,
    roughness: 0.88,
    metalness: 0.08,
    transparent: true,
    opacity: opts.translucentBase ? 0.78 : 1.0
  }));
  const baseMesh = new THREE.Mesh(baseGeo, baseMat);
  baseMesh.position.set(-0.05, -0.18, 0);
  root.add(baseMesh);

  // Subtle lower earth stratum for architectural cutaway feel
  const soilGeo = trackGeo(new THREE.BoxGeometry(8.9, 0.24, 6.2));
  const soilMat = trackMat(new THREE.MeshStandardMaterial({
    color: 0x2f251b,
    roughness: 0.96,
    metalness: 0.02,
    transparent: true,
    opacity: opts.translucentBase ? 0.65 : 1.0
  }));
  const soilMesh = new THREE.Mesh(soilGeo, soilMat);
  soilMesh.position.set(-0.05, -0.47, 0);
  root.add(soilMesh);

  const baseRimMat = trackMat(new THREE.LineBasicMaterial({
    color: 0x9bd67f,
    transparent: true,
    opacity: 0.42
  }));
  const baseRim = new THREE.LineSegments(trackGeo(new THREE.EdgesGeometry(baseGeo)), baseRimMat);
  baseRim.position.copy(baseMesh.position);
  root.add(baseRim);

  const grid = new THREE.GridHelper(8.8, 22, 0x4b8744, 0x254822);
  grid.position.set(-0.05, -0.005, 0);
  const gridMats = Array.isArray(grid.material) ? grid.material : [grid.material];
  gridMats.forEach(m => { trackMat(m); m.transparent = true; m.opacity = 0.42; });
  root.add(grid);

  // Blueprint glowing overlay grid (appears during Stage 5 Hybrid Map Shift)
  const bpGrid = new THREE.GridHelper(9.6, 16, 0x69e2d8, 0x2d6b66);
  bpGrid.position.set(-0.05, 0.015, 0);
  const bpGridMats = Array.isArray(bpGrid.material) ? bpGrid.material : [bpGrid.material];
  bpGridMats.forEach(m => { trackMat(m); m.transparent = true; m.opacity = 0.0; });
  root.add(bpGrid);

  // Central canal gravel service path along mainline
  const pathGeo = trackGeo(new THREE.BoxGeometry(7.2, 0.025, 0.62));
  const pathMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x4e4a38, roughness: 0.94 }));
  const pathMesh = new THREE.Mesh(pathGeo, pathMat);
  pathMesh.position.set(0.15, 0.002, 0);
  root.add(pathMesh);

  /* ---- 2. Elevated Reservoir with Custom GLSL Water Ripple Shader ---- */
  const resGroup = new THREE.Group();
  resGroup.position.set(-3.42, 0, -0.85);
  root.add(resGroup);

  const resShell = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.56, 0.60, 0.86, 28, 1, false)),
    trackMat(new THREE.MeshStandardMaterial({
      color: 0x357c90,
      emissive: 0x134252,
      emissiveIntensity: 0.42,
      roughness: 0.28,
      metalness: 0.25
    }))
  );
  resShell.position.y = 0.43;
  resGroup.add(resShell);

  const resCollar = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(0.56, 0.045, 10, 28)),
    trackMat(new THREE.MeshStandardMaterial({ color: 0xdfece8, roughness: 0.4, metalness: 0.35 }))
  );
  resCollar.rotation.x = Math.PI / 2;
  resCollar.position.y = 0.86;
  resGroup.add(resCollar);

  const waterUniforms = {
    uTime: { value: 0 },
    uEnergy: { value: 0.4 }
  };
  const waterMat = trackMat(new THREE.ShaderMaterial({
    uniforms: waterUniforms,
    vertexShader: `
      varying vec2 vUv;
      uniform float uTime;
      uniform float uEnergy;
      void main() {
        vUv = uv;
        vec3 pos = position;
        float dist = length(uv - 0.5) * 14.0;
        pos.z += sin(dist - uTime * (2.6 + uEnergy * 3.0)) * (0.015 + uEnergy * 0.025);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: `
      varying vec2 vUv;
      uniform float uTime;
      uniform float uEnergy;
      void main() {
        float d = length(vUv - 0.5) * 2.0;
        float ring = 0.5 + 0.5 * sin(d * 18.0 - uTime * (3.2 + uEnergy * 3.5));
        vec3 deep = vec3(0.11, 0.44, 0.54);
        vec3 crest = vec3(0.58, 0.96, 0.97);
        vec3 col = mix(deep, crest, smoothstep(0.45, 0.96, ring) * (0.58 + uEnergy * 0.42));
        gl_FragColor = vec4(col, 0.96);
      }
    `
  }));
  const waterSurface = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(0.52, 32)), waterMat);
  waterSurface.rotation.x = -Math.PI / 2;
  waterSurface.position.y = 0.855;
  resGroup.add(waterSurface);

  /* ---- 3. Pump House Shed & Spinning 5HP Impeller Rotor ---- */
  const pumpGroup = new THREE.Group();
  pumpGroup.position.set(-3.35, 0, 0.06);
  root.add(pumpGroup);

  const shedBody = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.68, 0.44, 0.56)),
    trackMat(new THREE.MeshStandardMaterial({ color: 0xe9e6d5, roughness: 0.72 }))
  );
  shedBody.position.y = 0.22;
  pumpGroup.add(shedBody);

  const shedRoof = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.78, 0.08, 0.68)),
    trackMat(new THREE.MeshStandardMaterial({ color: 0x244821, roughness: 0.55, metalness: 0.18 }))
  );
  shedRoof.position.y = 0.47;
  shedRoof.rotation.z = -0.08;
  pumpGroup.add(shedRoof);

  const pumpRotorMat = trackMat(new THREE.MeshBasicMaterial({ color: 0x7ef0df }));
  const pumpRotor = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.14, 0.024, 8, 16, Math.PI * 1.45)), pumpRotorMat);
  pumpRotor.position.set(0.35, 0.23, 0);
  pumpRotor.rotation.y = Math.PI / 2;
  pumpGroup.add(pumpRotor);

  /* ---- 4. 48V LiFePO4 Battery Cabinet ---- */
  const batGroup = new THREE.Group();
  batGroup.position.set(-3.35, 0, 0.78);
  root.add(batGroup);

  const batBox = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.46, 0.52, 0.34)),
    trackMat(new THREE.MeshStandardMaterial({ color: 0x1a3023, roughness: 0.48, metalness: 0.35 }))
  );
  batBox.position.y = 0.26;
  batGroup.add(batBox);

  const batLedMat = trackMat(new THREE.MeshBasicMaterial({ color: 0x8ee0be }));
  const batLed = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.05, 0.34, 0.16)), batLedMat);
  batLed.position.set(0.24, 0.28, 0);
  batGroup.add(batLed);

  /* ---- 5. 4-Panel Tilted Solar PV Array with Glint Sweep ---- */
  const pvGroup = new THREE.Group();
  pvGroup.position.set(-3.32, 0.02, 1.82);
  root.add(pvGroup);

  const solarTex = trackTex(makeSolarCellTexture(THREE));
  const panelMat = trackMat(new THREE.MeshStandardMaterial({
    map: solarTex,
    color: 0xffffff,
    emissive: 0xd49a45,
    emissiveIntensity: 0.18,
    roughness: 0.2,
    metalness: 0.78
  }));
  const pvFrameMat = trackMat(new THREE.LineBasicMaterial({ color: 0xf0c36e }));
  const postMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x6f7a74, metalness: 0.65, roughness: 0.35 }));
  const glintMat = trackMat(new THREE.MeshBasicMaterial({ color: 0xfff1bf, transparent: true, opacity: 0.0, side: THREE.DoubleSide }));
  const glintBars = [];

  for (let i = 0; i < 4; i++) {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const px = col * 0.72 - 0.36;
    const pz = row * 0.66 - 0.33;

    const post = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.03, 0.035, 0.36, 8)), postMat);
    post.position.set(px, 0.18, pz);
    pvGroup.add(post);

    const panelGeo = trackGeo(new THREE.BoxGeometry(0.62, 0.035, 0.56));
    const panel = new THREE.Mesh(panelGeo, panelMat);
    panel.position.set(px, 0.38, pz);
    panel.rotation.z = -0.44;
    pvGroup.add(panel);

    const border = new THREE.LineSegments(trackGeo(new THREE.EdgesGeometry(panelGeo)), pvFrameMat);
    border.position.copy(panel.position);
    border.rotation.copy(panel.rotation);
    pvGroup.add(border);

    const glint = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(0.14, 0.54)), glintMat);
    glint.position.set(0, 0.021, 0);
    glint.rotation.x = -Math.PI / 2;
    panel.add(glint);
    glintBars.push({ mesh: glint, baseX: 0 });
  }

  /* ---- 6. Golden DC Energy Conduit (PV -> Battery -> Pump) ---- */
  const energyCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-3.32, 0.25, 1.5),
    new THREE.Vector3(-3.35, 0.22, 0.8),
    new THREE.Vector3(-3.35, 0.20, 0.12)
  ]);
  const energyMat = trackMat(new THREE.MeshStandardMaterial({
    color: 0xd49a45,
    emissive: 0xc2862e,
    emissiveIntensity: 0.72,
    roughness: 0.3
  }));
  root.add(new THREE.Mesh(trackGeo(new THREE.TubeGeometry(energyCurve, 18, 0.036, 8, false)), energyMat));

  const energyPulses = [];
  const ePulseGeo = trackGeo(new THREE.SphereGeometry(0.068, 10, 10));
  const ePulseMat = trackMat(new THREE.MeshBasicMaterial({ color: 0xffe093, transparent: true, opacity: 0.95 }));
  for (let i = 0; i < 4; i++) {
    const sp = new THREE.Mesh(ePulseGeo, ePulseMat);
    root.add(sp);
    energyPulses.push({ mesh: sp, t: i / 4 });
  }

  /* ---- 7. Pressurized Mainline Canal Pipe (Progressive Illumination) ---- */
  const MAIN_START_X = -3.0;
  const MAIN_END_X = 3.05;
  const PIPE_Y = 0.095;
  const mainPipeMat = trackMat(new THREE.MeshStandardMaterial({
    color: 0x4ea8a0,
    emissive: 0x206e68,
    emissiveIntensity: 0.82,
    roughness: 0.26,
    metalness: 0.34
  }));
  const mainBaseGeo = trackGeo(new THREE.CylinderGeometry(0.088, 0.088, MAIN_END_X - MAIN_START_X, 12));
  const mainPipe = new THREE.Mesh(mainBaseGeo, mainPipeMat);
  mainPipe.rotation.z = Math.PI / 2;
  mainPipe.position.set((MAIN_START_X + MAIN_END_X) / 2, PIPE_Y, 0);
  root.add(mainPipe);

  // Inner glowing water core scaled from 0..1 to show progressive assembly
  const mainGlowMat = trackMat(new THREE.MeshBasicMaterial({ color: 0x8ef7ee, transparent: true, opacity: 0.72 }));
  const mainGlow = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.115, 0.115, 1.0, 12)), mainGlowMat);
  mainGlow.rotation.z = Math.PI / 2;
  mainGlow.position.set(MAIN_START_X, PIPE_Y, 0);
  root.add(mainGlow);

  /* ---- 8. 6 Crop Plots + Textured Furrows + Solenoid Valve Collars ---- */
  const plots = new Map();
  const pulses = [];
  const pulseGeo = trackGeo(new THREE.SphereGeometry(0.085, 12, 12));
  const valveGeo = trackGeo(new THREE.CylinderGeometry(0.115, 0.115, 0.12, 12));

  PLOT_DEFS.forEach((def, idx) => {
    const tex = trackTex(makeFurrowTexture(THREE, def.soil, def.row, 9, def.water));
    const sideMat = trackMat(new THREE.MeshStandardMaterial({
      color: def.color,
      emissive: def.open ? 0x286634 : 0x1a1e18,
      emissiveIntensity: def.open ? 0.25 : 0.03,
      roughness: 0.76
    }));
    const topMat = trackMat(new THREE.MeshStandardMaterial({
      map: tex,
      color: 0xffffff,
      emissive: def.open ? 0x1f592c : 0x10130f,
      emissiveIntensity: def.open ? 0.22 : 0.02,
      roughness: 0.72
    }));

    const geo = trackGeo(new THREE.BoxGeometry(def.w, def.h, def.d));
    const mesh = new THREE.Mesh(geo, [sideMat, sideMat, topMat, sideMat, sideMat, sideMat]);
    mesh.position.set(def.x, 0.015 + def.h / 2, def.z);
    root.add(mesh);

    // Subtle 3D raised crop row bars for close-up depth (skipped only on simplified mode)
    const rowsGroup = new THREE.Group();
    if (!simplified) {
      const rowBarGeo = trackGeo(new THREE.BoxGeometry(def.w * 0.86, 0.055, 0.095));
      const rowBarMat = trackMat(new THREE.MeshStandardMaterial({
        color: def.water ? 0x62a842 : def.color,
        roughness: 0.82
      }));
      for (let r = -2; r <= 2; r++) {
        const bar = new THREE.Mesh(rowBarGeo, rowBarMat);
        bar.position.set(0, def.h / 2 + 0.025, r * 0.26);
        rowsGroup.add(bar);
      }
      rowsGroup.position.copy(mesh.position);
      root.add(rowsGroup);
    }

    const edgeMat = trackMat(new THREE.LineBasicMaterial({
      color: def.open ? 0xd7f39d : 0x6f7f6b,
      transparent: true,
      opacity: def.open ? 0.8 : 0.3
    }));
    const edges = new THREE.LineSegments(trackGeo(new THREE.EdgesGeometry(geo)), edgeMat);
    edges.position.copy(mesh.position);
    root.add(edges);

    // Lateral PVC branch
    const targetZ = def.z > 0 ? def.z - def.d / 2 : def.z + def.d / 2;
    const latCurve = new THREE.LineCurve3(
      new THREE.Vector3(def.x, PIPE_Y, 0),
      new THREE.Vector3(def.x, PIPE_Y, targetZ)
    );
    const latMat = trackMat(new THREE.MeshStandardMaterial({
      color: def.open ? 0x69c7c0 : 0x3f4e48,
      emissive: def.open ? 0x2c8a85 : 0x000000,
      emissiveIntensity: def.open ? 0.85 : 0,
      roughness: 0.32
    }));
    root.add(new THREE.Mesh(trackGeo(new THREE.TubeGeometry(latCurve, 6, 0.05, 8, false)), latMat));

    // Solenoid Valve Collar sitting at the junction off the mainline
    const vMat = trackMat(new THREE.MeshStandardMaterial({
      color: def.open ? 0x7ef0df : 0xc87070,
      emissive: def.open ? 0x3ab8a5 : 0x5c1a1a,
      emissiveIntensity: def.open ? 0.72 : 0.35,
      metalness: 0.4,
      roughness: 0.25
    }));
    const valve = new THREE.Mesh(valveGeo, vMat);
    valve.position.set(def.x, PIPE_Y + 0.03, def.z > 0 ? 0.24 : -0.24);
    root.add(valve);

    // Allocation-free 2-segment water-pulse bead
    const pMat = trackMat(new THREE.MeshBasicMaterial({
      color: 0xaef8ef,
      transparent: true,
      opacity: def.open ? 0.96 : 0
    }));
    const sphere = new THREE.Mesh(pulseGeo, pMat);
    sphere.position.set(MAIN_START_X, PIPE_Y, 0);
    root.add(sphere);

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
      t: (idx * 0.17) % 1,
      speed: 0.16 + (idx % 3) * 0.025,
      open: def.open
    });

    plots.set(def.id, {
      def, mesh, rowsGroup, edges, sideMat, topMat, edgeMat, latMat, vMat,
      targetH: def.h, currentLift: 0, open: def.open, idx
    });
  });

  /* ---- 9. Windbreak Trees along North-West Perimeter ---- */
  const treesGroup = new THREE.Group();
  const trunkMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x4f3a29, roughness: 0.95 }));
  const leafMatA = trackMat(new THREE.MeshStandardMaterial({ color: 0x2f6829, roughness: 0.85 }));
  const leafMatB = trackMat(new THREE.MeshStandardMaterial({ color: 0x3e7d31, roughness: 0.82 }));
  const trunkGeo = trackGeo(new THREE.CylinderGeometry(0.045, 0.065, 0.34, 7));
  const crownGeo = trackGeo(new THREE.DodecahedronGeometry(0.28, 0));

  [
    [-3.75, -2.25, 1.05], [-2.95, -2.45, 0.9], [-2.15, -2.55, 0.78],
    [3.92, -2.15, 0.96], [4.05, -0.85, 0.84], [3.98, 2.15, 0.92],
    [-3.95, 2.65, 0.82]
  ].forEach(([tx, tz, sc], i) => {
    const t = new THREE.Group();
    const tr = new THREE.Mesh(trunkGeo, trunkMat);
    tr.position.y = 0.17;
    t.add(tr);
    const cr = new THREE.Mesh(crownGeo, i % 2 === 0 ? leafMatA : leafMatB);
    cr.position.y = 0.48;
    cr.scale.set(1.0, 0.88, 1.0);
    t.add(cr);
    t.position.set(tx, 0, tz);
    t.scale.setScalar(sc);
    t.userData.baseScale = sc;
    treesGroup.add(t);
  });
  root.add(treesGroup);

  /* ---- Runtime State Helpers ---- */
  let mainlineProg = 1;
  let blueprintMix = 0;
  let focusedPlotId = null;

  function setValveStates(states) {
    if (!states) return;
    Object.entries(states).forEach(([id, isOpen]) => {
      const p = plots.get(id);
      if (p) {
        p.open = !!isOpen;
        p.sideMat.emissive.setHex(p.open ? 0x286634 : 0x1a1e18);
        p.sideMat.emissiveIntensity = p.open ? 0.28 : 0.03;
        p.topMat.emissive.setHex(p.open ? 0x1f592c : 0x10130f);
        p.topMat.emissiveIntensity = p.open ? 0.24 : 0.02;
        p.edgeMat.color.setHex(p.open ? 0xd7f39d : 0x6f7f6b);
        p.edgeMat.opacity = p.open ? 0.82 : 0.28;
        p.latMat.color.setHex(p.open ? 0x69c7c0 : 0x3f4e48);
        p.latMat.emissive.setHex(p.open ? 0x2c8a85 : 0x000000);
        p.latMat.emissiveIntensity = p.open ? 0.85 : 0;
        p.vMat.color.setHex(p.open ? 0x7ef0df : 0xc87070);
        p.vMat.emissive.setHex(p.open ? 0x3ab8a5 : 0x5c1a1a);
        p.vMat.emissiveIntensity = p.open ? 0.72 : 0.35;
      }
      const bead = pulses.find(b => b.id === id);
      if (bead) {
        bead.open = !!isOpen;
        bead.pMat.opacity = bead.open ? 0.96 : 0;
      }
    });
  }

  function setBlueprintMix(mix) {
    blueprintMix = Math.max(0, Math.min(1, mix));
    bpGridMats.forEach(m => { m.opacity = blueprintMix * 0.65; });
    baseRimMat.opacity = 0.42 + blueprintMix * 0.55;
    baseRimMat.color.setHex(blueprintMix > 0.4 ? 0x7ef0df : 0x9bd67f);
    treesGroup.children.forEach(t => {
      const bs = t.userData.baseScale || 1;
      t.scale.setScalar(Math.max(0.05, bs * (1 - blueprintMix * 0.65)));
    });
    treesGroup.visible = blueprintMix < 0.90;
    mainPipeMat.emissiveIntensity = 0.82 + blueprintMix * 1.15;
    mainGlowMat.opacity = 0.5 + blueprintMix * 0.45;
  }

  function setMainlineProgress(prog) {
    mainlineProg = Math.max(0.02, Math.min(1, prog));
    const len = (MAIN_END_X - MAIN_START_X) * mainlineProg;
    mainGlow.scale.y = Math.max(0.01, len);
    mainGlow.position.x = MAIN_START_X + len / 2;
  }
  setMainlineProgress(1);

  function setFocusPlot(id) {
    focusedPlotId = id || null;
  }

  function updateVisuals(elapsed, dt, fx = {}) {
    const solarBoost = fx.solarBoost ?? 0.4;
    const pumpBoost = fx.pumpBoost ?? 0.5;
    const riseProgress = fx.riseProgress ?? 1;

    // Solar panel sheen & golden sweep bar
    panelMat.emissiveIntensity = 0.16 + solarBoost * 0.52 + 0.08 * Math.sin(elapsed * 2.2);
    glintMat.opacity = solarBoost > 0.25 ? (0.14 + solarBoost * 0.26) : 0.0;
    const sweep = ((elapsed * 0.55) % 1) * 0.56 - 0.28;
    for (const g of glintBars) g.mesh.position.x = g.baseX + sweep;

    // Energy conduit beads PV -> Battery -> Pump (allocation-free 2-segment lerp)
    const eSpeed = 0.35 + solarBoost * 0.65;
    for (const ep of energyPulses) {
      ep.t = (ep.t + dt * eSpeed) % 1;
      if (ep.t < 0.5) {
        const u = ep.t * 2;
        ep.mesh.position.set(-3.32 + (-3.35 - -3.32) * u, 0.25 + (0.22 - 0.25) * u, 1.5 + (0.8 - 1.5) * u);
      } else {
        const u = (ep.t - 0.5) * 2;
        ep.mesh.position.set(-3.35, 0.22 + (0.20 - 0.22) * u, 0.8 + (0.12 - 0.8) * u);
      }
      ep.mesh.visible = solarBoost > 0.1;
    }

    // Pump rotor & reservoir ripples
    pumpRotor.rotation.z += dt * (2.2 + pumpBoost * 7.5);
    waterUniforms.uTime.value = elapsed;
    waterUniforms.uEnergy.value = pumpBoost;

    // Gentle tree sway
    treesGroup.rotation.y = Math.sin(elapsed * 0.5) * 0.015;

    // Plots elevation (hero rise animation + Stage 4 focus lift + Stage 5 demand morph)
    plots.forEach(p => {
      const delay = p.idx * 0.1;
      const localRise = riseProgress >= 1 ? 1 : Math.min(1, Math.max(0.06, (riseProgress - delay) / 0.55));
      const eased = 1 - Math.pow(1 - localRise, 3);
      const isFocused = focusedPlotId === p.def.id;
      const demandScale = 1 + blueprintMix * (p.def.demandH / p.targetH - 1);
      const targetScale = eased * demandScale;
      const targetLift = isFocused ? 0.18 + Math.sin(elapsed * 2.5) * 0.025 : 0;
      p.currentLift += (targetLift - p.currentLift) * Math.min(1, dt * 8);

      p.mesh.scale.y = targetScale;
      p.mesh.position.y = 0.015 + p.currentLift + (p.targetH * targetScale) / 2;
      p.edges.scale.y = targetScale;
      p.edges.position.y = p.mesh.position.y;
      if (!simplified) {
        p.rowsGroup.position.y = p.mesh.position.y + (p.targetH * targetScale) / 2 - p.targetH / 2;
      }

      if (isFocused) {
        p.edgeMat.color.setHex(0xffe17d);
        p.edgeMat.opacity = 1.0;
        p.topMat.emissive.setHex(0x4c8a3a);
        p.topMat.emissiveIntensity = 0.45 + 0.12 * Math.sin(elapsed * 3.0);
      } else {
        p.edgeMat.color.setHex(blueprintMix > 0.45 ? 0x69e2d8 : (p.open ? 0xd7f39d : 0x6f7f6b));
        p.edgeMat.opacity = p.open ? (0.78 + blueprintMix * 0.2) : 0.28;
        p.topMat.emissive.setHex(p.open ? 0x1f592c : 0x10130f);
        p.topMat.emissiveIntensity = p.open ? 0.22 : 0.02;
      }
    });

    // Water pulses travel mainline -> lateral branch
    const pSpeedMul = 0.65 + pumpBoost * 1.15;
    for (const b of pulses) {
      if (!b.open) continue;
      b.t = (b.t + dt * b.speed * pSpeedMul) % 1;
      if (b.t <= b.splitRatio) {
        const u = b.t / b.splitRatio;
        b.sphere.position.set(MAIN_START_X + (b.branchX - MAIN_START_X) * u, PIPE_Y, 0);
      } else {
        const u = (b.t - b.splitRatio) / Math.max(0.0001, 1 - b.splitRatio);
        b.sphere.position.set(b.branchX, PIPE_Y, b.targetZ * u);
      }
      const xOk = b.sphere.position.x <= MAIN_START_X + (MAIN_END_X - MAIN_START_X) * mainlineProg + 0.15;
      b.sphere.visible = xOk;
    }
  }

  function dispose() {
    disposables.forEach(item => {
      if (item && typeof item.dispose === 'function') item.dispose();
    });
  }

  return {
    root, plots, pulses, energyPulses,
    setValveStates, setBlueprintMix, setMainlineProgress, setFocusPlot,
    updateVisuals, dispose
  };
}
