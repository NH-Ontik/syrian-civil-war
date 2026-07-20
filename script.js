/* ============================================
   SYRIAN CIVIL WAR — GSAP Animations + Interactivity
   ============================================ */

(function () {
  'use strict';

  gsap.registerPlugin(ScrollTrigger);

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function animate(el, props, stProps) {
    if (prefersReducedMotion) {
      gsap.set(el, { opacity: 1, y: 0 });
      return;
    }
    gsap.to(el, { ...props, scrollTrigger: stProps ? { trigger: el, ...stProps } : undefined });
  }

  // ── NAV ──
  function initNav() {
    const nav = document.getElementById('nav');
    const linksEl = document.getElementById('navLinks');
    const toggle = document.getElementById('navToggle');

    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', !expanded);
      linksEl.classList.toggle('nav__links--open');
    });

    linksEl.addEventListener('click', (e) => {
      if (e.target.classList.contains('nav__link')) {
        toggle.setAttribute('aria-expanded', 'false');
        linksEl.classList.remove('nav__links--open');
      }
    });

    NAV_ITEMS.forEach((item) => {
      const btn = document.createElement('button');
      btn.className = 'nav__link';
      btn.textContent = item.label;
      btn.setAttribute('role', 'listitem');
      btn.addEventListener('click', () => {
        document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
      });
      linksEl.appendChild(btn);
    });

    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y > 400) {
        nav.classList.add('nav--visible');
      } else {
        nav.classList.remove('nav--visible');
      }

      // Active state
      const sections = NAV_ITEMS.map((item) => ({
        id: item.id,
        el: document.getElementById(item.id),
      }));

      let current = 'hero';
      for (const s of sections) {
        if (s.el && s.el.getBoundingClientRect().top <= 200) {
          current = s.id;
        }
      }

      linksEl.querySelectorAll('.nav__link').forEach((btn, i) => {
        btn.classList.toggle('nav__link--active', NAV_ITEMS[i].id === current);
      });

      lastScroll = y;
    });
  }

  // ── COUNTDOWN ──
  const WAR_START = new Date('2011-03-15T00:00:00+02:00');
  let countdownInterval = null;

  function computeElapsed(now) {
    let years = now.getFullYear() - WAR_START.getFullYear();
    let months = now.getMonth() - WAR_START.getMonth();
    let days = now.getDate() - WAR_START.getDate();
    let hours = now.getHours() - WAR_START.getHours();
    let mins = now.getMinutes() - WAR_START.getMinutes();
    let secs = now.getSeconds() - WAR_START.getSeconds();

    if (secs < 0) { secs += 60; mins--; }
    if (mins < 0) { mins += 60; hours--; }
    if (hours < 0) { hours += 24; days--; }
    if (days < 0) {
      const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
      days += prevMonth.getDate();
      months--;
    }
    if (months < 0) { months += 12; years--; }

    return { years, months, days, hours, mins, secs };
  }

  function pad(n) { return String(n).padStart(2, '0'); }

  function updateCountdown() {
    const e = computeElapsed(new Date());
    document.getElementById('cdYears').textContent  = pad(e.years);
    document.getElementById('cdMonths').textContent = pad(e.months);
    document.getElementById('cdDays').textContent   = pad(e.days);
    document.getElementById('cdHours').textContent  = pad(e.hours);
    document.getElementById('cdMins').textContent   = pad(e.mins);
    document.getElementById('cdSecs').textContent   = pad(e.secs);
  }

  function startCountdown() {
    updateCountdown();
    countdownInterval = setInterval(updateCountdown, 1000);
  }

  function stopCountdown() {
    if (countdownInterval) { clearInterval(countdownInterval); countdownInterval = null; }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { stopCountdown(); } else { startCountdown(); }
  });

  // ── HERO ──
  function initHero() {
    document.getElementById('heroTagline').textContent = SITE.tagline;

    startCountdown();

    if (prefersReducedMotion) {
      gsap.set(['.hero__img', '.hero__eyebrow', '.hero__title', '.hero__line',
        '.hero__tagline', '.hero__year', '.countdown', '.hero__scroll-hint'], { opacity: 1 });
      gsap.set('.hero__eyebrow', { y: 0 });
      gsap.set('.hero__title', { y: 0 });
      gsap.set('.hero__tagline', { y: 0 });
      gsap.set('.hero__line', { scaleX: 1 });
      return;
    }

    const tl = gsap.timeline({ delay: 0.3 });
    tl.to('.hero__img', { scale: 1, duration: 2, ease: 'power2.out' })
      .to('.hero__eyebrow', { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 0.5)
      .to('.hero__title', { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, 0.7)
      .to('.hero__line', { opacity: 1, scaleX: 1, duration: 0.6, ease: 'power2.out' }, 1)
      .to('.hero__tagline', { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 1.2)
      .to('.hero__year', { opacity: 1, duration: 0.8, ease: 'power2.out' }, 1.4)
      .to('.countdown', { opacity: 1, duration: 0.8, ease: 'power2.out' }, 1.6)
      .to('.hero__scroll-hint', { opacity: 1, duration: 0.8, ease: 'power2.out' }, 1.8);

    gsap.to('.hero__img', {
      yPercent: 20,
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      },
    });
  }

  // ── TIMELINE ──
  function initTimeline() {
    const container = document.getElementById('timelineContainer');

    TIMELINE.forEach((event) => {
      const phaseClass = `timeline__phase--${event.phase}`;

      const el = document.createElement('div');
      el.className = 'timeline__event';
      el.innerHTML = `
        <div class="timeline__phase ${phaseClass}">${event.phase}</div>
        <div class="timeline__year">${event.year}</div>
        <div class="timeline__date">${event.date}</div>
        <h3 class="timeline__title">${event.title}</h3>
        <p class="timeline__desc">${event.description}</p>
        <div class="timeline__significance">${event.significance}</div>
        ${event.image ? `<img class="timeline__image" src="${event.image}" alt="${event.title}" loading="lazy">` : ''}
      `;
      container.appendChild(el);
    });

    gsap.utils.toArray('.timeline__event').forEach((el) => {
      animate(el, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
        { start: 'top 85%', toggleActions: 'play none none none' });
    });
  }

  // ── ACTORS ──
  function initActors() {
    const container = document.getElementById('actorsContainer');

    ACTORS.forEach((actor) => {
      const el = document.createElement('div');
      el.className = 'actor';
      el.innerHTML = `
        <div class="actor__side actor__side--${actor.side}">${actor.side}</div>
        <h3 class="actor__name">${actor.name}</h3>
        <div class="actor__role">${actor.role} — ${actor.affiliation}</div>
        <p class="actor__desc">${actor.description}</p>
        <div class="actor__theory">${actor.theory}</div>
      `;
      container.appendChild(el);
    });

    gsap.utils.toArray('.actor').forEach((el) => {
      animate(el, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
        { start: 'top 85%', toggleActions: 'play none none none' });
    });
  }

  // ── THEORY ──
  function initTheory() {
    const container = document.getElementById('theoryContainer');

    THEORIES.forEach((theory) => {
      const el = document.createElement('div');
      el.className = 'theory__lens';
      el.style.setProperty('--theory-color', theory.color);
      el.innerHTML = `
        <div class="theory__header">
          <span class="theory__icon">${theory.icon}</span>
          <h3 class="theory__name">${theory.name}</h3>
        </div>
        <p class="theory__desc">${theory.description}</p>
        <ul class="theory__points">
          ${theory.keyArguments.map((a) => `<li class="theory__point">${a}</li>`).join('')}
        </ul>
        <blockquote class="theory__quote">"${theory.quote}"</blockquote>
        <div class="theory__scholar">— ${theory.scholar}</div>
      `;
      container.appendChild(el);
    });

    gsap.utils.toArray('.theory__lens').forEach((el) => {
      animate(el, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
        { start: 'top 85%', toggleActions: 'play none none none' });
    });
  }

  // ── DATA ──
  function initData() {
    const container = document.getElementById('dataContainer');

    Object.values(STATS).forEach((stat) => {
      const el = document.createElement('div');
      el.className = 'data__card';
      el.innerHTML = `
        <div class="data__number">${stat.number}</div>
        <div class="data__label">${stat.label}</div>
        <p class="data__detail">${stat.detail}</p>
        <div class="data__source">SOURCE: ${stat.source}</div>
      `;
      container.appendChild(el);
    });

    gsap.utils.toArray('.data__card').forEach((el) => {
      animate(el, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
        { start: 'top 85%', toggleActions: 'play none none none' });
    });
  }

  // ── GALLERY ──
  function initGallery() {
    const container = document.getElementById('galleryContainer');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxCredit = document.getElementById('lightboxCredit');
    const lightboxClose = document.getElementById('lightboxClose');
    let lastFocused = null;

    function openLightbox(item, triggerEl) {
      lastFocused = triggerEl;
      lightboxImg.src = item.src;
      lightboxImg.alt = item.caption;
      lightboxCaption.textContent = item.caption;
      lightboxCredit.textContent = item.credit;
      lightbox.classList.add('lightbox--active');
      document.body.style.overflow = 'hidden';
      lightboxClose.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove('lightbox--active');
      document.body.style.overflow = '';
      if (lastFocused) lastFocused.focus();
    }

    GALLERY.forEach((item) => {
      const el = document.createElement('div');
      el.className = 'gallery__item';
      el.setAttribute('tabindex', '0');
      el.setAttribute('role', 'button');
      el.setAttribute('aria-label', `View: ${item.caption}`);
      el.innerHTML = `
        <img class="gallery__img" src="${item.src}" alt="${item.caption}" loading="lazy">
        <div class="gallery__caption">
          ${item.caption}
          <div class="gallery__credit">${item.credit}</div>
        </div>
      `;
      el.addEventListener('click', () => openLightbox(item, el));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(item, el); }
      });
      container.appendChild(el);
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('lightbox--active')) closeLightbox();
      if (e.key === 'Tab' && lightbox.classList.contains('lightbox--active')) {
        const focusable = [lightboxClose];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    gsap.utils.toArray('.gallery__item').forEach((el) => {
      animate(el, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        { start: 'top 85%', toggleActions: 'play none none none' });
    });
  }

  // ── CONNECTIONS ──
  function initConnections() {
    const container = document.getElementById('connectionsContainer');

    CONNECTIONS.forEach((conn) => {
      const el = document.createElement('div');
      el.className = 'connection';
      el.innerHTML = `
        <h3 class="connection__case">${conn.case}</h3>
        <div class="connection__relation">${conn.relation}</div>
        <div class="connection__themes">
          ${conn.sharedThemes.map((t) => `<span class="connection__theme">${t}</span>`).join('')}
        </div>
        <p class="connection__contrast"><strong>Contrast:</strong> ${conn.contrast}</p>
      `;
      container.appendChild(el);
    });

    gsap.utils.toArray('.connection').forEach((el) => {
      animate(el, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
        { start: 'top 85%', toggleActions: 'play none none none' });
    });
  }

  // ── SECTION HEADERS ──
  function initSectionHeaders() {
    gsap.utils.toArray('.section__header').forEach((header) => {
      if (!prefersReducedMotion) gsap.set(header, { x: -30, opacity: 0 });
      animate(header, { x: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
        { start: 'top 85%', toggleActions: 'play none none none' });
    });
  }

  // ── INIT ──
  function init() {
    initNav();
    initHero();
    initTimeline();
    initActors();
    initTheory();
    initData();
    initGallery();
    initConnections();
    initSectionHeaders();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Hide loader once everything is loaded
  window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) {
      loader.classList.add('loader--hidden');
      loader.addEventListener('transitionend', () => loader.remove());
    }
  });

  // Immediately remove loader for reduced-motion users
  if (prefersReducedMotion) {
    const loader = document.getElementById('loader');
    if (loader) loader.remove();
  }
})();
