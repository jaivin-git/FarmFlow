/* ==========================================================================
   FARMFLOW — SPATIAL INTERFACE TRANSITIONS & 3D SIM VIEW TOGGLE (v42)
   - Smooth 2D Schematic <-> 3D Isometric Perspective toggle on #irrigation-sim
   - Scrubbed CSS 3D perspective-to-flat reveals for key product interfaces
     (stops completely flat on arrival so text & buttons stay crystal clear!)
   ========================================================================== */

(function () {
  'use strict';

  const prefersReduced = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Interactive 2D / 3D Field Perspective Toggle ---------- */
  window.setSimViewMode = function (mode) {
    const card = document.querySelector('#irrigation-sim .ff-sim-map-card');
    if (!card) return;
    const is3d = mode === '3d';
    card.classList.toggle('is-3d', is3d);
    document.querySelectorAll('#ff-sim-view-toggle .ff-vt-btn').forEach(btn => {
      const act = btn.dataset.vmode === mode;
      btn.classList.toggle('active', act);
      btn.setAttribute('aria-pressed', String(act));
    });
    if (typeof window.playSoftTap === 'function') window.playSoftTap(is3d ? 620 : 480);
  };

  /* ---------- 2. Scrubbed Spatial Perspective-to-Flat Reveals ---------- */
  function initSpatialReveals() {
    if (prefersReduced() || window.innerWidth < 960 || !window.gsap || !window.ScrollTrigger) return;
    const targets = [
      '#ff-auto-slab .ff-slab-card',
      '#farmers-day .ff-paper-desk',
      '#command-centre .ff-cmd-deck',
      '#who-its-for .ff-stab-panel.active'
    ];
    targets.forEach(sel => {
      const el = document.querySelector(sel);
      if (!el) return;
      el.classList.add('ff-spatial-target');
      window.gsap.fromTo(
        el,
        { transformPerspective: 1300, rotateX: 9, y: 26, scale: 0.965 },
        {
          rotateX: 0,
          y: 0,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            end: 'top 46%',
            scrub: 0.55
          }
        }
      );
    });
  }

  function boot() {
    initSpatialReveals();
    // Default the simulator to crisp elevated 3D view on desktop so spatial depth shines immediately
    if (window.innerWidth >= 1024 && !prefersReduced()) {
      window.setSimViewMode('3d');
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
