/**
 * navigation.js — header state, mobile drawer, scroll spy, smooth scrolling,
 * scroll progress and back-to-top.
 */

const HEADER_OFFSET = 72;

/* ------------------------------------------------------------------ */
/* Mobile drawer                                                       */
/* ------------------------------------------------------------------ */

function initDrawer() {
  const btn = document.getElementById('menuBtn');
  const drawer = document.getElementById('mobileMenu');
  const scrim = document.getElementById('scrim');
  if (!btn || !drawer || !scrim) return;

  const links = drawer.querySelectorAll('a');
  let lastFocused = null;

  const focusable = () =>
    Array.from(
      drawer.querySelectorAll('a[href], button:not([disabled])')
    ).filter((el) => el.offsetParent !== null);

  function open() {
    lastFocused = document.activeElement;
    drawer.hidden = false;
    scrim.hidden = false;
    document.body.style.overflow = 'hidden';

    // Force a frame so the transform transition runs.
    requestAnimationFrame(() => {
      drawer.classList.add('is-open');
      scrim.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
      btn.setAttribute('aria-label', 'Close navigation menu');
      const first = focusable()[0];
      if (first) first.focus();
    });

    document.addEventListener('keydown', onKeydown);
  }

  function close({ restoreFocus = true } = {}) {
    drawer.classList.remove('is-open');
    scrim.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Open navigation menu');
    document.body.style.overflow = '';
    document.removeEventListener('keydown', onKeydown);

    window.setTimeout(() => {
      drawer.hidden = true;
      scrim.hidden = true;
    }, 420);

    if (restoreFocus && lastFocused instanceof HTMLElement) lastFocused.focus();
  }

  function onKeydown(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }

    if (event.key !== 'Tab') return;

    // Focus trap
    const items = focusable();
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  btn.addEventListener('click', () => {
    if (btn.getAttribute('aria-expanded') === 'true') close();
    else open();
  });

  scrim.addEventListener('click', () => close());

  links.forEach((link) => {
    link.addEventListener('click', () => close({ restoreFocus: false }));
  });

  // Close if the viewport grows past the drawer breakpoint.
  const mq = window.matchMedia('(min-width: 1081px)');
  const onChange = (event) => {
    if (event.matches && btn.getAttribute('aria-expanded') === 'true') {
      close({ restoreFocus: false });
    }
  };
  if (typeof mq.addEventListener === 'function') mq.addEventListener('change', onChange);
  else mq.addListener(onChange);
}

/* ------------------------------------------------------------------ */
/* Header stuck state + scroll progress                                */
/* ------------------------------------------------------------------ */

function initScrollChrome() {
  const header = document.getElementById('siteHeader');
  const bar = document.getElementById('progressBar');
  const toTop = document.getElementById('toTop');

  let ticking = false;

  function update() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;

    if (header) header.classList.toggle('is-stuck', y > 12);
    if (bar) bar.style.width = max > 0 ? `${Math.min(100, (y / max) * 100)}%` : '0%';
    if (toTop) toTop.classList.toggle('is-visible', y > window.innerHeight * 1.4);

    ticking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );

  window.addEventListener('resize', update, { passive: true });
  update();

  if (toTop) {
    toTop.addEventListener('click', () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      const brand = document.querySelector('.brand');
      if (brand) brand.focus({ preventScroll: true });
    });
  }
}

/* ------------------------------------------------------------------ */
/* Scroll spy                                                          */
/* ------------------------------------------------------------------ */

function initScrollSpy() {
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  if (!sections.length) return;

  const linkMap = new Map();
  document.querySelectorAll('.nav__link').forEach((link) => {
    const id = (link.getAttribute('href') || '').replace('#', '');
    if (id) linkMap.set(id, link);
  });

  let activeId = '';

  function setActive(id) {
    if (id === activeId) return;
    activeId = id;

    linkMap.forEach((link, key) => {
      const isActive = key === id;
      link.classList.toggle('is-active', isActive);
      if (isActive) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      // Pick the entry closest to the top of the viewport that is visible.
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

      if (visible.length) {
        setActive(visible[0].target.id);
        return;
      }

      // Fallback: nearest section above the fold.
      const y = window.scrollY + HEADER_OFFSET + 40;
      let candidate = sections[0].id;
      sections.forEach((section) => {
        if (section.offsetTop <= y) candidate = section.id;
      });
      setActive(candidate);
    },
    {
      rootMargin: `-${HEADER_OFFSET}px 0px -55% 0px`,
      threshold: [0, 0.15, 0.5]
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ------------------------------------------------------------------ */
/* Anchor focus management                                             */
/* ------------------------------------------------------------------ */

function initAnchorFocus() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;

      const target = document.querySelector(hash);
      if (!target) return;

      event.preventDefault();

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const top =
        target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET + 8;

      window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });

      // Move focus for keyboard and screen-reader users without re-scrolling.
      window.setTimeout(() => {
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }, reduce ? 0 : 520);

      if (history.replaceState) history.replaceState(null, '', hash);
    });
  });
}

/* ------------------------------------------------------------------ */
/* Reveal on scroll                                                    */
/* ------------------------------------------------------------------ */

function initReveal() {
  const items = Array.from(document.querySelectorAll('[data-reveal]'));
  if (!items.length) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = Number(el.dataset.revealDelay || 0);
        window.setTimeout(() => el.classList.add('is-in'), delay);
        observer.unobserve(el);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }
  );

  items.forEach((el) => observer.observe(el));
}

export function initNavigation() {
  initDrawer();
  initScrollChrome();
  initScrollSpy();
  initAnchorFocus();
  initReveal();
}
