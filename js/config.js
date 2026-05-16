// ============================================
// RADIO PLAYER - Config (Programmi e Costanti)
// ============================================

export const APP_VERSION = '1.0.0';
export const APP_BUILD_DATE = '2026-05-16';

export const MEDIA_BASE_URL = 'https://media.capital.it';

// Registro dei programmi disponibili
// - slug: usato sia come cartella che come prefisso del file mp3
// - time: orario di pubblicazione del file (HHMMSS)
// - dateOffsetDays: scarto fra data mostrata in UI e data reale del file.
//   Esempio Extra: l'utente sceglie il 15/05, ma la puntata va in onda
//   alle 00:00 del 16/05, quindi il file vive sotto la data 16/05.
export const PROGRAMS = [
  {
    id: 'bside',
    name: 'B-SIDE',
    artist: 'Alessio Bertallot',
    station: 'Radio Capital',
    slug: 'bertallot',
    time: '220000',
    dateOffsetDays: 0,
    accent: { light: '#007aff', dark: '#0a84ff' },
    artworkGradient: 'linear-gradient(145deg, #1a1a2e 0%, #16213e 50%, #0f0f1a 100%)'
  },
  {
    id: 'vibe',
    name: 'VIBE',
    artist: 'Massimo Oldani',
    station: 'Radio Capital',
    slug: 'vibe',
    time: '200000',
    dateOffsetDays: 0,
    accent: { light: '#ff375f', dark: '#ff6482' },
    artworkGradient: 'linear-gradient(145deg, #4a0e2a 0%, #7a1845 50%, #2a0617 100%)'
  },
  {
    id: 'extra',
    name: 'EXTRA',
    artist: 'Alex Paletta',
    station: 'Radio Capital',
    slug: 'extra',
    time: '000000',
    dateOffsetDays: 1,
    accent: { light: '#30d158', dark: '#32d74b' },
    artworkGradient: 'linear-gradient(145deg, #0e3a1a 0%, #155c2c 50%, #061a0d 100%)'
  }
];

export function getProgram(id) {
  return PROGRAMS.find(p => p.id === id) || null;
}

export const STORAGE_KEYS = {
  THEME: 'radio-theme',
  CURRENT_PROGRAM: 'radio-current-program',
  favoritesKey: (programId) => 'radio-' + programId + '-fav',
  positionKey: (programId, date) => 'radio-' + programId + '-pos-' + date,
  positionPrefix: (programId) => 'radio-' + programId + '-pos-'
};

export const POSITION_MAX_AGE = 30 * 24 * 60 * 60 * 1000;
