import { Game } from './game.js';

function boot() {
  try {
    window.game = new Game(document.getElementById('app'));
  } catch (e) {
    console.error(e);
    const el = document.getElementById('loading');
    if (el) el.innerHTML = '<div style="max-width:420px;text-align:center">Sorry, the game could not start.<br><small>' + (e && e.message ? e.message : e) + '</small><br><br>It needs a browser with WebGL enabled.</div>';
    return;
  }
  const el = document.getElementById('loading');
  if (el) el.remove();
}
requestAnimationFrame(() => setTimeout(boot, 30));
