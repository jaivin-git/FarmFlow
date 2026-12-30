/* ==========================================================================
   FARMFLOW EXPERIENCE CHOREOGRAPHY — v36
   Lenis + GSAP ScrollTrigger · Hero Dew Canvas · Self-Playing Canal Slab
   Fixed Chapter Rail · Scroll-Linked Trio · 3D Tilt · Interactive Schematic
   ========================================================================== */

(function () {
  'use strict';

  const prefersReduced = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = () =>
    window.matchMedia && window.matchMedia('(hover: none)').matches;

  const hasGsap = () => typeof window.gsap !== 'undefined';
  const hasScrollTrigger = () => hasGsap() && typeof window.ScrollTrigger !== 'undefined';

  function registerPlugins() {
    if (hasScrollTrigger()) window.gsap.registerPlugin(window.ScrollTrigger);
  }

  /* ---------- 0. Lenis Butter-Smooth Scroll ---------- */
  let lenis = null;
  let lenisTickerCb = null;

  function initLenis() {
    if (typeof window.Lenis === 'undefined' || prefersReduced()) return;
    try {
      lenis = new window.Lenis({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.96,
        syncTouch: false
      });
      window.__ffLenis = lenis;
      if (hasScrollTrigger()) {
        lenis.on('scroll', window.ScrollTrigger.update);
        lenisTickerCb = time => lenis.raf(time * 1000);
        window.gsap.ticker.add(lenisTickerCb);
        window.gsap.ticker.lagSmoothing(0);
      } else {
        const raf = t => { if (lenis) { lenis.raf(t); requestAnimationFrame(raf); } };
        requestAnimationFrame(raf);
      }
      document.addEventListener('click', e => {
        const a = e.target.closest('#login-page a[href^="#"]');
        if (!a) return;
        const id = a.getAttribute('href');
        if (!id || id === '#') return;
        const target = document.querySelector(id);
        if (target && lenis && document.getElementById('login-page')?.classList.contains('active')) {
          e.preventDefault();
          lenis.scrollTo(target, { offset: -64, duration: 1.05 });
        }
      });
    } catch { /* graceful fallback */ }
  }

  /* ---------- 1. Hero Layered Cinematic Entrance ---------- */
  function initHeroEntrance() {
    if (!hasGsap() || prefersReduced()) return;
    const hero = document.querySelector('.ff-hero-cinematic');
    if (!hero) return;

    const tl = window.gsap.timeline({ defaults: { ease: 'power3.out' } });
    const bgImg = document.getElementById('ff-hero-parallax-img');
    if (bgImg) {
      tl.fromTo(bgImg, { scale: 1.09 }, { scale: 1.03, duration: 1.15, ease: 'power2.out' }, 0);
    }
    tl.from('.ff-hero-eyebrow', { y: 12, autoAlpha: 0, duration: 0.45, clearProps: 'transform,opacity,visibility' }, 0.08)
      .from('.ff-hero-cin-title .ff-line-mask > span', { y: 24, autoAlpha: 0, duration: 0.56, stagger: 0.08, clearProps: 'transform,opacity,visibility' }, 0.12)
      .from('.ff-hero-lead', { y: 12, autoAlpha: 0, duration: 0.44, clearProps: 'transform,opacity,visibility' }, 0.28)
      .from('.ff-hero-ctas > *', { y: 10, autoAlpha: 0, duration: 0.4, stagger: 0.07, clearProps: 'transform,opacity,visibility' }, 0.34)
      .from('.ff-hero-hud', { y: 20, autoAlpha: 0, scale: 0.96, duration: 0.55, clearProps: 'transform,opacity,visibility' }, 0.2)
      .from('.ff-solix-notch > div', { y: 10, autoAlpha: 0, duration: 0.38, stagger: 0.06, clearProps: 'transform,opacity,visibility' }, 0.38);
  }

  /* ---------- 2. Ambient Hero Morning-Dew / Sun-Mote Canvas ---------- */
  let dewRaf = 0;
  let dewIo = null;

  function initHeroDewCanvas() {
    const canvas = document.getElementById('ff-hero-dew-canvas');
    if (!canvas || prefersReduced() || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    let w = 0; let h = 0; let visible = true;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = canvas.width = Math.max(1, Math.round(r.width));
      h = canvas.height = Math.max(1, Math.round(r.height));
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const motes = Array.from({ length: 28 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.2 + Math.random() * 2.4,
      vx: 0.00008 + Math.random() * 0.00018,
      vy: -(0.00009 + Math.random() * 0.00022),
      a: 0.14 + Math.random() * 0.32,
      ph: Math.random() * Math.PI * 2
    }));

    if ('IntersectionObserver' in window) {
      dewIo = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; });
      dewIo.observe(canvas);
    }

    const draw = t => {
      if (visible && document.getElementById('login-page')?.classList.contains('active')) {
        ctx.clearRect(0, 0, w, h);
        for (const m of motes) {
          m.x = (m.x + m.vx) % 1;
          m.y += m.vy;
          if (m.y < -0.04) { m.y = 1.04; m.x = Math.random(); }
          const pulse = 0.65 + 0.35 * Math.sin(t * 0.0014 + m.ph);
          ctx.beginPath();
          ctx.arc(m.x * w, m.y * h, m.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(215, 243, 157, ${(m.a * pulse).toFixed(3)})`;
          ctx.fill();
        }
      }
      dewRaf = requestAnimationFrame(draw);
    };
    dewRaf = requestAnimationFrame(draw);
  }

  /* ---------- 3. Self-Playing Morning Canal Cycle Slab ---------- */
  const SLAB_DURATION = 3800;
  let slabStep = 0;
  let slabPlaying = !prefersReduced();
  let slabVisible = false;
  let slabProgStart = 0;
  let slabRaf = 0;
  let slabIo = null;

  function renderSlabStep(idx) {
    slabStep = ((idx % 4) + 4) % 4;
    const card = document.getElementById('ff-slab-card');
    if (card) card.dataset.slabStep = String(slabStep);

    document.querySelectorAll('.ff-slab-pane').forEach(p => {
      p.classList.toggle('active', Number(p.dataset.pane) === slabStep);
    });
    document.querySelectorAll('.ff-sc-tab[data-slab-btn]').forEach(b => {
      const act = Number(b.dataset.slabBtn) === slabStep;
      b.classList.toggle('active', act);
      b.setAttribute('aria-selected', String(act));
    });
    document.querySelectorAll('.ff-orbit-chip[data-chip-step]').forEach(c => {
      c.classList.toggle('pulse', Number(c.dataset.chipStep) === slabStep);
    });
    slabProgStart = performance.now();
  }

  window.setSlabStep = function (idx, manual = false) {
    if (manual && typeof window.playSoftTap === 'function') window.playSoftTap(480 + idx * 55);
    renderSlabStep(idx);
  };

  window.toggleSlabPlay = function () {
    slabPlaying = !slabPlaying;
    const btn = document.getElementById('ff-slab-play-btn');
    if (btn) {
      btn.textContent = slabPlaying ? 'Pause' : 'Play';
      btn.setAttribute('aria-label', slabPlaying ? 'Pause cycle walkthrough' : 'Play cycle walkthrough');
    }
    if (slabPlaying) slabProgStart = performance.now();
  };

  function initAutoSlab() {
    const band = document.getElementById('ff-auto-slab');
    const fill = document.getElementById('ff-slab-prog-fill');
    if (!band || !fill) return;
    renderSlabStep(0);

    if (prefersReduced()) {
      const btn = document.getElementById('ff-slab-play-btn');
      if (btn) btn.textContent = 'Play';
      return;
    }

    if ('IntersectionObserver' in window) {
      slabIo = new IntersectionObserver(entries => {
        slabVisible = entries[0].isIntersecting;
        if (slabVisible) slabProgStart = performance.now();
      }, { threshold: 0.25 });
      slabIo.observe(band);
    } else {
      slabVisible = true;
    }

    const card = document.getElementById('ff-slab-card');
    let hovered = false;
    if (card) {
      card.addEventListener('pointerenter', () => { hovered = true; });
      card.addEventListener('pointerleave', () => { hovered = false; slabProgStart = performance.now(); });
    }

    const tick = now => {
      if (slabPlaying && slabVisible && !hovered) {
        const elapsed = now - slabProgStart;
        const pct = Math.min(100, (elapsed / SLAB_DURATION) * 100);
        fill.style.width = `${pct.toFixed(1)}%`;
        if (elapsed >= SLAB_DURATION) renderSlabStep(slabStep + 1);
      }
      slabRaf = requestAnimationFrame(tick);
    };
    slabRaf = requestAnimationFrame(tick);
  }

  /* ---------- 4. Magnetic 3D Tilt on Slab & Device Mockups ---------- */
  function init3DTilt() {
    if (prefersReduced() || isTouchDevice()) return;
    const targets = document.querySelectorAll('#ff-slab-card, .ff-mock-phone, .ff-mock-scada');
    targets.forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        const rx = (-py * 7).toFixed(2);
        const ry = (px * 8).toFixed(2);
        el.style.transform = `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* ---------- 5. ScrollTrigger Parallax, Trio --sp & Reveals ---------- */
  let stCtx = null;

  function initScrollChoreography() {
    if (!hasScrollTrigger() || prefersReduced()) return;
    if (stCtx) stCtx.revert();

    stCtx = window.gsap.context(() => {
      const g = window.gsap;

      const heroBg = document.getElementById('ff-hero-parallax-img');
      if (heroBg) {
        g.to(heroBg, {
          yPercent: 12, scale: 1.09, ease: 'none',
          scrollTrigger: { trigger: '.ff-hero-cinematic', start: 'top top', end: 'bottom top', scrub: 0.5 }
        });
      }

      const storyImg = document.getElementById('ff-story-parallax-img');
      if (storyImg) {
        g.fromTo(storyImg, { yPercent: -5, scale: 1.06 }, {
          yPercent: 5, scale: 1.06, ease: 'none',
          scrollTrigger: { trigger: '#the-story', start: 'top bottom', end: 'bottom top', scrub: 0.55 }
        });
      }

      const solarImg = document.querySelector('#architecture .ff-solar-photo-crop');
      if (solarImg) {
        g.fromTo(solarImg, { yPercent: -4, scale: 1.06 }, {
          yPercent: 4, scale: 1.06, ease: 'none',
          scrollTrigger: { trigger: '#architecture', start: 'top bottom', end: 'bottom top', scrub: 0.6 }
        });
      }

      const closeImg = document.querySelector('.ff-closing-bg img');
      if (closeImg) {
        g.fromTo(closeImg, { yPercent: -5, scale: 1.08 }, {
          yPercent: 5, scale: 1.08, ease: 'none',
          scrollTrigger: { trigger: '.ff-closing-cinematic', start: 'top bottom', end: 'bottom top', scrub: 0.6 }
        });
      }

      const mf = document.getElementById('ff-manifesto');
      if (mf) {
        window.ScrollTrigger.create({
          trigger: mf,
          start: 'top 90%',
          end: 'center 52%',
          scrub: true,
          onUpdate: self => mf.style.setProperty('--sp', self.progress.toFixed(3))
        });
      }

      const mfLines = document.querySelectorAll('.ff-manifesto-line');
      if (mfLines.length) {
        g.fromTo(mfLines, { y: 18, autoAlpha: 0.28 }, {
          y: 0, autoAlpha: 1, stagger: 0.14, duration: 0.65, ease: 'power2.out',
          scrollTrigger: { trigger: '#ff-manifesto', start: 'top 80%', toggleActions: 'play none none reverse' }
        });
      }

      const bentoTiles = document.querySelectorAll('.ff-bento-tile');
      if (bentoTiles.length) {
        g.from(bentoTiles, {
          y: 22, autoAlpha: 0, duration: 0.55, stagger: 0.06, ease: 'power2.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: { trigger: '.ff-bento-grid', start: 'top 86%', once: true }
        });
      }

      ['.ff-story-grid', '.ff-arch-layout', '.ff-science-stage', '.ff-workbench', '.ff-timeline-arc-card', '.ff-signin-shell', '.ff-closing-inner', '.ff-slab-stage'].forEach(sel => {
        const el = document.querySelector(sel);
        if (!el) return;
        g.from(el, {
          y: 16, autoAlpha: 0, duration: 0.55, ease: 'power2.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: { trigger: el, start: 'top 98%', once: true }
        });
      });

      const tbCells = document.querySelectorAll('.ff-tb-cell');
      if (tbCells.length) {
        g.from(tbCells, {
          y: 12, autoAlpha: 0, duration: 0.45, stagger: 0.05, ease: 'power2.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: { trigger: '#live-microgrid', start: 'top 90%', once: true }
        });
      }

      const phoneArc = document.getElementById('ff-mp-arc-fill');
      if (phoneArc && typeof phoneArc.getTotalLength === 'function') {
        const len = phoneArc.getTotalLength();
        phoneArc.style.strokeDasharray = `${len}`;
        phoneArc.style.strokeDashoffset = `${len}`;
        window.ScrollTrigger.create({
          trigger: '#who-its-for',
          start: 'top 78%',
          once: true,
          onEnter: () => g.to(phoneArc, { strokeDashoffset: 0, duration: 1.05, ease: 'power3.out' })
        });
      }
    });
  }

  /* ---------- 6. Fixed Roman Chapter Rail ---------- */
  function initChapterRail() {
    if (window.__ffNewChapterNav) return;
    const rail = document.getElementById('ff-chapter-rail');
    if (!rail) return;
    const links = Array.from(rail.querySelectorAll('a[data-rail-sec]'));
    const darkIds = ['farm-world-journey', 'ff-auto-slab', 'blueprint-system', 'architecture', 'irrigation-sim', 'command-centre', 'ff-manifesto', 'at-a-glance'];

    let ticking = false;
    const updateRail = () => {
      ticking = false;
      const onLanding = document.getElementById('login-page')?.classList.contains('active');
      if (!onLanding) { rail.classList.remove('visible'); return; }
      rail.classList.toggle('visible', window.scrollY > 460);

      let current = links[0]?.dataset.railSec;
      for (const a of links) {
        const sec = document.getElementById(a.dataset.railSec);
        if (sec && sec.getBoundingClientRect().top <= window.innerHeight * 0.42) {
          current = a.dataset.railSec;
        }
      }
      links.forEach(a => a.classList.toggle('active', a.dataset.railSec === current));

      const railRect = rail.getBoundingClientRect();
      const midY = railRect.top + railRect.height / 2;
      let overDark = false;
      darkIds.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          const r = el.getBoundingClientRect();
          if (midY >= r.top && midY <= r.bottom) overDark = true;
        }
      });
      const closing = document.querySelector('.ff-closing-cinematic');
      if (closing) {
        const r = closing.getBoundingClientRect();
        if (midY >= r.top && midY <= r.bottom) overDark = true;
      }
      rail.classList.toggle('on-dark', overDark);
    };

    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(updateRail); }
    }, { passive: true });
    updateRail();
  }

  /* ---------- 7. Interactive Simulated Flow Schematic ---------- */
  const ARCH_MODES = {
    peak: {
      badge: 'Simulated flow', badgeCls: 'badge badge-green',
      pvSpec: '4.0 kW peak', batSub: 'Charging · >20% floor',
      pumpSpec: '1.85 bar · 18m', pumpSub: 'Active · PV direct',
      mainLbl: '100mm PVC · FULL FLOW',
      z1: 'OPEN · 100% cap', z2: 'OPEN · ETc weighted', z3: 'OPEN · Protected',
      zColors: ['#4ea885', '#69a9c7', '#d49a45'], zTextColors: ['#7ed0b0', '#8fc4dd', '#e5b869'],
      durations: { pv: '1.7s', bat: '2.0s', pump: '1.5s', z1: '2.4s', z2: '1.9s', z3: '1.5s' },
      noteTitle: 'Peak Solar Mode · Simulated',
      noteDesc: 'Full 10:00–15:30 daylight runs the 5HP DC pump directly while topping up the 48V LiFePO4 reserve.'
    },
    lowflow: {
      badge: 'Fair-share mode', badgeCls: 'badge badge-amber',
      pvSpec: '1.9 kW partial', batSub: 'Assisting pump bus',
      pumpSpec: '1.25 bar · throttled', pumpSub: 'Balanced · Nash split',
      mainLbl: '100mm PVC · PROPORTIONAL',
      z1: 'THROTTLED · 55%', z2: 'THROTTLED · 55%', z3: 'PROTECTED · 55%',
      zColors: ['#d49a45', '#d49a45', '#4ea885'], zTextColors: ['#e5b869', '#e5b869', '#7ed0b0'],
      durations: { pv: '2.8s', bat: '2.4s', pump: '2.6s', z1: '3.6s', z2: '3.4s', z3: '3.2s' },
      noteTitle: 'Low-Flow Fair Share · Simulated',
      noteDesc: 'Under reduced supply, upstream draw is capped so tail-end rows still receive an equal proportional turn.'
    },
    standby: {
      badge: 'Interlock paused', badgeCls: 'badge badge-neutral',
      pvSpec: '0.3 kW overcast', batSub: 'At 20% floor · Protected',
      pumpSpec: '0.00 bar · paused', pumpSub: 'Auto-rest · Recharge',
      mainLbl: '100mm PVC · STANDBY',
      z1: 'CLOSED · Guard active', z2: 'CLOSED · Guard active', z3: 'CLOSED · Guard active',
      zColors: ['#6e7c71', '#6e7c71', '#6e7c71'], zTextColors: ['#a7b5aa', '#a7b5aa', '#a7b5aa'],
      durations: { pv: '4.5s', bat: '4.5s', pump: '4.5s', z1: '4.5s', z2: '4.5s', z3: '4.5s' },
      noteTitle: 'Battery Protection Guard · Simulated',
      noteDesc: 'Below the 20% LiFePO4 cutoff, heavy pumping pauses automatically so the backup bank avoids deep-discharge wear.'
    }
  };

  const ARCH_NODES = {
    pv: ['PV Array · 4.0 kW peak', 'Converts daylight into 48V DC power inside the 10:00–15:30 peak solar window.'],
    bat: ['LiFePO4 Bank · 48V / 12 kWh', 'Smooths passing clouds and enforces a 20% state-of-charge safety floor.'],
    pump: ['5HP DC Pump · 1.85 bar / 18m', 'Pressurizes the shared 100mm PVC canal mainline without diesel fuel.'],
    etc: ['FAO-56 ETc + Nash Bargaining', 'Combines 5-day rain forecasts, soil moisture, and crop stage into fair turns.'],
    z1: ['Upstream Zone · Head-end', 'Closest to the pump — priority-capped so it cannot drain the entire canal.'],
    z2: ['Midstream Zone · Balanced', 'Receives need-weighted flow calibrated to active crop coefficient (Kc).'],
    z3: ['Tail-End Zone · Protected', 'Farthest plot on the line — safeguarded against hitting 0% during scarcity.']
  };

  window.setArchMode = function (mode) {
    const cfg = ARCH_MODES[mode];
    const root = document.getElementById('ff-arch-interactive');
    if (!cfg || !root) return;
    if (typeof window.playSoftTap === 'function') window.playSoftTap(mode === 'peak' ? 620 : (mode === 'lowflow' ? 500 : 390));
    root.dataset.archMode = mode;
    root.querySelectorAll('.ff-am-btn').forEach(b => b.classList.toggle('active', b.dataset.amode === mode));
    const badge = document.getElementById('ff-arch-mode-badge');
    if (badge) { badge.className = cfg.badgeCls; badge.textContent = cfg.badge; }
    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setTxt('arch-pv-spec', cfg.pvSpec); setTxt('arch-bat-sub', cfg.batSub);
    setTxt('arch-pump-spec', cfg.pumpSpec); setTxt('arch-pump-sub', cfg.pumpSub);
    setTxt('arch-main-lbl', cfg.mainLbl);
    setTxt('arch-z1-state', cfg.z1); setTxt('arch-z2-state', cfg.z2); setTxt('arch-z3-state', cfg.z3);
    setTxt('ff-ai-title', cfg.noteTitle); setTxt('ff-ai-desc', cfg.noteDesc);
    ['z1', 'z2', 'z3'].forEach((k, i) => {
      const dot = document.getElementById(`arch-${k}-dot`);
      const st = document.getElementById(`arch-${k}-state`);
      if (dot) dot.setAttribute('fill', cfg.zColors[i]);
      if (st) st.setAttribute('fill', cfg.zTextColors[i]);
    });
    Object.entries(cfg.durations).forEach(([k, dur]) => {
      const anim = root.querySelector(`.ff-p-${k} animateMotion`);
      if (anim) anim.setAttribute('dur', dur);
    });
  };

  window.inspectArchNode = function (key) {
    const info = ARCH_NODES[key];
    const root = document.getElementById('ff-arch-interactive');
    if (!info || !root) return;
    if (typeof window.playSoftTap === 'function') window.playSoftTap(540);
    root.querySelectorAll('.ff-arch-node').forEach(n => n.classList.toggle('selected', n.dataset.archNode === key));
    const t = document.getElementById('ff-ai-title'); const d = document.getElementById('ff-ai-desc');
    if (t) t.textContent = info[0]; if (d) d.textContent = info[1];
  };

  /* ---------- 8. Solar Arc + Day Bridge + Route Board ---------- */
  const ARC_FRACTIONS = [0.06, 0.28, 0.45, 0.88];
  const ROUTE_STATES = [
    { chip: 'Pre-run moisture scan', z: ['Reading soil & rain', 'Reading soil & rain', 'Reading soil & rain'] },
    { chip: 'Need-weighted solver', z: ['Share capped fairly', 'Demand weighted', 'Tail-end protected'] },
    { chip: 'PV-powered valve run', z: ['Valve open · Solar', 'Valve open · Solar', 'Valve open · Solar'] },
    { chip: 'Evening record closed', z: ['Slip generated', 'Slip generated', 'Slip generated'] }
  ];

  function moveSolarArcTo(idx, instant = false) {
    const path = document.getElementById('ff-solar-arc-path');
    const sun = document.getElementById('ff-solar-arc-sun');
    if (!path || !sun || typeof path.getTotalLength !== 'function') return;
    const len = path.getTotalLength();
    const frac = ARC_FRACTIONS[Math.max(0, Math.min(ARC_FRACTIONS.length - 1, idx))] || 0.1;
    path.style.strokeDasharray = `${len}`;
    if (instant || prefersReduced() || !hasGsap()) {
      const pt = path.getPointAtLength(len * frac);
      sun.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
      path.style.strokeDashoffset = `${(len * (1 - frac)).toFixed(1)}`;
      return;
    }
    const curOffset = parseFloat(path.style.strokeDashoffset || `${len}`);
    const state = { f: Math.max(0, Math.min(1, 1 - curOffset / len)) };
    window.gsap.to(state, {
      f: frac, duration: 0.65, ease: 'power3.out',
      onUpdate: () => {
        const pt = path.getPointAtLength(len * state.f);
        sun.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
        path.style.strokeDashoffset = `${(len * (1 - state.f)).toFixed(1)}`;
      }
    });
  }

  function syncDayBridge(idx) {
    document.querySelectorAll('.ff-day-node[data-db-idx]').forEach(btn => {
      btn.classList.toggle('active', Number(btn.dataset.dbIdx) === Number(idx));
    });
    const rb = document.getElementById('ff-route-board');
    const rs = ROUTE_STATES[idx] || ROUTE_STATES[0];
    if (rb) {
      rb.dataset.routeStep = String(idx);
      const chip = document.getElementById('ff-rb-chip');
      if (chip) chip.textContent = rs.chip;
      ['ff-rb-z1-st', 'ff-rb-z2-st', 'ff-rb-z3-st'].forEach((id, i) => {
        const el = document.getElementById(id); if (el) el.textContent = rs.z[i];
      });
    }
  }

  function wrapTimelineSelector() {
    if (typeof window.selectTimelineStep !== 'function') return;
    const orig = window.selectTimelineStep;
    window.selectTimelineStep = function (idx) {
      orig(idx); moveSolarArcTo(idx, false); syncDayBridge(idx);
      window.dispatchEvent(new CustomEvent('ff:timeline-step', { detail: { idx: Number(idx) || 0 } }));
    };
    moveSolarArcTo(0, true); syncDayBridge(0);
  }

  /* ---------- 9. Showcase Ring Re-Draw & Smooth FAQ Accordion ---------- */
  function wrapShowcaseTab() {
    if (typeof window.switchShowcaseTab !== 'function') return;
    const orig = window.switchShowcaseTab;
    window.switchShowcaseTab = function (tab) {
      orig(tab);
      if (tab === 'farmers' && hasGsap() && !prefersReduced()) {
        const arc = document.getElementById('ff-mp-arc-fill');
        if (arc && typeof arc.getTotalLength === 'function') {
          const len = arc.getTotalLength();
          window.gsap.fromTo(arc, { strokeDasharray: `${len}`, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.85, ease: 'power3.out' });
        }
      }
    };
  }

  function initFaqAccordionMotion() {
    if (prefersReduced()) return;
    document.querySelectorAll('.ff-faq-item').forEach(details => {
      const summary = details.querySelector('summary');
      if (!summary) return;
      let anim = null;
      summary.addEventListener('click', e => {
        e.preventDefault();
        if (anim) anim.cancel();
        if (details.open) {
          const startH = details.offsetHeight;
          const endH = summary.offsetHeight;
          details.style.overflow = 'hidden';
          anim = details.animate([{ height: `${startH}px` }, { height: `${endH}px` }], { duration: 260, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
          anim.onfinish = () => { details.open = false; details.style.height = ''; details.style.overflow = ''; anim = null; };
        } else {
          const startH = summary.offsetHeight;
          details.open = true;
          const endH = details.offsetHeight;
          details.style.overflow = 'hidden';
          anim = details.animate([{ height: `${startH}px` }, { height: `${endH}px` }], { duration: 300, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
          anim.onfinish = () => { details.style.height = ''; details.style.overflow = ''; anim = null; };
        }
      });
    });
  }

  /* ---------- 10. Portal Sparkline Draw-In & Soil Needle Sweep ---------- */
  function animateKpiSparkline() {
    const line = document.querySelector('#dashboard-stats .kpi-spark polyline');
    if (!line || prefersReduced() || typeof line.getTotalLength !== 'function') return;
    const len = line.getTotalLength();
    line.style.strokeDasharray = `${len}`; line.style.strokeDashoffset = `${len}`;
    if (hasGsap()) window.gsap.to(line, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.out' });
    else { line.style.transition = 'stroke-dashoffset 800ms cubic-bezier(0.22, 1, 0.36, 1)'; requestAnimationFrame(() => { line.style.strokeDashoffset = '0'; }); }
  }

  function animateFarmerCockpit() {
    const needle = document.querySelector('#farmer-data-container .soil-needle');
    if (needle && !prefersReduced() && hasGsap()) {
      const target = parseFloat(needle.getAttribute('data-target-deg') || '0');
      window.gsap.fromTo(needle, { attr: { transform: 'rotate(-90 90 86)' } }, { attr: { transform: `rotate(${target.toFixed(1)} 90 86)` }, duration: 0.95, ease: 'power3.out' });
    }
    if (!prefersReduced() && hasGsap()) {
      const cards = document.querySelectorAll('#ftab-overview .fv-card, #ftab-overview .fqa-card');
      if (cards.length) window.gsap.fromTo(cards, { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.48, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity,visibility' });
    }
  }

  const observers = [];
  function observeDynamicPortals() {
    const stats = document.getElementById('dashboard-stats');
    if (stats && 'MutationObserver' in window) { const mo = new MutationObserver(() => animateKpiSparkline()); mo.observe(stats, { childList: true }); observers.push(mo); }
    const farmerHost = document.getElementById('farmer-data-container');
    if (farmerHost && 'MutationObserver' in window) { const mo = new MutationObserver(() => requestAnimationFrame(animateFarmerCockpit)); mo.observe(farmerHost, { childList: true }); observers.push(mo); }
  }

  window.addEventListener('beforeunload', () => {
    if (stCtx) stCtx.revert();
    if (dewRaf) cancelAnimationFrame(dewRaf);
    if (slabRaf) cancelAnimationFrame(slabRaf);
    if (dewIo) dewIo.disconnect();
    if (slabIo) slabIo.disconnect();
    if (lenisTickerCb && hasGsap()) window.gsap.ticker.remove(lenisTickerCb);
    if (lenis) lenis.destroy();
    observers.forEach(o => o.disconnect());
  });

  function bootExperience() {
    registerPlugins();
    initLenis();
    wrapTimelineSelector();
    wrapShowcaseTab();
    initFaqAccordionMotion();
    initHeroDewCanvas();
    initAutoSlab();
    init3DTilt();
    initChapterRail();
    observeDynamicPortals();
    initHeroEntrance();
    initScrollChoreography();
    if (document.fonts && document.fonts.ready && hasScrollTrigger()) {
      document.fonts.ready.then(() => window.ScrollTrigger.refresh());
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootExperience);
  else bootExperience();
})();
