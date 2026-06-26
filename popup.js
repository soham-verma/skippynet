'use strict';

const KEYS = ['skipIntro', 'skipRecap', 'skipOutro', 'nextEpisode', 'stillWatching'];
const DEFAULTS = {
  skipIntro:     true,
  skipRecap:     true,
  skipOutro:     true,
  nextEpisode:   true,
  stillWatching: true,
};

const api = (typeof browser !== 'undefined' ? browser : chrome);

// ── Version ───────────────────────────────────────────────────────────
document.getElementById('version').textContent =
  'v' + api.runtime.getManifest().version;

// ── Active badge: green if current tab is a Netflix watch page ────────
api.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  const url = tabs[0]?.url || '';
  const badge = document.getElementById('activeBadge');
  if (/netflix\.com\/watch\//.test(url)) {
    badge.textContent = '● Active';
    badge.className = 'badge badge--active';
  } else {
    badge.textContent = '● Inactive';
    badge.className = 'badge badge--inactive';
  }
});

// ── Saved confirmation ────────────────────────────────────────────────
let savedTimer = null;
function showSaved() {
  const el = document.getElementById('status');
  el.textContent = '✓ Saved';
  el.classList.add('show');
  clearTimeout(savedTimer);
  savedTimer = setTimeout(() => el.classList.remove('show'), 1600);
}

// ── Load settings ─────────────────────────────────────────────────────
api.storage.sync.get(DEFAULTS, (stored) => {
  for (const key of KEYS) {
    const cb = document.getElementById(key);
    if (cb) cb.checked = (stored[key] !== undefined) ? stored[key] : DEFAULTS[key];
  }
});

// ── Persist on change ─────────────────────────────────────────────────
for (const key of KEYS) {
  const cb = document.getElementById(key);
  if (!cb) continue;
  cb.addEventListener('change', () => {
    api.storage.sync.set({ [key]: cb.checked }, showSaved);
  });
}
