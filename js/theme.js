/**
 * theme.js — light / dark theme with system detection and persistence.
 *
 * The initial attribute is set by an inline script in <head> so no wrong-theme
 * flash occurs before paint. This module owns the toggle and keeps the
 * control's accessible state in sync.
 */

const STORAGE_KEY = 'aa-theme';
const root = document.documentElement;
const media = window.matchMedia('(prefers-color-scheme: dark)');

let toggleEl = null;
let current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';

/** Reads the user's stored preference, if any. */
function storedPreference() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

/** Persists a preference. Fails silently in private-browsing modes. */
function persist(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* storage unavailable — theme still applies for this session */
  }
}

/** Applies a theme and updates all dependent UI. */
function apply(theme, { save = true } = {}) {
  current = theme;
  root.setAttribute('data-theme', theme);

  if (save) persist(theme);

  if (toggleEl) {
    const isDark = theme === 'dark';
    toggleEl.setAttribute('aria-pressed', String(isDark));
    toggleEl.setAttribute(
      'aria-label',
      isDark ? 'Switch to light theme' : 'Switch to dark theme'
    );
  }

  const meta = document.querySelector('meta[name="theme-color"]:not([media])');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#0C0D0F' : '#FBFAF7');

  document.dispatchEvent(
    new CustomEvent('themechange', { detail: { theme } })
  );
}

export function initTheme() {
  toggleEl = document.getElementById('themeToggle');

  if (toggleEl) {
    // Correct any mismatch between the pre-paint guess and the real preference.
    toggleEl.setAttribute('aria-pressed', String(current === 'dark'));
    toggleEl.setAttribute(
      'aria-label',
      current === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
    );

    toggleEl.addEventListener('click', () => {
      apply(current === 'dark' ? 'light' : 'dark');
    });
  }

  // Follow the OS only while the user has not made an explicit choice.
  const onSystemChange = (event) => {
    if (storedPreference()) return;
    apply(event.matches ? 'dark' : 'light', { save: false });
  };

  if (typeof media.addEventListener === 'function') {
    media.addEventListener('change', onSystemChange);
  } else if (typeof media.addListener === 'function') {
    media.addListener(onSystemChange); // Safari < 14
  }

  // Keep multiple open tabs in agreement.
  window.addEventListener('storage', (event) => {
    if (event.key !== STORAGE_KEY) return;
    const next = event.newValue === 'dark' ? 'dark' : 'light';
    if (next !== current) apply(next, { save: false });
  });
}

export function getTheme() {
  return current;
}
