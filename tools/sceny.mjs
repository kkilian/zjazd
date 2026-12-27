// Ustawia konkretne sytuacje (krowa, auto, autobus, kamienie, dłonie) i robi zrzuty jednym otwarciem gry.
import fs from 'fs'; import http from 'http'; import path from 'path'; import puppeteer from 'puppeteer-core';
const D = (process.env.WYJ || process.env.HOME + '/zjazd/docs'), typ = { html: 'text/html', js: 'text/javascript', css: 'text/css' };
const srv = http.createServer((q, r) => { const f = path.join(D, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!f.startsWith(D) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': typ[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0, '127.0.0.1'); await new Promise(o => srv.once('listening', o));
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--mute-audio', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'], defaultViewport: { width: 1280, height: 720 } });
try {
  const p = await b.newPage(); p.on('console', m => { if (m.type() === 'error' || m.type() === 'warn') console.log('[' + m.type() + ']', m.text().slice(0, 500)); }); p.on('pageerror', e => console.log('[wyjątek]', String(e.stack).slice(0, 600)));
  await p.goto(`http://127.0.0.1:${srv.address().port}/?dpr=1&bot=1&trasa=stelvio`); await p.waitForFunction('window.__gotowe||window.__blad', { timeout: 40000 }); const zr = async (n, ms) => { await new Promise(o => setTimeout(o, ms)); await p.screenshot({ path: `build/sc-${n}.jpg`, type: 'jpeg', quality: 85 }); };
  const chce = process.argv.slice(2), ma = n => !chce.length || chce.includes(n);
  if (ma('krowy')) { console.log('krowy', await p.evaluate(() => { const z = __gra.prz.zwierz.find(z => z.rod === 'krowa'); __gra.ustaw(z.s - 17, 3); return Math.round(z.s); })); await zr('krowy', 900); }
  if (ma('kozy')) { await p.evaluate(() => { const z = __gra.prz.zwierz.find(z => z.rod === 'koza'); __gra.ustaw(z.s - 15, 3); }); await zr('kozy', 900); }
  if (ma('auta')) { await p.evaluate(() => { const P = __gra.prz, b = __gra.bike; __gra.ustaw(640, 8); for (const a of P.auta) P.scena.remove(a.g); P.auta.length = 0; let n = 0; const r = Math.random; const kam = { position: { x: 1e6, z: 1e6 } }, fw = { x: 0, z: 1 }; while (P.auta.length < 3 && n++ < 400) P.dodajAuto(b, kam, fw); P.auta.forEach((a, i) => { a.s = 640 + [24, 44, 17][i]; a.kier = i === 2 ? 1 : -1; }); }); await zr('auta', 500); }
  if (ma('kamienie')) { await p.evaluate(() => { const z = __gra.prz.strefy[0]; if (z) { __gra.ustaw(z.s - 24, 6); z.poszlo = true; for (let i = 0; i < 7; i++) __gra.prz.dodajKam(z, i); } }); await zr('kamienie', 1700); }
  if (ma('agrafka')) { await p.evaluate(() => __gra.ustaw(2090, 8)); await zr('agrafka', 1500); }
  if (ma('tyl')) { await p.evaluate(() => __gra.ustaw(2743 - 34, 11)); for (const [n, t] of [['tyl1', 700], ['tyl2', 900], ['tyl3', 1000], ['tyl4', 1300]]) await zr(n, t); }
  if (ma('widok')) { await p.evaluate(() => __gra.ustaw(2480, 14)); await zr('widok', 1000); }
  console.log(JSON.stringify(await p.evaluate(() => ({ fps: +__gra.pom.fps.toFixed(0), rys: __gra.R.info.render.calls, tr: __gra.R.info.render.triangles }))));
} catch (e) { console.log('BŁĄD', e.message.slice(0, 700)); } finally { await b.close(); srv.close(); }
