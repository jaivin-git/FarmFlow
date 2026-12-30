/* ==========================================================================
   FARMFLOW — FIELD COMPASS CHAPTER DOCK CONTROLLER (v55)
   - Unified bottom-center navigation dock for desktop, tablet & mobile
   - Prev / Next chapter stepping + upward 2-column chapter drawer
   - Live sync with 3D walkthrough stages (e.g. "3D 5/7") when pinned
   - Single scroll controller via Lenis + clean history pushState/popstate
   ========================================================================== */

(function () {
  'use strict';
  window.__ffNewChapterNav = true;

  const CHAPTERS = [
    { id: 'main-landing-content', num: '01', title: 'Overview', sub: 'Sunlit farm & 3D walkthrough' },
    { id: 'the-story', num: '02', title: 'The Problem', sub: 'Why head-end canals fail' },
    { id: 'blueprint-system', num: '03', title: 'Solar & Water', sub: '7-stage PV to valve blueprint' },
    { id: 'irrigation-sim', num: '04', title: 'Irrigation Network', sub: 'Interactive 6-plot valve map' },
    { id: 'farmers-day', num: '05', title: 'Farmer Experience', sub: 'Field notebook & mobile preview' },
    { id: 'command-centre', num: '06', title: 'Command Centre', sub: 'SCADA telemetry & audit log' },
    { id: 'ecosystem-net', num: '07', title: 'Connected Ecosystem', sub: 'End-to-end signal propagation' },
    { id: 'crop-science', num: '08', title: 'Crop Intelligence', sub: 'Stage-weighted FAO-56 Kc' },
    { id: 'fairness-demo', num: '09', title: 'Fair Distribution', sub: 'Nash split vs first-come' },
    { id: 'how-it-works', num: '10', title: 'How It Works', sub: 'Daily cycle & key benefits' },
    { id: 'auth-card', num: '11', title: 'Get Started', sub: 'FAQ, live portals & closing CTA' }
  ];

  window.__ffChapters = CHAPTERS;
  window.__ffActiveChapter = CHAPTERS[0].id;
  window.__ffActiveChapterIdx = 0;

  const DARK_BAND_IDS = [
    'farm-world-journey', 'ff-auto-slab', 'blueprint-system',
    'architecture', 'irrigation-sim', 'command-centre',
    'ff-manifesto', 'at-a-glance'
  ];

  const wrap = document.getElementById('ff-chapter-dock');
  const backdrop = document.getElementById('ff-dock-backdrop');
  const grid = document.getElementById('ff-dd-grid');
  const numEl = document.getElementById('ff-dock-num');
  const titleEl = document.getElementById('ff-dock-title');
  const subEl = document.getElementById('ff-dock-substage');
  const progEl = document.getElementById('ff-dock-prog-fill');
  const prevBtn = document.getElementById('ff-dock-prev');
  const nextBtn = document.getElementById('ff-dock-next');
  const toggleBtn = document.getElementById('ff-dock-toggle');
  if (!wrap || !grid) return;

  // Populate upward 2-column chapter grid
  const items = CHAPTERS.map((c, idx) => {
    const a = document.createElement('a');
    a.className = 'ff-dd-item';
    a.href = `#${c.id}`;
    a.dataset.chapId = c.id;
    a.innerHTML =
      `<span class="ff-dd-num">${c.num}</span>` +
      `<span class="ff-dd-copy"><strong>${c.title}</strong><small>${c.sub}</small></span>`;
    a.addEventListener('click', e => {
      e.preventDefault();
      window.toggleChapterDock(false);
      window.navigateToChapter(c.id, true);
    });
    a.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        items[(idx + 1) % items.length].focus();
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        items[(idx - 1 + items.length) % items.length].focus();
      } else if (e.key === 'Escape') {
        window.toggleChapterDock(false);
        toggleBtn?.focus();
      }
    });
    grid.appendChild(a);
    return a;
  });

  window.toggleChapterDock = function (force) {
    const open = typeof force === 'boolean' ? force : !wrap.classList.contains('open');
    wrap.classList.toggle('open', open);
    if (backdrop) backdrop.classList.toggle('open', open);
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(open));
    const centerBtn = document.getElementById('ff-dock-center');
    if (centerBtn) centerBtn.setAttribute('aria-expanded', String(open));
  };

  window.stepChapter = function (delta) {
    const nextIdx = Math.max(0, Math.min(CHAPTERS.length - 1, window.__ffActiveChapterIdx + delta));
    window.toggleChapterDock(false);
    window.navigateToChapter(CHAPTERS[nextIdx].id, true);
  };

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && wrap.classList.contains('open')) {
      window.toggleChapterDock(false);
    }
  });

  window.navigateToChapter = function (id, pushHistory = true) {
    const target = document.getElementById(id);
    if (!target) return;
    const landing = document.getElementById('login-page');
    if (landing && !landing.classList.contains('active')) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const topOffset = id === 'main-landing-content'
      ? 0
      : Math.max(0, target.getBoundingClientRect().top + window.scrollY - 64);

    if (typeof window.playSoftTap === 'function') window.playSoftTap(520);

    if (window.__ffLenis && !prefersReduced) {
      window.__ffLenis.scrollTo(topOffset, { duration: 0.9 });
    } else {
      window.scrollTo({ top: topOffset, behavior: prefersReduced ? 'auto' : 'smooth' });
    }

    if (pushHistory && window.location.hash !== `#${id}`) {
      history.pushState({ ffChapter: id }, '', `#${id}`);
    }
    const idx = CHAPTERS.findIndex(c => c.id === id);
    if (idx >= 0) applyActiveChapter(idx);
  };

  function applyActiveChapter(idx) {
    const c = CHAPTERS[idx];
    if (!c) return;
    window.__ffActiveChapter = c.id;
    window.__ffActiveChapterIdx = idx;

    items.forEach((a, i) => {
      const act = i === idx;
      a.classList.toggle('active', act);
      a.classList.toggle('viewed', i < idx);
      if (act) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });

    if (numEl) numEl.textContent = `${c.num}/${CHAPTERS.length}`;
    if (titleEl) titleEl.textContent = c.title;
    if (prevBtn) prevBtn.disabled = idx <= 0;
    if (nextBtn) nextBtn.disabled = idx >= CHAPTERS.length - 1;
  }

  let ticking = false;
  function updateDock() {
    ticking = false;
    const onLanding = document.getElementById('login-page')?.classList.contains('active');
    if (!onLanding) {
      wrap.classList.remove('visible');
      window.toggleChapterDock(false);
      return;
    }

    wrap.classList.toggle('visible', window.scrollY > 220);

    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const prog = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    if (progEl) progEl.style.transform = `scaleX(${prog.toFixed(4)})`;

    // Active chapter detection
    let activeIdx = 0;
    const threshold = window.innerHeight * 0.42;
    CHAPTERS.forEach((c, i) => {
      const sec = document.getElementById(c.id);
      if (sec && sec.getBoundingClientRect().top <= threshold) activeIdx = i;
    });
    if (activeIdx !== window.__ffActiveChapterIdx || !numEl?.textContent) {
      applyActiveChapter(activeIdx);
    }

    // Live 3D walkthrough sub-stage pill so dock never feels frozen on 01/11!
    const wjEl = document.getElementById('farm-world-journey');
    if (subEl && wjEl) {
      const r = wjEl.getBoundingClientRect();
      const inWj = r.top <= 40 && r.bottom >= window.innerHeight * 0.45;
      if (inWj) {
        const tagTxt = document.getElementById('ff-wj-tag')?.textContent || '01';
        const stepMatch = tagTxt.match(/^(\d{2})/);
        subEl.textContent = `3D ${stepMatch ? Number(stepMatch[1]) : 1}/7`;
        subEl.classList.add('show');
      } else {
        subEl.classList.remove('show');
      }
    }

    // Adaptive light/dark surface check right behind the bottom dock
    const probeY = window.innerHeight - 44;
    let overDark = false;
    DARK_BAND_IDS.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (probeY >= r.top && probeY <= r.bottom) overDark = true;
    });
    const closing = document.querySelector('.ff-closing-cinematic');
    if (closing) {
      const r = closing.getBoundingClientRect();
      if (probeY >= r.top && probeY <= r.bottom) overDark = true;
    }
    wrap.classList.toggle('on-dark', overDark);
  }

  window.addEventListener('ff:wj-stage', ev => {
    if (!subEl) return;
    const idx = Number(ev.detail?.idx ?? 0);
    const total = Number(ev.detail?.total ?? 7);
    subEl.textContent = `3D ${idx + 1}/${total}`;
  });

  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(updateDock); }
  }, { passive: true });
  window.addEventListener('resize', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(updateDock); }
  }, { passive: true });

  window.addEventListener('popstate', () => {
    const hash = window.location.hash.replace('#', '');
    if (hash && document.getElementById(hash)) window.navigateToChapter(hash, false);
    else if (!hash) window.navigateToChapter('main-landing-content', false);
  });

  function handleInitialHash() {
    const hash = window.location.hash.replace('#', '');
    if (!hash || !CHAPTERS.some(c => c.id === hash)) return;
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    window.navigateToChapter(hash, false);
  }

  applyActiveChapter(0);
  updateDock();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => setTimeout(handleInitialHash, 120));
  } else {
    setTimeout(handleInitialHash, 250);
  }
})();
