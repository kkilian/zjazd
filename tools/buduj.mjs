import { build } from 'esbuild'; import fs from 'fs';
const D = process.env.HOME + '/zjazd/'; await build({ entryPoints: [D + 'src/main.js'], bundle: true, minify: true, format: 'esm', target: 'es2022', outfile: D + 'docs/gra.js', legalComments: 'none' });
for (const f of ['index.html', 'styl.css']) fs.copyFileSync(D + 'src/' + f, D + 'docs/' + f); fs.cpSync(D + 'build/gra', D + 'docs', { recursive: true }); fs.writeFileSync(D + 'docs/.nojekyll', '');
fs.mkdirSync(D + 'docs/f', { recursive: true }); for (const [o, n] of [['latin-600', '600'], ['latin-ext-600', '600e'], ['latin-700', '700'], ['latin-ext-700', '700e']]) { const p = D + 'docs/f/' + n + '.woff2'; if (!fs.existsSync(p)) fs.writeFileSync(p, Buffer.from(await (await fetch(`https://cdn.jsdelivr.net/npm/@fontsource/barlow-condensed/files/barlow-condensed-${o}-normal.woff2`)).arrayBuffer())); }
console.log('gra.js', (fs.statSync(D + 'docs/gra.js').size / 1024).toFixed(0), 'KB');
