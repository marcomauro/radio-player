// ============================================
// RADIO PLAYER - Engine (Stato Globale)
// ============================================

export const Engine = {
  audio: null,
  currentUrl: '',
  currentProgram: null, // oggetto programma attivo; null se siamo nella home

  position: {
    current: 0,
    lastSaved: 0,
    saveInterval: null
  },

  buffer: {
    ahead: 0,
    minHealthy: 10,
    isHealthy: false,
    percent: 0
  },

  network: {
    isOnline: navigator.onLine,
    type: null,
    downlink: null,
    rtt: null,
    saveData: false,
    quality: 100
  },

  recovery: {
    isActive: false,
    startTime: null,
    attempt: 0,
    maxAttempts: 35,
    strategy: 'seek',
    timer: null,
    watchdog: null,
    watchdogTimeout: 20000,
    scheduledAt: null,
    expectedDelay: null,
    lastEventTime: 0,
    lastRecoveryTime: 0,
    minEventInterval: 2000
  },

  intent: {
    shouldBePlaying: false,
    pausedByUser: false,
    pausedBySystem: false
  },

  lifecycle: {
    isVisible: true,
    isActive: true,
    lastActiveTime: Date.now()
  }
};

export let isPlaying = false;
export function setIsPlaying(value) {
  isPlaying = value;
}

export let deferredPrompt = null;
export function setDeferredPrompt(value) {
  deferredPrompt = value;
}
