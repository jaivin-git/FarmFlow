/* ==========================================================================
   FARMFLOW — 11-CHAPTER NAVIGATION & UNIFIED SCROLL CONTROLLER (v46)
   - Synchronized with Lenis + ScrollTrigger + Single Persistent 3D World
   - Compact/Expanded desktop Waterline rail (>=1024px)
   - Floating pill + bottom sheet (<1024px)
   - Clean History pushState on explicit clicks + popstate/hashchange routing
   - Full keyboard support (ArrowUp/ArrowDown/Enter/Escape)
   ========================================================================== */

(function () {
  'use strict';
  window.__ffNewChapterNav = true;

  const CHAPTERS = [
    { id: 'main-landing-content', num: '01', title: 'Overview', sub: 'Full sunlit farm & live station' },
    { id: 'the-story', num: '02', title: 'The Problem', sub: 'Why head-end canals fail' },
    { id: 'blueprint-system', num: '03', title: 'Solar & Water', sub: '7-stage PV to valve blueprint' },
    { id: 'irrigation-sim', num: '04', title: 'Irrigation Network', sub: 'Interactive 6-plot valve map' },
    { id: 'farmers-day', num: '05', title: 'Farmer Experience', sub: 'Daily field notebook & mobile' },
    { id: 'command-centre', num: '06', title: 'Command Centre', sub: 'SCADA telemetry & audit log' },
    { id: 'ecosystem-net', num: '07', title: 'Connected Ecosystem', sub: 'End-to-end signal flow' },
    { id: 'crop-science', num: '08', title: 'Crop Intelligence', sub: 'Stage-weighted FAO-56 Kc' },
    { id: 'fairness-demo', num: '09', title: 'Fair Distribution', sub: 'Nash split vs first-come' },
    { id: 'how-it-works', num: '10', title: 'How It Works', sub: 'Daily cycle & key benefits' },
    { id: 'auth-card', num: '11', title: 'Get Started', sub: 'FAQ, portals & closing view' }
  ];

  window.__ffChapters = CHAPTERS;
  window.__ffActiveChapter = CHAPTERS[0].id;
  window.__ffActiveChapterIdx = 0;

  const DARK_BAND_IDS = [
    'farm-world-journey', 'ff-auto-slab', 'blueprint-system',
    'architecture', 'irrigation-sim', 'command-centre',
    'ff-manifesto', 'at-a-glance'
  ];

  const rail = document.getElementById('ff-chapter-rail');
  const railFill = document.getElementById('ff-vr-track-fill');
  const railCount = document.getElementById('ff-vr-count');
  const railLabel = document.getElementById('ff-vr-foot-label');
  const mobPill = document.getElementById('ff-mob-chap-pill');
  const mobCount = document.getElementById('ff-mc-num');
  const mobTitle = document.getElementById('ff-mc-title');
  const mobProg = document.getElementById('ff-mc-prog');
  const mobSheet = document.getElementById('ff-mob-chap-sheet');
  const mobBackdrop = document.getElementById('ff-mob-chap-backdrop');

  if (!rail) return;

  const railFoot = rail.querySelector('.ff-vr-foot');

  // Populate desktop rail items above the compact footer badge
  const deskItems = CHAPTERS.map((c, idx) => {
    const a = document.createElement('a');
    a.className = 'ff-vr-item';
    a.href = `#${c.id}`;
    a.dataset.chapId = c.id;
    a.dataset.chapIdx = String(idx);
    a.setAttribute('aria-label', `${c.num} — ${c.title}: ${c.sub}`);
    a.innerHTML =
      `<span class="ff-vr-node" aria-hidden="true"><i class="ff-vr-dot"></i></span>` +
      `<span class="ff-vr-copy">` +
        `<span class="ff-vr-copy-top"><span class="ff-vr-num">${c.num}</span><span class="ff-vr-title">${c.title}</span></span>` +
        `<span class="ff-vr-sub">${c.sub}</span>` +
      `</span>`;
    a.addEventListener('click', e => {
      e.preventDefault();
      window.navigateToChapter(c.id, true);
    });
    a.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        deskItems[(idx + 1) % deskItems.length].focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        deskItems[(idx - 1 + deskItems.length) % deskItems.length].focus();
      } else if (e.key === 'Escape') {
        a.blur();
        rail.classList.remove('expanded');
      }
    });
    if (railFoot) rail.insertBefore(a, railFoot);
    else rail.appendChild(a);
    return a;
  });

  // Populate mobile sheet list
  const mobList = document.getElementById('ff-mcs-grid');
  const mobItems = mobList ? CHAPTERS.map((c, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ff-mcs-btn';
    btn.dataset.chapId = c.id;
    btn.innerHTML =
      `<span><b class="num">${c.num}</b>${c.title}<small>${c.sub}</small></span>` +
      `<span aria-hidden="true" style="color:#8ee0be;font-size:0.78rem">&rarr;</span>`;
    btn.addEventListener('click', () => {
      window.toggleMobileChapterSheet(false);
      window.navigateToChapter(c.id, true);
    });
    mobList.appendChild(btn);
    return btn;
  }) : [];

  // Mobile sheet open/close
  window.toggleMobileChapterSheet = function (force) {
    if (!mobSheet || !mobBackdrop) return;
    const open = typeof force === 'boolean' ? force : !mobSheet.classList.contains('open');
    mobSheet.classList.toggle('open', open);
    mobBackdrop.classList.toggle('open', open);
    if (mobPill) mobPill.setAttribute('aria-expanded', String(open));
  };

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobSheet?.classList.contains('open')) {
      window.toggleMobileChapterSheet(false);
    }
  });

  // Unified Chapter Scroll Navigation (resolves pin-spacer offsets via live DOM + Lenis!)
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
      window.__ffLenis.scrollTo(topOffset, { duration: 0.95 });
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

    deskItems.forEach((a, i) => {
      const active = i === idx;
      a.classList.toggle('active', active);
      a.classList.toggle('viewed', i < idx);
      if (active) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });

    mobItems.forEach((b, i) => {
      b.classList.toggle('active', i === idx);
      if (i === idx) b.setAttribute('aria-current', 'location');
      else b.removeAttribute('aria-current');
    });

    if (railCount) railCount.textContent = `${c.num}/${CHAPTERS.length}`;
    if (railLabel) railLabel.textContent = c.title;
    if (mobCount) mobCount.textContent = `${c.num} / ${CHAPTERS.length}`;
    if (mobTitle) mobTitle.textContent = c.title;
  }

  let ticking = false;
  function updateNav() {
    ticking = false;
    const onLanding = document.getElementById('login-page')?.classList.contains('active');
    if (!onLanding) {
      rail.classList.remove('visible');
      if (mobPill) mobPill.style.display = 'none';
      return;
    }

    rail.classList.toggle('visible', window.scrollY > 260);
    if (mobPill && window.innerWidth < 1024) mobPill.style.display = '';

    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const prog = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    if (railFill) railFill.style.transform = `scaleY(${prog.toFixed(4)})`;
    if (mobProg) mobProg.style.transform = `scaleX(${prog.toFixed(4)})`;

    // Determine active chapter (last chapter whose top crossed 42% viewport line)
    let activeIdx = 0;
    const threshold = window.innerHeight * 0.42;
    CHAPTERS.forEach((c, i) => {
      const sec = document.getElementById(c.id);
      if (sec && sec.getBoundingClientRect().top <= threshold) activeIdx = i;
    });
    if (activeIdx !== window.__ffActiveChapterIdx || !railCount?.textContent) {
      applyActiveChapter(activeIdx);
    }

    // Light vs Dark adaptive contrast check behind vertical rail midpoint
    const midY = window.innerHeight / 2;
    let overDark = false;
    DARK_BAND_IDS.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (midY >= r.top && midY <= r.bottom) overDark = true;
    });
    const closing = document.querySelector('.ff-closing-cinematic');
    if (closing) {
      const r = closing.getBoundingClientRect();
      if (midY >= r.top && midY <= r.bottom) overDark = true;
    }
    rail.classList.toggle('on-dark', overDark);
  }

  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(updateNav); }
  }, { passive: true });
  window.addEventListener('resize', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(updateNav); }
  }, { passive: true });

  // Browser Back / Forward sync
  window.addEventListener('popstate', () => {
    const hash = window.location.hash.replace('#', '');
    if (hash && document.getElementById(hash)) window.navigateToChapter(hash, false);
    else if (!hash) window.navigateToChapter('main-landing-content', false);
  });

  // Direct URL anchor positioning after layout/pin-spacers settle
  function handleInitialHash() {
    const hash = window.location.hash.replace('#', '');
    if (!hash || !CHAPTERS.some(c => c.id === hash)) return;
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    window.navigateToChapter(hash, false);
  }

  applyActiveChapter(0);
  updateNav();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => setTimeout(handleInitialHash, 120));
  } else {
    setTimeout(handleInitialHash, 250);
  }
})();
