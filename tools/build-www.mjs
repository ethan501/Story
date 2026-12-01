// Copy the built game into www/ for Capacitor (iOS / Android wrappers) or any static host.
import { cpSync, rmSync, mkdirSync } from 'node:fs';
const out = 'www';
rmSync(out, { recursive: true, force: true });
mkdirSync(out);
for (const f of ['index.html', 'style.css', 'manifest.webmanifest', 'sw.js', 'dist', 'models', 'icons']) cpSync(f, `${out}/${f}`, { recursive: true });
console.log('web build copied to www/');
