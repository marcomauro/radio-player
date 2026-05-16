// ============================================
// RADIO PLAYER - UI (Gestione Interfaccia)
// ============================================

import { Engine, isPlaying } from './engine.js';
import { formatTime, maxUiDate } from './utils.js';

export let elements = {};

export function initUI() {
  elements = {
    audio: document.getElementById('audio'),
    homeView: document.getElementById('homeView'),
    playerView: document.getElementById('playerView'),
    tilesContainer: document.getElementById('tilesContainer'),
    backBtn: document.getElementById('backBtn'),
    homeInfoBtn: document.getElementById('homeInfoBtn'),
    homeThemeBtn: document.getElementById('homeThemeBtn'),
    homeThemeIcon: document.getElementById('homeThemeIcon'),
    artwork: document.getElementById('artwork'),
    artworkTitle: document.getElementById('artworkTitle'),
    artworkSubtitle: document.getElementById('artworkSubtitle'),
    trackArtist: document.getElementById('trackArtist'),
    datePicker: document.getElementById('datePicker'),
    datePickerBtn: document.getElementById('datePickerBtn'),
    dateDisplay: document.getElementById('dateDisplay'),
    episodeDate: document.getElementById('episodeDate'),
    progressBar: document.getElementById('progressBar'),
    progressFill: document.getElementById('progressFill'),
    bufferBar: document.getElementById('bufferBar'),
    currentTime: document.getElementById('currentTime'),
    remainingTime: document.getElementById('remainingTime'),
    playBtn: document.getElementById('playBtn'),
    playIcon: document.getElementById('playIcon'),
    prevDay: document.getElementById('prevDay'),
    nextDay: document.getElementById('nextDay'),
    prevDayNav: document.getElementById('prevDayNav'),
    nextDayNav: document.getElementById('nextDayNav'),
    skipBack: document.getElementById('skipBack'),
    skipForward: document.getElementById('skipForward'),
    favBtn: document.getElementById('favBtn'),
    sleepBtn: document.getElementById('sleepBtn'),
    sleepIcon: document.getElementById('sleepIcon'),
    sleepCountdown: document.getElementById('sleepCountdown'),
    volumeNavBtn: document.getElementById('volumeNavBtn'),
    volumeIcon: document.getElementById('volumeIcon'),
    themeBtn: document.getElementById('themeBtn'),
    themeIcon: document.getElementById('themeIcon'),
    volumeOverlay: document.getElementById('volumeOverlay'),
    volumeSlider: document.getElementById('volumeSlider'),
    volumeFill: document.getElementById('volumeFill'),
    sleepOverlay: document.getElementById('sleepOverlay'),
    favOverlay: document.getElementById('favOverlay'),
    favList: document.getElementById('favList'),
    menuBtn: document.getElementById('menuBtn'),
    themeColorMeta: document.getElementById('themeColor'),
    installPrompt: document.getElementById('installPrompt'),
    installBtn: document.getElementById('installBtn'),
    installClose: document.getElementById('installClose'),
    segmentControls: document.getElementById('segmentControls')
  };

  Engine.audio = elements.audio;
}

export function showHomeView() {
  elements.homeView.hidden = false;
  elements.playerView.hidden = true;
}

export function showPlayerView() {
  elements.homeView.hidden = true;
  elements.playerView.hidden = false;
}

// Applica i metadata visivi del programma alla view player
export function applyProgramVisuals(program) {
  if (!program) return;
  document.documentElement.setAttribute('data-program', program.id);
  elements.artwork.style.background = program.artworkGradient;
  elements.artworkTitle.textContent = program.name;
  elements.artworkSubtitle.textContent = program.station.toUpperCase();
  elements.trackArtist.textContent = program.artist;
}

export function clearProgramVisuals() {
  document.documentElement.removeAttribute('data-program');
}

export function updatePlayIcon(playing) {
  if (!elements.playIcon) return;

  elements.playIcon.innerHTML = playing
    ? '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>'
    : '<polygon points="6,4 20,12 6,20"/>';
}

export function updateBufferHealth() {
  const audio = Engine.audio;
  const buffered = audio.buffered;
  const currentTime = audio.currentTime;
  const duration = audio.duration;
  let ahead = 0;

  for (let i = 0; i < buffered.length; i++) {
    if (buffered.start(i) <= currentTime && buffered.end(i) > currentTime) {
      ahead = buffered.end(i) - currentTime;
      break;
    }
  }

  Engine.buffer.ahead = ahead;
  Engine.buffer.isHealthy = ahead >= Engine.buffer.minHealthy;

  if (duration > 0) {
    let totalBuffered = 0;
    for (let j = 0; j < buffered.length; j++) {
      totalBuffered += buffered.end(j) - buffered.start(j);
    }
    Engine.buffer.percent = (totalBuffered / duration) * 100;
    elements.bufferBar.style.width = Engine.buffer.percent + '%';
  }
}

