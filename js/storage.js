// ============================================
// RADIO PLAYER - Storage (LocalStorage per-programma)
// ============================================

import { STORAGE_KEYS, POSITION_MAX_AGE, PROGRAMS } from './config.js';
import { Engine } from './engine.js';

export function savePositionToStorage(programId, dateValue) {
  if (!programId || !dateValue || !Engine.audio.currentTime) return;

  const key = STORAGE_KEYS.positionKey(programId, dateValue);
  const data = {
    position: Engine.position.current,
    timestamp: Date.now(),
    duration: Engine.audio.duration || 0
  };

  localStorage.setItem(key, JSON.stringify(data));
  Engine.position.lastSaved = Engine.position.current;
}

export function loadPositionFromStorage(programId, dateValue) {
  const key = STORAGE_KEYS.positionKey(programId, dateValue);

  try {
    const data = JSON.parse(localStorage.getItem(key));
    if (data && data.position > 30 && (!data.duration || data.position < data.duration - 30)) {
      Engine.position.current = data.position;
      return data.position;
    }
  } catch (e) {
    // ignora
  }

  Engine.position.current = 0;
  return 0;
}

export function removePositionFromStorage(programId, dateValue) {
  localStorage.removeItem(STORAGE_KEYS.positionKey(programId, dateValue));
}

export function cleanOldPositions() {
  const now = Date.now();
  const keysToRemove = [];
  const prefixes = PROGRAMS.map(p => STORAGE_KEYS.positionPrefix(p.id));

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && prefixes.some(pref => key.startsWith(pref))) {
      try {
        const data = JSON.parse(localStorage.getItem(key));
        if (now - data.timestamp > POSITION_MAX_AGE) {
          keysToRemove.push(key);
        }
      } catch (e) {
        keysToRemove.push(key);
      }
    }
  }

  keysToRemove.forEach(k => localStorage.removeItem(k));
}

export function getFavorites(programId) {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.favoritesKey(programId)) || '[]');
}

export function setFavorites(programId, favorites) {
  localStorage.setItem(STORAGE_KEYS.favoritesKey(programId), JSON.stringify(favorites));
}

export function getTheme() {
  return localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
}

export function setTheme(theme) {
  localStorage.setItem(STORAGE_KEYS.THEME, theme);
}

export function getLastProgram() {
  return localStorage.getItem(STORAGE_KEYS.CURRENT_PROGRAM) || null;
}

export function setLastProgram(programId) {
  if (programId) localStorage.setItem(STORAGE_KEYS.CURRENT_PROGRAM, programId);
  else localStorage.removeItem(STORAGE_KEYS.CURRENT_PROGRAM);
}
