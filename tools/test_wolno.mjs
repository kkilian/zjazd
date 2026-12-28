// gracz staje na podjeździe: rywale odjeżdżają, peleton go mija; zdjęcia, pasek różnic, konsola; node tools/test_wolno.mjs [okno]
import puppeteer from 'puppeteer-core'; import http from 'http'; import fs from 'fs'; import path from 'path';
const K = (process.env.WYJ || process.env.HOME + '/zjazd/docs') + '/', [W, H] = (process.argv[2] || '1440x810').split('x').map(Number);
const TY = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { let u = q.url.split('?')[0]; if (u.endsWith('/')) u += 'index.html'; fs.readFile(path.join(K, u), (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': TY[path.extname(u)] || 'application/octet-stream' }); r.end(d); }); }).listen(0);
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', args: ['--mute-audio', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', `--window-size=${W},${H}`], defaultViewport: { width: W, height: H } });
const p = await b.newPage(), kon = []; p.on('console', m => { if (['error', 'warn'].includes(m.type())) kon.push(m.text().slice(0, 300)); }); p.on('pageerror', e => kon.push('BŁĄD ' + (e.stack || e.message).slice(0, 500)));
const spij = s => new Promise(r => setTimeout(r, s * 1000)); let n = 0;
const stan = async nazwa => { await p.screenshot({ path: `${process.env.HOME}/zjazd/build/wo-${W}-${n++}-${nazwa}.jpg`, type: 'jpeg', quality: 86 }); console.log(nazwa.padEnd(12), await p.evaluate(() => { const g = __gra, P = g.wys.peloton; return `t ${g.wys.czas.toFixed(0)} s ${g.bike.s | 0} v ${g.bike.v.toFixed(1)} peleton ${P.s | 0} (${(P.s - g.bike.s).toFixed(0)} m) sek ${P.sek?.toFixed?.(0)} rywale ${g.wys.ry.map(r => (r.s - g.bike.s) | 0).join(',')} fps ${Math.round(g.pom.fps)}`; })); };
await p.goto(`http://localhost:${srv.address().port}/`, { waitUntil: 'load' }); await p.waitForFunction(() => window.__gra?.tv && document.body.classList.contains('gotowe'), { timeout: 90000 });
await p.mouse.click(W / 2, H * .3); await p.evaluate(() => __gra.tv.akcje.wejdz()); await spij(4); await stan('stoi5'); await spij(22); await stan('stoi27'); await spij(14); await stan('stoi41');
await p.evaluate(() => { __gra.skup.trzyma = true; }); await spij(1.6); await stan('skupienie'); await p.evaluate(() => { __gra.skup.trzyma = false; }); await spij(12); await stan('po-peletonie');
console.log(kon.length ? kon.join('\n') : 'konsola czysta'); await b.close(); srv.close();
