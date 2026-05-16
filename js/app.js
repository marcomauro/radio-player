// ============================================
// RADIO PLAYER - App (Bootstrap)
// ============================================

import { initUI, elements, initProgressBar, initVolumeControl, updateVolIcon, initSegmentControls, showHomeView } from './ui.js';
import { initNetworkMonitoring } from './network.js';
import { initPositionTracking, initLifecycleManagement, initAudioEvents, initPlayerControls } from './audio.js';
import { initTheme } from './theme.js';
import { initFavorites } from './favorites.js';
import { initSleep } from './sleep.js';
import { initMediaSession } from './mediasession.js';
import { initInstall, registerServiceWorker } from './install.js';
import { initInfo } from './info.js';
import { initToast } from './toast.js';
import { initHome } from './home.js';
import { cleanOldPositions } from './storage.js';

function init() {
  initUI();
  showHomeView();

  initNetworkMonitoring();
  initPositionTracking();
  initLifecycleManagement();
  initAudioEvents();
  initPlayerControls();
  initProgressBar();
  initSegmentControls();
  initVolumeControl();
  initTheme();
  initFavorites();
  initSleep();
  initMediaSession();
  initInstall();
  initInfo();
  initToast();
  initHome();

  updateVolIcon();
  elements.volumeFill.style.width = (elements.audio.volume * 100) + '%';

  cleanOldPositions();

  registerServiceWorker();
}

init();
