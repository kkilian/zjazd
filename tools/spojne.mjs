// Kontrola przed wydaniem: spis nagrań pasuje do pliku, nagrań jest dość, każdy tekst dyrektora ma nagranie. node tools/spojne.mjs <katalog projektu>
import fs from 'fs'; import path from 'path'; import { pathToFileURL } from 'url';
const D = path.resolve(process.argv[2] || '.'), im = f => import(pathToFileURL(path.join(D, f)).href), zle = [];
const { GLOSY } = await im('src/glosy.js'), n = Object.keys(GLOSY).length, kon = Math.max(0, ...Object.values(GLOSY).map(g => g[1])), wielk = fs.statSync(path.join(D, 'docs/d/komentarz.bin')).size, s = Object.values(GLOSY).reduce((a, g) => a + (g[2] || 0), 0);
if (kon !== wielk) zle.push(`komentarz: spis kończy się na ${kon}, plik ma ${wielk}`); if (s < 600) zle.push(`komentarz: tylko ${s.toFixed(0)} s mowy w ${n} nagraniach`);
const { RADIO } = await im('src/radio.js'), { KOMUNIKATY } = await im('src/radio-teksty.js').catch(() => im('src/wyscig.js')), brak = Object.keys(KOMUNIKATY).filter(k => !RADIO[k]); if (brak.length) zle.push('radio bez nagrania: ' + brak.slice(0, 8).join(', '));
console.log(zle.length ? 'NIESPÓJNE:\n' + zle.join('\n') : `spójne: ${n} nagrań komentarza, ${s.toFixed(0)} s; radio ${Object.keys(RADIO).length}`); process.exit(zle.length ? 1 : 0);
