/* ==========================================================================
   FARMFLOW EXPERIENCE CHOREOGRAPHY — v34
   GSAP + ScrollTrigger · Interactive Schematic · Route Board · FAQ Motion
   ========================================================================== */

(function () {
  'use strict';

  const prefersReduced = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function hasGsap() {
    return typeof window.gsap !== 'undefined';
  }

  function hasScrollTrigger() {
    return hasGsap() && typeof window.ScrollTrigger !== 'undefined';
  }

  function registerPlugins() {
    if (hasScrollTrigger()) {
      window.gsap.registerPlugin(window.ScrollTrigger);
    }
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
    tl.from('.ff-hero-eyebrow', { y: 12, autoAlpha: 0, duration: 0.45 }, 0.08)
      .from('.ff-hero-cin-title .ff-line-mask > span', { y: 24, autoAlpha: 0, duration: 0.62, stagger: 0.09 }, 0.14)
      .from('.ff-hero-lead', { y: 12, autoAlpha: 0, duration: 0.46 }, 0.34)
      .from('.ff-hero-ctas > *', { y: 10, autoAlpha: 0, duration: 0.42, stagger: 0.08 }, 0.4)
      .from('.ff-hero-hud', { y: 20, autoAlpha: 0, scale: 0.96, duration: 0.58 }, 0.24)
      .from('.ff-solix-notch > div', { y: 10, autoAlpha: 0, duration: 0.4, stagger: 0.06, clearProps: 'transform,opacity,visibility' }, 0.44);
  }

  /* ---------- 2. ScrollTrigger Parallax & Editorial Reveals ---------- */
  let stCtx = null;

  function initScrollChoreography() {
    if (!hasScrollTrigger() || prefersReduced()) return;
    if (stCtx) stCtx.revert();

    stCtx = window.gsap.context(() => {
      const g = window.gsap;

      // Hero background parallax
      const heroBg = document.getElementById('ff-hero-parallax-img');
      if (heroBg) {
        g.to(heroBg, {
          yPercent: 12,
          scale: 1.09,
          ease: 'none',
          scrollTrigger: {
            trigger: '.ff-hero-cinematic',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5
          }
        });
      }

      // Story aerial photo subtle parallax
      const storyImg = document.getElementById('ff-story-parallax-img');
      if (storyImg) {
        g.fromTo(
          storyImg,
          { yPercent: -5, scale: 1.06 },
          {
            yPercent: 5,
            scale: 1.06,
            ease: 'none',
            scrollTrigger: {
              trigger: '#the-story',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.55
            }
          }
        );
      }

      // Architecture solar array parallax
      const solarImg = document.querySelector('#architecture .ff-solar-photo-crop');
      if (solarImg) {
        g.fromTo(
          solarImg,
          { yPercent: -4, scale: 1.06 },
          {
            yPercent: 4,
            scale: 1.06,
            ease: 'none',
            scrollTrigger: {
              trigger: '#architecture',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6
            }
          }
        );
      }

      // Closing twilight banner subtle depth scrub
      const closeImg = document.querySelector('.ff-closing-bg img');
      if (closeImg) {
        g.fromTo(
          closeImg,
          { yPercent: -5, scale: 1.08 },
          {
            yPercent: 5,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: {
              trigger: '.ff-closing-cinematic',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6
            }
          }
        );
      }

      // Manifesto progressive illumination
      const mfLines = document.querySelectorAll('.ff-manifesto-line');
      if (mfLines.length) {
        g.fromTo(
          mfLines,
          { y: 18, autoAlpha: 0.28 },
          {
            y: 0,
            autoAlpha: 1,
            stagger: 0.14,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '#ff-manifesto',
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }

      // Bento tiles staggered wave
      const bentoTiles = document.querySelectorAll('.ff-bento-tile');
      if (bentoTiles.length) {
        g.from(bentoTiles, {
          y: 22,
          autoAlpha: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: '.ff-bento-grid',
            start: 'top 86%',
            once: true
          }
        });
      }

      // Section stages
      const stages = [
        '.ff-story-grid',
        '.ff-arch-layout',
        '.ff-science-stage',
        '.ff-workbench',
        '.ff-timeline-arc-card',
        '.ff-signin-shell',
        '.ff-closing-inner'
      ];
      stages.forEach(sel => {
        const el = document.querySelector(sel);
        if (!el) return;
        g.from(el, {
          y: 16,
          autoAlpha: 0,
          duration: 0.55,
          ease: 'power2.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: el,
            start: 'top 98%',
            once: true
          }
        });
      });

      // Telemetry bar items crisp reveal
      const tbCells = document.querySelectorAll('.ff-tb-cell');
      if (tbCells.length) {
        g.from(tbCells, {
          y: 12,
          autoAlpha: 0,
          duration: 0.45,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: '#live-microgrid',
            start: 'top 90%',
            once: true
          }
        });
      }

      // Farmer phone mockup moisture arc draw-in when scrolled into view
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

  /* ---------- 3. Interactive Simulated Flow Schematic ---------- */
  const ARCH_MODES = {
    peak: {
      badge: 'Simulated flow',
      badgeCls: 'badge badge-green',
      pvSpec: '4.0 kW peak',
      batSub: 'Charging · >20% floor',
      pumpSpec: '1.85 bar · 18m',
      pumpSub: 'Active · PV direct',
      mainLbl: '100mm PVC · FULL FLOW',
      z1: 'OPEN · 100% cap',
      z2: 'OPEN · ETc weighted',
      z3: 'OPEN · Protected',
      zColors: ['#4ea885', '#69a9c7', '#d49a45'],
      zTextColors: ['#7ed0b0', '#8fc4dd', '#e5b869'],
      durations: { pv: '1.7s', bat: '2.0s', pump: '1.5s', z1: '2.4s', z2: '1.9s', z3: '1.5s' },
      noteTitle: 'Peak Solar Mode · Simulated',
      noteDesc: 'Full 10:00–15:30 daylight runs the 5HP DC pump directly while topping up the 48V LiFePO4 reserve.'
    },
    lowflow: {
      badge: 'Fair-share mode',
      badgeCls: 'badge badge-amber',
      pvSpec: '1.9 kW partial',
      batSub: 'Assisting pump bus',
      pumpSpec: '1.25 bar · throttled',
      pumpSub: 'Balanced · Nash split',
      mainLbl: '100mm PVC · PROPORTIONAL',
      z1: 'THROTTLED · 55%',
      z2: 'THROTTLED · 55%',
      z3: 'PROTECTED · 55%',
      zColors: ['#d49a45', '#d49a45', '#4ea885'],
      zTextColors: ['#e5b869', '#e5b869', '#7ed0b0'],
      durations: { pv: '2.8s', bat: '2.4s', pump: '2.6s', z1: '3.6s', z2: '3.4s', z3: '3.2s' },
      noteTitle: 'Low-Flow Fair Share · Simulated',
      noteDesc: 'Under reduced supply, upstream draw is capped so tail-end rows still receive an equal proportional turn.'
    },
    standby: {
      badge: 'Interlock paused',
      badgeCls: 'badge badge-neutral',
      pvSpec: '0.3 kW overcast',
      batSub: 'At 20% floor · Protected',
      pumpSpec: '0.00 bar · paused',
      pumpSub: 'Auto-rest · Recharge',
      mainLbl: '100mm PVC · STANDBY',
      z1: 'CLOSED · Guard active',
      z2: 'CLOSED · Guard active',
      z3: 'CLOSED · Guard active',
      zColors: ['#6e7c71', '#6e7c71', '#6e7c71'],
      zTextColors: ['#a7b5aa', '#a7b5aa', '#a7b5aa'],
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
    setTxt('arch-pv-spec', cfg.pvSpec);
    setTxt('arch-bat-sub', cfg.batSub);
    setTxt('arch-pump-spec', cfg.pumpSpec);
    setTxt('arch-pump-sub', cfg.pumpSub);
    setTxt('arch-main-lbl', cfg.mainLbl);
    setTxt('arch-z1-state', cfg.z1);
    setTxt('arch-z2-state', cfg.z2);
    setTxt('arch-z3-state', cfg.z3);
    setTxt('ff-ai-title', cfg.noteTitle);
    setTxt('ff-ai-desc', cfg.noteDesc);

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
    const t = document.getElementById('ff-ai-title');
    const d = document.getElementById('ff-ai-desc');
    if (t) t.textContent = info[0];
    if (d) d.textContent = info[1];
  };

  /* ---------- 4. Solar Arc Bézier Sun Glide + Day Bridge + Route Board ---------- */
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
    const curFrac = Math.max(0, Math.min(1, 1 - curOffset / len));
    const state = { f: curFrac };

    window.gsap.to(state, {
      f: frac,
      duration: 0.65,
      ease: 'power3.out',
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
        const el = document.getElementById(id);
        if (el) el.textContent = rs.z[i];
      });
    }
  }

  function wrapTimelineSelector() {
    if (typeof window.selectTimelineStep !== 'function') return;
    const orig = window.selectTimelineStep;
    window.selectTimelineStep = function (idx) {
      orig(idx);
      moveSolarArcTo(idx, false);
      syncDayBridge(idx);
    };
    moveSolarArcTo(0, true);
    syncDayBridge(0);
  }

  /* ---------- 5. Showcase Tab Ring Re-Draw ---------- */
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

  /* ---------- 6. Smooth FAQ Accordion Motion ---------- */
  function initFaqAccordionMotion() {
    if (prefersReduced()) return;
    document.querySelectorAll('.ff-faq-item').forEach(details => {
      const summary = details.querySelector('summary');
      const body = details.querySelector('p');
      if (!summary || !body) return;
      let anim = null;

      summary.addEventListener('click', e => {
        e.preventDefault();
        if (anim) anim.cancel();
        if (details.open) {
          const startH = details.offsetHeight;
          const endH = summary.offsetHeight;
          details.style.overflow = 'hidden';
          anim = details.animate(
            [{ height: `${startH}px` }, { height: `${endH}px` }],
            { duration: 260, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
          );
          anim.onfinish = () => {
            details.open = false;
            details.style.height = '';
            details.style.overflow = '';
            anim = null;
          };
        } else {
          const startH = summary.offsetHeight;
          details.open = true;
          const endH = details.offsetHeight;
          details.style.overflow = 'hidden';
          anim = details.animate(
            [{ height: `${startH}px` }, { height: `${endH}px` }],
            { duration: 300, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
          );
          anim.onfinish = () => {
            details.style.height = '';
            details.style.overflow = '';
            anim = null;
          };
        }
      });
    });
  }

  /* ---------- 7. Sparkline Draw-In & Soil Needle Sweep ---------- */
  function animateKpiSparkline() {
    const line = document.querySelector('#dashboard-stats .kpi-spark polyline');
    if (!line || prefersReduced() || typeof line.getTotalLength !== 'function') return;
    const len = line.getTotalLength();
    line.style.strokeDasharray = `${len}`;
    line.style.strokeDashoffset = `${len}`;
    if (hasGsap()) {
      window.gsap.to(line, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.out' });
    } else {
      line.style.transition = 'stroke-dashoffset 800ms cubic-bezier(0.22, 1, 0.36, 1)';
      requestAnimationFrame(() => {
        line.style.strokeDashoffset = '0';
      });
    }
  }

  function animateFarmerCockpit() {
    const needle = document.querySelector('#farmer-data-container .soil-needle');
    if (needle && !prefersReduced() && hasGsap()) {
      const target = parseFloat(needle.getAttribute('data-target-deg') || '0');
      window.gsap.fromTo(
        needle,
        { attr: { transform: 'rotate(-90 90 86)' } },
        { attr: { transform: `rotate(${target.toFixed(1)} 90 86)` }, duration: 0.95, ease: 'power3.out' }
      );
    }
    if (!prefersReduced() && hasGsap()) {
      const cards = document.querySelectorAll('#ftab-overview .fv-card, #ftab-overview .fqa-card');
      if (cards.length) {
        window.gsap.fromTo(
          cards,
          { y: 14, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.48, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }
        );
      }
    }
  }

  const observers = [];
  function observeDynamicPortals() {
    const stats = document.getElementById('dashboard-stats');
    if (stats && 'MutationObserver' in window) {
      const mo = new MutationObserver(() => animateKpiSparkline());
      mo.observe(stats, { childList: true });
      observers.push(mo);
    }
    const farmerHost = document.getElementById('farmer-data-container');
    if (farmerHost && 'MutationObserver' in window) {
      const mo = new MutationObserver(() => requestAnimationFrame(animateFarmerCockpit));
      mo.observe(farmerHost, { childList: true });
      observers.push(mo);
    }
  }

  window.addEventListener('beforeunload', () => {
    if (stCtx) stCtx.revert();
    observers.forEach(o => o.disconnect());
  });

  /* ---------- 8. Bootstrap ---------- */
  function bootExperience() {
    registerPlugins();
    wrapTimelineSelector();
    wrapShowcaseTab();
    initFaqAccordionMotion();
    observeDynamicPortals();
    initHeroEntrance();
    initScrollChoreography();

    if (document.fonts && document.fonts.ready && hasScrollTrigger()) {
      document.fonts.ready.then(() => window.ScrollTrigger.refresh());
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootExperience);
  } else {
    bootExperience();
  }
})();
