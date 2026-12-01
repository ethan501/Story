// Builds a single self-contained HTML page (CSS + game bundle inlined) for publishing.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'style.css'), 'utf8');
const js = fs.readFileSync(path.join(root, 'dist/game.js'), 'utf8').replace(/<\/script/gi, '<\\/script');
// embed the CC0 models so the page works on its own
const models = {};
for (const f of fs.readdirSync(path.join(root, 'models'))) if (f.endsWith('.glb')) models[f.replace(/\.glb$/, '')] = fs.readFileSync(path.join(root, 'models', f)).toString('base64');
const body = html.slice(html.indexOf('<body>') + 6, html.indexOf('<script type="module"'));
const out = `<title>Solano Heat</title>
<meta name="theme-color" content="#0b0e1a">
<style>
:root { color-scheme: dark; }
${css}
</style>
${body}
<script>window.SOLANO_MODEL_DATA = ${JSON.stringify(models)};</script>
<script type="module">
${js}
</script>
`;
const dest = process.argv[2] || path.join(root, 'dist/solano-heat.html');
fs.writeFileSync(dest, out);
console.log('wrote', dest, (out.length / 1024).toFixed(0) + 'KB');