let progressDragging = false;
let seekTime = 0;

export function getProgressDragging() {
  return progressDragging;
}

export function initProgressBar() {
  function getProgressPct(e) {
    const r = elements.progressBar.getBoundingClientRect();
    const x = e.touches ? e.touches[0].clientX : e.clientX;
    return Math.max(0, Math.min(1, (x - r.left) / r.width));
  }

  function updateProgressUI(pct) {
    elements.progressFill.style.width = (pct * 100) + '%';
    if (Engine.audio.duration) {
      seekTime = pct * Engine.audio.duration;
      elements.currentTime.textContent = formatTime(seekTime);
      elements.remainingTime.textContent = '-' + formatTime(Engine.audio.duration - seekTime);
    }
  }

  elements.progressBar.addEventListener('mousedown', function(e) {
    progressDragging = true;
    elements.progressBar.classList.add('dragging');
    updateProgressUI(getProgressPct(e));
  });

  elements.progressBar.addEventListener('touchstart', function(e) {
    e.preventDefault();
    progressDragging = true;
    elements.progressBar.classList.add('dragging');
    updateProgressUI(getProgressPct(e));
  }, { passive: false });

  document.addEventListener('mousemove', function(e) {
    if (progressDragging) updateProgressUI(getProgressPct(e));
  });

  document.addEventListener('touchmove', function(e) {
    if (progressDragging) updateProgressUI(getProgressPct(e));
  }, { passive: true });

  document.addEventListener('mouseup', function() {
    if (progressDragging && Engine.audio.duration) {
      Engine.position.current = seekTime;
      Engine.audio.currentTime = seekTime;
    }
    progressDragging = false;
    elements.progressBar.classList.remove('dragging');
  });

  document.addEventListener('touchend', function() {
    if (progressDragging && Engine.audio.duration) {
      Engine.position.current = seekTime;
      Engine.audio.currentTime = seekTime;
    }
    progressDragging = false;
    elements.progressBar.classList.remove('dragging');
  });
}

let volDrag = false;

export function initVolumeControl() {
  function updateVol(e) {
    const r = elements.volumeSlider.getBoundingClientRect();
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
    const pct = Math.max(0, Math.min(1, x / r.width));
    Engine.audio.volume = pct;
    elements.volumeFill.style.width = (pct * 100) + '%';
    updateVolIcon();
  }

  elements.volumeNavBtn.addEventListener('click', function() {
    elements.volumeOverlay.classList.add('show');
  });

  elements.volumeOverlay.addEventListener('click', function(e) {
    if (e.target === elements.volumeOverlay) {
      elements.volumeOverlay.classList.remove('show');
    }
  });

  elements.volumeSlider.addEventListener('mousedown', function(e) {
    volDrag = true;
    updateVol(e);
  });

  elements.volumeSlider.addEventListener('touchstart', function(e) {
    e.preventDefault();
    volDrag = true;
    updateVol(e);
  });

  document.addEventListener('mousemove', function(e) {
    if (volDrag) updateVol(e);
  });

  document.addEventListener('touchmove', function(e) {
    if (volDrag) {
      e.preventDefault();
      updateVol(e);
    }
  }, { passive: false });

  document.addEventListener('mouseup', function() {
    volDrag = false;
  });

  document.addEventListener('touchend', function() {
    volDrag = false;
  });
}

export function updateVolIcon() {
  const v = Engine.audio.volume;

  if (v === 0) {
    elements.volumeIcon.innerHTML = '<path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>';
  } else if (v < 0.5) {
    elements.volumeIcon.innerHTML = '<path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 010 7.07"/>';
  } else {
    elements.volumeIcon.innerHTML = '<path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 010 7.07"/><path d="M19.07 4.93a10 10 0 010 14.14"/>';
  }
}

export function updateNav() {
  if (!Engine.currentProgram) return;
  const max = maxUiDate(Engine.currentProgram);
  const isAtMax = elements.datePicker.value >= max;
  elements.nextDay.disabled = isAtMax;
  elements.nextDayNav.disabled = isAtMax;
}

export function initSegmentControls() {
  const buttons = elements.segmentControls.querySelectorAll('.segment-btn');

  buttons.forEach(btn => {
    btn.addEventListener('click', function() {
      const segment = parseInt(this.dataset.segment);
      const duration = Engine.audio.duration;
      if (!duration) return;

      const seekTo = (segment / 4) * duration;
      Engine.audio.currentTime = seekTo;
      Engine.position.current = seekTo;
      updateActiveSegment(seekTo, duration);
    });
  });
}

export function updateActiveSegment(currentTime, duration) {
  if (!duration) return;
  const buttons = elements.segmentControls.querySelectorAll('.segment-btn');
  const segment = Math.min(3, Math.floor((currentTime / duration) * 4));

  buttons.forEach((btn, i) => {
    btn.classList.toggle('active', i === segment);
  });
}
