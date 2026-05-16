// ============================================
// RADIO PLAYER - Utils
// ============================================

import { MEDIA_BASE_URL } from './config.js';

export function formatTime(s) {
  if (isNaN(s) || s < 0) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return m + ':' + (sec < 10 ? '0' : '') + sec;
}

export function formatDate(d) {
  const p = d.split('-');
  return p[2] + '/' + p[1] + '/' + p[0];
}

function pad2(n) { return (n < 10 ? '0' : '') + n; }

// Data reale del file dopo aver applicato l'offset di programma.
// Esempio Extra (offset 1): UI 15/05 → file 16/05.
export function shiftedDate(uiDateStr, offsetDays) {
  const p = uiDateStr.split('-');
  const d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]));
  d.setUTCDate(d.getUTCDate() + (offsetDays || 0));
  return d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate());
}

export function buildUrl(program, uiDateStr) {
  const real = shiftedDate(uiDateStr, program.dateOffsetDays);
  const p = real.split('-');
  return MEDIA_BASE_URL + '/' + p[0] + '/' + p[1] + '/' + p[2] +
         '/episodes/' + program.slug + '/' +
         program.slug + '_' + p[0] + p[1] + p[2] + '_' + program.time + '.mp3';
}

// Data massima selezionabile in UI per il programma (= oggi - offset)
export function maxUiDate(program) {
  const today = new Date();
  today.setDate(today.getDate() - (program.dateOffsetDays || 0));
  return today.getFullYear() + '-' + pad2(today.getMonth() + 1) + '-' + pad2(today.getDate());
}
