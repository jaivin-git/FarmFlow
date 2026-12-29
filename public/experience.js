/* ==========================================================================
   FARMFLOW EXPERIENCE CHOREOGRAPHY — v29
   GSAP + ScrollTrigger 60fps animations · Solar Arc · Sparkline draw-in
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

  /* ---------- 1. Hero Layered Entrance ---------- */
  function initHeroEntrance() {
    if (!hasGsap() || prefersReduced()) return;
    const hero = document.querySelector('.ff-hero-cinematic');
    if (!hero) return;

    const tl = window.gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.ff-hero-eyebrow', { y: 12, autoAlpha: 0, duration: 0.45 })
      .from('.ff-hero-cin-title .ff-line-mask > span', { y: 20, autoAlpha: 0, duration: 0.6, stagger: 0.08 }, '-=0.25')
      .from('.ff-hero-lead', { y: 12, autoAlpha: 0, duration: 0.45 }, '-=0.3')
      .from('.ff-hero-ctas > *', { y: 10, autoAlpha: 0, duration: 0.4, stagger: 0.08 }, '-=0.28')
      .from('.ff-hero-hud', { y: 22, autoAlpha: 0, scale: 0.96, duration: 0.6 }, '-=0.45');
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

      // Story photo subtle parallax
      const storyImg = document.getElementById('ff-story-parallax-img');
      if (storyImg) {
        g.fromTo(
          storyImg,
          { yPercent: -5, scale: 1.05 },
          {
            yPercent: 5,
            scale: 1.05,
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
              start: 'top 78%',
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
            start: 'top 82%',
            once: true
          }
        });
      }

      // Section heads & interactive stages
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
            start: 'top 88%',
            once: true
          }
        });
      }
    });
  }

  /* ---------- 3. Solar Arc Bézier Sun Glide ---------- */
  const ARC_FRACTIONS = [0.06, 0.28, 0.45, 0.88];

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

  /* ---------- 4. Sparkline Draw-In & Soil Needle Sweep ---------- */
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

  function observeDynamicPortals() {
    const stats = document.getElementById('dashboard-stats');
    if (stats && 'MutationObserver' in window) {
      const mo = new MutationObserver(() => animateKpiSparkline());
      mo.observe(stats, { childList: true });
    }

    const farmerHost = document.getElementById('farmer-data-container');
    if (farmerHost && 'MutationObserver' in window) {
      const mo = new MutationObserver(() => {
        requestAnimationFrame(animateFarmerCockpit);
      });
      mo.observe(farmerHost, { childList: true });
    }
  }

  /* ---------- 5. Bootstrap ---------- */
  function bootExperience() {
    registerPlugins();
    wrapTimelineSelector();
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
