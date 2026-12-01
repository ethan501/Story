import { Game } from './game.js';
import { loadModels } from './models.js';
import { animateHuman } from './character.js';

function boot() {
  try {
    window.game = new Game(document.getElementById('app'));
    window.game.animateHuman = animateHuman; // exposed for tests
  } catch (e) {
    console.error(e);
    const el = document.getElementById('loading');
    if (el) el.innerHTML = '<div style="max-width:420px;text-align:center">Sorry, the game could not start.<br><small>' + (e && e.message ? e.message : e) + '</small><br><br>It needs a browser with WebGL enabled.</div>';
    return;
  }
  const el = document.getElementById('loading');
  if (el) el.remove();
}

async function start() {
  const label = document.querySelector('#loading > div:last-child');
  const base = window.SOLANO_MODELS || 'models/';
  try {
    // give up on models after 25s and fall back to procedural people
    await Promise.race([
      loadModels(base, (f) => { if (label) label.textContent = 'Loading people & weapons... ' + Math.round(f * 100) + '%'; }),
      new Promise((r) => setTimeout(r, 25000)),
    ]);
  } catch (e) { console.warn('models unavailable', e); }
  if (label) label.textContent = 'Building Port Solano...';
  requestAnimationFrame(() => setTimeout(boot, 30));
}
start();

// Installable app: offline cache (only when served normally, not inside a sandboxed preview)
try {
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && window.top === window) {
    addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
} catch (e) { /* ignore */ }
// iPhone/iPad Safari can't go fullscreen from a web page: suggest adding to the home screen
try {
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const standalone = navigator.standalone || matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches;
  const hint = document.getElementById('installHint');
  if (hint && ios && !standalone) {
    hint.innerHTML = 'For fullscreen play: tap <b>Share</b> then <b>Add to Home Screen</b>.';
    hint.style.display = 'block';
  }
} catch (e) { /* ignore */ }
