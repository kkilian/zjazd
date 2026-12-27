// Przejazdy z przeszkodami bez rysowania: bot-człowiek omija i hamuje. Liczy upadki z ich przyczyną oraz sprawdza, czy kamienie dolatują na drogę.
import fs from 'fs'; import http from 'http'; import path from 'path'; import puppeteer from 'puppeteer-core';
const D = (process.env.WYJ || process.env.HOME + '/zjazd/docs'), typ = { html: 'text/html', js: 'text/javascript', css: 'text/css' };
const srv = http.createServer((q, r) => { const f = path.join(D, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!f.startsWith(D) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': typ[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0, '127.0.0.1'); await new Promise(o => srv.once('listening', o));
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--mute-audio', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'], defaultViewport: { width: 320, height: 180 } });
try {
  const p = await b.newPage(); p.on('pageerror', e => console.log('[wyjątek]', String(e.stack).slice(0, 600))); await p.goto(`http://127.0.0.1:${srv.address().port}/?dpr=.5&trasa=${process.env.TRASA || 'stelvio'}`); await p.waitForFunction('window.__gotowe||window.__blad', { timeout: 40000 });
  for (const [naz, uwaga, zap] of [['uważny', 1, .92], ['uważny', 1, .92], ['zwykły', .75, 1], ['zagapiony (nie omija)', 0, 1]]) console.log(naz.padEnd(24), await p.evaluate((uwaga, zap) => {
    const { prz, dr, vBezp } = __gra, B = __gra.bike, G = 9.81, dt = 1 / 60, we = { skret: 0, przod: 0, tyl: 0, pedal: 0, tuck: false }, kam = { position: { x: 0, y: 0, z: 0, distanceToSquared: () => 0 } }, fw = { x: 0, z: 0 }, up = {}, q = {}; let t = 0, n = 0, na = 0, aut = 0, kol = []; prz.nowaGra(); B.reset(4); const zK = new Set();
    kam.position = prz.zwierz[0].g.position.clone();
    while (B.s < dr.meta && t < 900) {
      if (n++ % 4 === 0) { const L = Math.max(5, B.v * .75), c = dr.wez(B.s + L, q), baz = 1.1 + Math.sign(c.k) * Math.min(1, Math.abs(c.k) * 14) * .8; let vb = vBezp(dr, B.s + 2) * zap, best = 1e9, cel = baz;
        const ob = uwaga ? [...prz.zwierz.map(z => [z.s, z.off + z.kier * z.v * .8, z.R.L / 2 + .75]), ...prz.auta.map(a => [a.s, a.kier * 1.72, a.A.W / 2 + .7, a]), ...prz.kam.filter(k => k.op <= 0).map(k => { const g = dr.rzut(k.g.position.x, k.g.position.z, k.s, 20); return [g.s, g.off + (k.spi ? 0 : -Math.sign(g.off) * .8), k.r + .6]; })].filter(o => o[0] > B.s + 1 && o[0] - B.s < (10 + B.v * B.v / 6 + B.v * .8) * uwaga + 3) : [];
        for (const o of [-2.4, -1.5, -.5, .4, 1.1, 1.8, 2.5]) { let k = Math.abs(o - baz) * .4 + (o < 0 ? .7 : 0) + Math.abs(o - B.off) * .15; for (const [s, x, w] of ob) if (Math.abs(x - o) < w) k += 8 + 60 / (s - B.s + 2); if (k < best) { best = k; cel = o; } } if (best > 7) { const d = Math.min(...ob.map(o => o[0])) - B.s; vb = Math.min(vb, Math.sqrt(Math.max(0, 2 * 3.4 * (d - 7)))); }
        const P = dr.punkt(B.s + L, cel, {}), kt = Math.atan2(P.pz - B.z, P.px - B.x) - B.th, e = Math.atan2(Math.sin(kt), Math.cos(kt)), f = Math.atan(2 * Math.sin(e) / L * B.v ** 2 / G), r = f - B.fi; kol.push([t + .2, Math.abs(r) < .05 ? 0 : Math.sign(r), B.v > vb * 1.04 ? 1 : 0, B.v > vb ? 1 : 0, B.v < Math.min(vb - 1, 11) ? 1 : 0]); }
      while (kol.length && kol[0][0] <= t) { const k = kol.shift(); we.skret = k[1]; we.przod = k[2]; we.tyl = k[3]; we.pedal = k[4]; }
      B.krok(dt / 2, we); B.krok(dt / 2, we); kam.position.set(B.x, B.y + 1, B.z); fw.x = Math.cos(B.th); fw.z = Math.sin(B.th); prz.klatka(dt, B, kam, fw, true); t += dt;
      for (const k of prz.kam) { zK.add(k); const g = dr.rzut(k.g.position.x, k.g.position.z, k.s, 20); if (Math.abs(g.off) < 3) k.byl = 1; } aut = Math.max(aut, prz.auta.length);
      if (B.upadek) { const co = B.upadek.co; up[co] = (up[co] || 0) + 1; na++; const s = Math.max(4, B.s - 14); B.reset(s, .8); B.v = 3; B.duch = 2; prz.wznow(s); kol = []; t += 2.6; if (na > 60) break; }
    }
    return `czas ${Math.floor(t / 60)}:${String(Math.round(t % 60)).padStart(2, '0')}, upadki ${na} ${JSON.stringify(up)}, aut naraz ${aut}, kamienie na drodze ${[...zK].filter(k => k.byl).length}/${zK.size}, stref ${prz.strefy.length}`;
  }, uwaga, zap));
} catch (e) { console.log('BŁĄD', e.message.slice(0, 700)); } finally { await b.close(); srv.close(); }
