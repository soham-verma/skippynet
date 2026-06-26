/**
 * SkippyNet — Netflix skip content script
 * https://sohamverma.com/skippynet
 *
 * Compatible with Chrome MV3 and Firefox MV3 (109+).
 * No data is collected. No network requests are made.
 */

'use strict';

// ── Selectors ────────────────────────────────────────────────────────
// Multiple selectors per action so we survive Netflix DOM updates.
const SELECTORS = {
  skipIntro: [
    '[data-uia="player-skip-intro"]',
    '[data-uia="player-skip-content"]',
    '.watch-video--skip-content button',
  ],
  skipRecap: [
    '[data-uia="player-skip-recap"]',
  ],
  skipOutro: [
    '[data-uia="player-skip-outro"]',
    '[data-uia="player-skip-credits"]',
  ],
  nextEpisode: [
    '[data-uia="next-episode-seamless-button-drape"] button',
    '[data-uia="next-episode-seamless-button"]',
    '.watch-video--next-episode-seamless-button button',
  ],
  stillWatching: [
    '[data-uia="player-still-watching-continue-button"]',
    '[data-uia="player-are-you-still-there-continue-button"]',
  ],
};

const DEFAULTS = {
  skipIntro:     true,
  skipRecap:     true,
  skipOutro:     true,
  nextEpisode:   true,
  stillWatching: true,
};

// ── State ────────────────────────────────────────────────────────────
let settings    = { ...DEFAULTS };
let observer    = null;
let checkTimer  = null;   // throttle handle

// ── Storage API shim (Chrome / Firefox) ──────────────────────────────
function storageAPI() {
  return (typeof browser !== 'undefined' ? browser : chrome).storage.sync;
}

// ── Helpers ──────────────────────────────────────────────────────────
function visibleElement(selectors) {
  for (const sel of selectors) {
    try {
      const el = document.querySelector(sel);
      // offsetParent is null for hidden elements
      if (el && el.offsetParent !== null) return el;
    } catch (_) { /* bad selector — skip */ }
  }
  return null;
}

function tryClick(selectors, label) {
  try {
    const el = visibleElement(selectors);
    if (el) {
      el.click();
      return true;
    }
  } catch (_) { /* DOM may be mid-update */ }
  return false;
}

// ── Main check (throttled) ────────────────────────────────────────────
function scheduleCheck() {
  if (checkTimer !== null) return;          // already scheduled
  checkTimer = setTimeout(() => {
    checkTimer = null;
    runCheck();
  }, 120);                                  // max ~8 checks/sec
}

function runCheck() {
  if (settings.skipIntro)     tryClick(SELECTORS.skipIntro,     'Skip Intro');
  if (settings.skipRecap)     tryClick(SELECTORS.skipRecap,     'Skip Recap');
  if (settings.skipOutro)     tryClick(SELECTORS.skipOutro,     'Skip Outro/Credits');
  if (settings.nextEpisode)   tryClick(SELECTORS.nextEpisode,   'Next Episode');
  if (settings.stillWatching) tryClick(SELECTORS.stillWatching, 'Still Watching');
}

// ── MutationObserver ──────────────────────────────────────────────────
function startObserver() {
  if (observer) return;

  runCheck(); // immediate pass

  observer = new MutationObserver(scheduleCheck);

  // Watch the closest ancestor we can rely on; fall back to body.
  const root = document.querySelector('#appMountPoint') ||
               document.querySelector('.watch-video') ||
               document.body;

  observer.observe(root, {
    childList:       true,
    subtree:         true,
    attributes:      true,
    attributeFilter: ['class', 'style', 'data-uia', 'hidden'],
  });
}

function stopObserver() {
  if (observer) {
    observer.disconnect();
    observer = null;
  }
  if (checkTimer !== null) {
    clearTimeout(checkTimer);
    checkTimer = null;
  }
}

// ── Settings ──────────────────────────────────────────────────────────
function loadSettings(cb) {
  try {
    storageAPI().get(DEFAULTS, (stored) => {
      settings = { ...DEFAULTS, ...(stored || {}) };
      cb && cb();
    });
  } catch (_) {
    cb && cb(); // proceed with defaults if storage unavailable
  }
}

try {
  (typeof browser !== 'undefined' ? browser : chrome)
    .storage.onChanged.addListener((changes) => {
      for (const [key, { newValue }] of Object.entries(changes)) {
        if (key in settings) settings[key] = Boolean(newValue);
      }
    });
} catch (_) {}

// ── SPA navigation detection ──────────────────────────────────────────
// Netflix is a SPA; the URL changes without a full page reload.
let lastHref = location.href;

const navObserver = new MutationObserver(() => {
  if (location.href === lastHref) return;
  lastHref = location.href;

  if (/\/watch\//.test(location.pathname)) {
    stopObserver();
    // Player takes ~1–2 s to mount after a SPA route change.
    setTimeout(() => loadSettings(startObserver), 1500);
  } else {
    stopObserver();
  }
});

navObserver.observe(document.documentElement, {
  childList: true,
  subtree:   true,
});

// ── Bootstrap ─────────────────────────────────────────────────────────
if (/\/watch\//.test(location.pathname)) {
  loadSettings(startObserver);
}
