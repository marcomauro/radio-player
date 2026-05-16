// ============================================
// RADIO PLAYER - Info
// ============================================

import { APP_VERSION, APP_BUILD_DATE } from './config.js';

export function initInfo() {
  const infoBtn = document.getElementById('homeInfoBtn');
  const infoOverlay = document.getElementById('infoOverlay');
  const appVersion = document.getElementById('appVersion');
  const appBuild = document.getElementById('appBuild');

  if (appVersion) appVersion.textContent = 'Versione ' + APP_VERSION;
  if (appBuild) appBuild.textContent = 'Build: ' + APP_BUILD_DATE;

  if (infoBtn) {
    infoBtn.addEventListener('click', function() {
      infoOverlay.classList.add('show');
    });
  }

  infoOverlay.addEventListener('click', function(e) {
    if (e.target === infoOverlay) {
      infoOverlay.classList.remove('show');
    }
  });
}
