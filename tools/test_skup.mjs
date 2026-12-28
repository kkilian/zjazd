// skupienie: Q na podjeździe, w grupie na zjeździe i w agrafce; zdjęcia, klatki, konsola, czas w zwolnieniu; node tools/test_skup.mjs [okno]
import puppeteer from 'puppeteer-core'; import http from 'http'; import fs from 'fs'; import path from 'path';
const K = (process.env.WYJ || process.env.HOME + '/zjazd/docs') + '/', [W, H] = (process.argv[2] || '1440x810').split('x').map(Number), tel = H < 500 || W < 500;
const TY = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { let u = q.url.split('?')[0]; if (u.endsWith('/')) u += 'index.html'; fs.readFile(path.join(K, u), (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': TY[path.extname(u)] || 'application/octet-stream' }); r.end(d); }); }).listen(0);
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', args: ['--mute-audio', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', `--window-size=${W},${H}`], defaultViewport: { width: W, height: H, hasTouch: tel, isMobile: tel } });
const p = await b.newPage(), kon = []; p.on('console', m => { if (['error', 'warn'].includes(m.type())) kon.push(m.text().slice(0, 300)); }); p.on('pageerror', e => kon.push('BŁĄD ' + (e.stack || e.message).slice(0, 700)));
const spij = s => new Promise(r => setTimeout(r, s * 1000)); let n = 0; const zdj = nazwa => p.screenshot({ path: `${process.env.HOME}/zjazd/build/sk-${W}-${String(n++).padStart(2, '0')}-${nazwa}.jpg`, type: 'jpeg', quality: 86 });
await p.goto(`http://localhost:${srv.address().port}/?trasa=ucieczka&bot`, { waitUntil: 'load' }); await p.waitForFunction(() => window.__gra?.tv && document.body.classList.contains('gotowe'), { timeout: 90000 }); await p.click('body').catch(() => {});
const miejsca = process.argv[3] ? process.argv[3].split(',').map(Number) : [700, 1330, 1900, 2420, 5300];
for (const s of miejsca) {
  await p.evaluate(async s => { const g = __gra; if (s > 385) { g.wys.nowy(385, g.bike, 7); await g.wys.przewin(s, g.bike, g.tv.pilot, 7); } g.skup.odNowa(); }, s); await spij(1.2);
  if (s === miejsca[0]) await zdj('przed'); const a = await p.evaluate(() => [__gra.wys.czas, performance.now()]);
  await p.evaluate(() => { __gra.skup.trzyma = true; }); if (s === miejsca[0]) for (const i of [1, 2, 3]) { await spij(.1); await zdj('wyjscie' + i); } await spij(1.5); await zdj('s' + s);
  const x = await p.evaluate(() => { const g = __gra; return { s: g.bike.s | 0, v: +g.bike.v.toFixed(1), fps: Math.round(g.pom.fps), wys: g.wys.czas, t: performance.now(), zapas: +g.skup.zapas.toFixed(2), kat: g.skup.kat, up: g.upadki, tab: [...document.querySelectorAll('#skup .t')].filter(e => +e.style.opacity > .5).map(e => e.innerText.replace(/\s+/g, ' ')) }; });
  await p.evaluate(() => { __gra.skup.trzyma = false; }); await spij(.8); if (s === miejsca[0]) await zdj('powrot'); console.log(s, `s ${x.s} v ${x.v} fps ${x.fps} zapas ${x.zapas} kąt ${x.kat} zwolnienie ${((x.wys - a[0]) / ((x.t - a[1]) / 1000)).toFixed(2)} |`, x.tab.join(' | '));
}
console.log(kon.length ? kon.join('\n') : 'konsola czysta'); await b.close(); srv.close();
