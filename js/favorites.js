// ============================================
// RADIO PLAYER - Favorites (per-programma)
// ============================================

import { getFavorites, setFavorites } from './storage.js';
import { formatDate } from './utils.js';
import { elements, updateNav } from './ui.js';
import { Engine } from './engine.js';
import { updatePlayer } from './audio.js';
import { updateMediaSession } from './mediasession.js';

function currentProgramId() {
  return Engine.currentProgram ? Engine.currentProgram.id : null;
}

export function initFavorites() {
  elements.favBtn.addEventListener('click', function() {
    const pid = currentProgramId();
    if (!pid) return;

    const d = elements.datePicker.value;
    const favs = getFavorites(pid);
    const idx = favs.indexOf(d);

    if (idx > -1) favs.splice(idx, 1);
    else favs.unshift(d);

    setFavorites(pid, favs);
    updateFav();
  });

  elements.menuBtn.addEventListener('click', function() {
    renderFavList();
    elements.favOverlay.classList.add('show');
  });

  elements.favOverlay.addEventListener('click', function(e) {
    if (e.target === elements.favOverlay) {
      elements.favOverlay.classList.remove('show');
    }
  });
}

export function updateFav() {
  const pid = currentProgramId();
  if (!pid) {
    elements.favBtn.classList.remove('active');
    return;
  }
  const favs = getFavorites(pid);
  elements.favBtn.classList.toggle('active', favs.indexOf(elements.datePicker.value) > -1);
}

export function renderFavList() {
  const pid = currentProgramId();
  if (!pid) {
    elements.favList.innerHTML = '<div class="favorites-empty">Nessun programma selezionato</div>';
    return;
  }

  const favs = getFavorites(pid);

  if (favs.length === 0) {
    elements.favList.innerHTML = '<div class="favorites-empty">Nessun preferito salvato</div>';
    return;
  }

  let h = '';
  for (let i = 0; i < favs.length; i++) {
    const d = favs[i];
    h += '<div class="fav-item" data-date="' + d + '">' +
         '<span>' + formatDate(d) + '</span>' +
         '<button class="fav-item-del" data-date="' + d + '">' +
         '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
         '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>' +
         '</svg></button></div>';
  }

  elements.favList.innerHTML = h;

  elements.favList.querySelectorAll('.fav-item').forEach(function(item) {
    item.addEventListener('click', function(e) {
      if (!e.target.closest('.fav-item-del')) {
        elements.datePicker.value = item.getAttribute('data-date');
        updatePlayer();
        updateNav();
        updateFav();
        updateMediaSession();
        elements.favOverlay.classList.remove('show');
      }
    });
  });

  elements.favList.querySelectorAll('.fav-item-del').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      const d = btn.getAttribute('data-date');
      const favs2 = getFavorites(pid);
      const idx = favs2.indexOf(d);
      if (idx > -1) favs2.splice(idx, 1);
      setFavorites(pid, favs2);
      updateFav();
      renderFavList();
    });
  });
}
