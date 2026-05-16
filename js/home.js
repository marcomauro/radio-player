// ============================================
// RADIO PLAYER - Home (Tile View)
// ============================================

import { PROGRAMS } from './config.js';
import { elements, showHomeView, showPlayerView, applyProgramVisuals, clearProgramVisuals, updateNav } from './ui.js';
import { Engine, isPlaying, setIsPlaying } from './engine.js';
import { setLastProgram } from './storage.js';
import { updatePlayer } from './audio.js';
import { updateFav } from './favorites.js';
import { updateMediaSession } from './mediasession.js';
import { applyAccentFor } from './theme.js';
import { clearRecoveryTimers } from './network.js';
import { setSleep } from './sleep.js';

export function initHome() {
  renderTiles();

  elements.tilesContainer.addEventListener('click', function(e) {
    const tile = e.target.closest('.tile');
    if (!tile) return;
    const id = tile.getAttribute('data-program-id');
    const program = PROGRAMS.find(p => p.id === id);
    if (program) enterProgram(program);
  });

  elements.backBtn.addEventListener('click', exitToHome);
}

function renderTiles() {
  let html = '';
  for (const p of PROGRAMS) {
    html +=
      '<button class="tile" data-program-id="' + p.id + '" data-program="' + p.id + '">' +
        '<div class="tile-art" style="background:' + p.artworkGradient + ';">' +
          '<div class="tile-name">' + p.name + '</div>' +
          '<div class="tile-station">' + p.station.toUpperCase() + '</div>' +
        '</div>' +
        '<div class="tile-info">' +
          '<div class="tile-artist">' + p.artist + '</div>' +
          '<div class="tile-cta">' +
            '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>' +
          '</div>' +
        '</div>' +
      '</button>';
  }
  elements.tilesContainer.innerHTML = html;
}

export function enterProgram(program) {
  Engine.currentProgram = program;
  setLastProgram(program.id);
  applyProgramVisuals(program);
  applyAccentFor(program);
  showPlayerView();
  updatePlayer();
  updateNav();
  updateFav();
  updateMediaSession();
}

export function exitToHome() {
  // Pausa e salva posizione
  if (isPlaying || Engine.intent.shouldBePlaying) {
    Engine.position.current = Engine.audio.currentTime || Engine.position.current;
    Engine.intent.shouldBePlaying = false;
    Engine.audio.pause();
    setIsPlaying(false);
  }
  clearRecoveryTimers();
  setSleep(0);
  Engine.audio.removeAttribute('src');
  Engine.audio.load();
  Engine.currentProgram = null;
  setLastProgram(null);
  clearProgramVisuals();
  applyAccentFor(null);
  showHomeView();
}
