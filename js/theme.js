// ============================================
// RADIO PLAYER - Theme (Light/Dark + Accent per-programma)
// ============================================

import { getTheme, setTheme } from './storage.js';
import { elements } from './ui.js';
import { Engine } from './engine.js';

const SUN_SVG = '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>';
const MOON_SVG = '<path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>';

function isDark() {
  return document.documentElement.getAttribute('data-theme') === 'dark';
}

export function applyTheme(t) {
  if (t === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (elements.themeIcon) elements.themeIcon.innerHTML = MOON_SVG;
    if (elements.homeThemeIcon) elements.homeThemeIcon.innerHTML = MOON_SVG;
    elements.themeColorMeta.content = '#000000';
  } else {
    document.documentElement.removeAttribute('data-theme');
    if (elements.themeIcon) elements.themeIcon.innerHTML = SUN_SVG;
    if (elements.homeThemeIcon) elements.homeThemeIcon.innerHTML = SUN_SVG;
    elements.themeColorMeta.content = '#f5f5f7';
  }
  applyAccentFor(Engine.currentProgram);
}

export function applyAccentFor(program) {
  const root = document.documentElement;
  if (!program) {
    root.style.removeProperty('--accent');
    return;
  }
  const dark = isDark();
  root.style.setProperty('--accent', dark ? program.accent.dark : program.accent.light);
}

export function toggleTheme() {
  const newTheme = isDark() ? 'light' : 'dark';
  applyTheme(newTheme);
  setTheme(newTheme);
}

export function initTheme() {
  applyTheme(getTheme());
  elements.themeBtn.addEventListener('click', toggleTheme);
  elements.homeThemeBtn.addEventListener('click', toggleTheme);
}
