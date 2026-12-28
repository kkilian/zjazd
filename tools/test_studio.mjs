// Studio w prawdziwej grze: node tools/test_studio.mjs [okno] [klik|gra|siodlo|powtorka]  (WYJ = katalog z buildem, domyślnie build/wyj/S; tam też zdjęcia <co>-<w>-*.jpg)
// klik: typ, transmisja, rozdział z profilu, wejście klatka po klatce, pauza i powrót, płynność. gra: mapa, błąd 73, premia, zjazd, podjazd, meta. siodlo: czy mapa nie wchodzi w jazdę. powtorka: skrót po mecie
import fs from 'fs'; import http from 'http'; import path from 'path'; import puppeteer from 'puppeteer-core';
const D = process.env.WYJ || process.env.HOME + '/zjazd/build/wyj/S', typ = { html: 'text/html', js: 'text/javascript', css: 'text/css' }, [okno = '1440x810', co = 'klik'] = process.argv.slice(2), [w, h] = okno.split('x').map(Number), dot = Math.min(w, h) < 500, kon = [];
const srv = http.createServer((q, r) => { const f = path.join(D, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!f.startsWith(D) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': typ[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0, '127.0.0.1'); await new Promise(o => srv.once('listening', o));
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--mute-audio', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--no-first-run', `--window-size=${w},${h}`] }), sp = s => new Promise(o => setTimeout(o, s * 1000)); let nr = 0;
for (const f of fs.readdirSync(D)) if (f.startsWith(`${co}-${w}-`)) fs.unlinkSync(D + '/' + f);
try { const p = await b.newPage(); await p.setViewport({ width: w, height: h, hasTouch: dot, isMobile: dot }); p.on('pageerror', e => kon.push('[wyjątek] ' + String(e.stack).slice(0, 400))); p.on('console', m => ['error', 'warn'].includes(m.type()) && kon.push(m.text().slice(0, 200)));
  await p.goto(`http://127.0.0.1:${srv.address().port}/?akt=${process.env.AKT || 3}&dpr=1${dot ? '&dotyk' : ''}`); await p.waitForFunction('window.__gotowe||window.__blad', { timeout: 60000 }); 
  if (co === 'klik') {
  const z = n => p.screenshot({ path: `${D}/klik-${w}-${String(nr++).padStart(2, '0')}-${n}.jpg`, type: 'jpeg', quality: 84 }), klik = s => dot ? p.tap(s) : p.click(s), st = async n => console.log(n.padEnd(14), await p.evaluate(() => `tryb ${__gra.tv.tryb} s ${__gra.bike.s.toFixed(0)} typ ${__gra.wys.typ?.id}`));
  await klik('#kolarze button'); await sp(.8); await st('typ'); await z('start');
  await klik('#wlacz'); await sp(8.5); if (dot) await p.touchscreen.tap(w / 2, h * .45); else { await p.mouse.move(w / 2, h / 2); await p.mouse.move(w / 2 + 40, h / 2 + 10); } await sp(.6); await z('profil'); await klik('#tv-profil button[data-r=zjazd]'); await sp(3.2); await z('rozdzial'); await st('rozdział');
  // wejście: co 0,15 s z zegara gry
  if (dot) await klik('#tv-wejdz button'); else await p.keyboard.press('Space'); const T0 = Date.now(); for (let i = 0; i < 9; i++) { await z('wejscie'); if (i === 8) console.log('9 klatek w', Date.now() - T0, 'ms'); await sp(.04); } await sp(1.4); await z('jazda'); await st('jazda');
  if (dot) await klik('#stop'); else await p.keyboard.press('Escape'); await sp(.5); await z('pauza'); await klik('#p-tv'); await sp(3); await z('powrot'); await st('powrót'); console.log('pauza widoczna:', await p.evaluate(() => document.querySelector('#pauza').classList.contains('jest')));
  // płynność: 4 s transmisji i 4 s jazdy
  const kl = () => p.evaluate(() => new Promise(o => { const d = []; let a = performance.now(); const t0 = a, f = t => { d.push(t - a); a = t; t - t0 < 4000 ? requestAnimationFrame(f) : (d.sort((x, y) => x - y), o(`${(d.length / 4).toFixed(0)} kl./s, 99% klatek do ${d[Math.floor(d.length * .99)].toFixed(1)} ms`)); }; requestAnimationFrame(f); })); console.log('tv   ', await kl()); if (dot) await klik('#tv-wejdz button'); else await p.keyboard.press('Space'); await sp(1.6); console.log('jazda', await kl());
  } else if (co === 'gra') {
  const z = n => p.screenshot({ path: `${D}/gra-${w}-${String(nr++).padStart(2, '0')}-${n}.jpg`, type: 'jpeg', quality: 84 });
  const jak = n => p.evaluate(n => { const v = e => e.checkVisibility({ opacityProperty: true, visibilityProperty: true }), ids = [...document.querySelectorAll('#tv>*,#hud>*,#dotyk>*,#wmeta,#start')].filter(v).map(e => '#' + (e.id || e.className)); return `${n.padEnd(10)} s ${__gra.bike.s.toFixed(0)} fps ${Math.round(__gra.fps?.() ?? __gra.fps ?? 0)} | ${ids.join(' ')}`; }, n).then(t => console.log(t));
  // czeka, aż na ekranie pojawi się element, najwyżej `ile` sekund
  const az = async (sel, ile, n) => { const ok = await p.waitForFunction(s => { const e = document.querySelector(s); return e && e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && +getComputedStyle(e).opacity > .95; }, { timeout: ile * 1000, polling: 100 }, sel).then(() => 1, () => 0); await sp(.35); await z(n + (ok ? '' : '-BRAK')); await jak(n + (ok ? '' : ' BRAK')); };
  const dziennik = od => p.evaluate(od => __gra.wys.dziennik.filter(z => z.s > od).slice(-6).map(z => z.co + ':' + z.kto + '@' + Math.round(z.s)).join(' '), od);
  await sp(1.6); await z('zapowiedz'); await jak('zapowiedz'); await (dot ? p.tap('#wlacz') : p.click('#wlacz')); for (const s of [.7, 1.2, 1.6, 1.6, .5, .5]) { await sp(s); await z('mapa'); } await jak('mapa'); await sp(3); await z('pasek'); await jak('pasek');
  const W = await p.evaluate(() => new Promise(o => { const c = () => __gra.tv.wersja ? o({ m: __gra.tv.wersja.miejsce, blad: __gra.tv.wersja.blad, str: __gra.tv.wersja.strata }) : setTimeout(c, 100); c(); })); console.log('wersja TV', JSON.stringify(W));
  const skok = s => p.evaluate(s => __gra.tv.akcje.rozdzial(s), s);
  if (W.blad) { await skok(Math.max(400, W.blad.s - 45)); await az('#tv.blad,#tv .blad,#tv-wejdz.blad', 9, 'blad'); console.log('   ', await dziennik(300)); }
  await skok(860); await az('#tv-podpis', 14, 'podpis'); await skok(1330); await p.waitForFunction(() => /Premia/.test(document.querySelector('#tv-podpis').textContent), { timeout: 16000, polling: 100 }).catch(() => 0); await sp(1); await z('premia'); await jak('premia'); console.log('   ', await dziennik(1200));
  await skok('zjazd'); await sp(4); await z('zjazd-tv'); await jak('zjazd-tv');
  if (dot) await p.tap('#tv-wejdz button'); else await p.keyboard.press('Space'); await sp(2.2); await z('zjazd-ja'); await jak('zjazd-ja');
  await skok('podjazd'); await sp(1); if (dot) await p.tap('#tv-wejdz button'); else await p.keyboard.press('Space'); await sp(2.5); await z('podjazd-ja'); await jak('podjazd-ja');
  await skok(5500); await sp(2); await z('finisz-tv'); await jak('finisz-tv'); await p.waitForFunction(() => document.querySelector('#wmeta').classList.contains('jest'), { timeout: 25000, polling: 100 }).catch(() => console.log('nie ma mety')); await sp(.6);
  await z('meta-zegar'); await sp(4.5); await z('meta'); await jak('meta');
  } else if (co === 'powtorka') {
  const klik = s => dot ? p.tap(s) : p.click(s), z = n => p.screenshot({ path: `${D}/powtorka-${w}-${String(nr++).padStart(2, '0')}-${n}.jpg`, type: 'jpeg', quality: 84 });
  await sp(1); await klik('#wlacz'); await sp(7.5); await p.evaluate(() => __gra.tv.akcje.rozdzial('koniec')); await p.waitForFunction(() => document.querySelector('#wmeta').classList.contains('jest'), { timeout: 60000, polling: 200 }); await sp(5); await z('tabela');
  console.log('skrót widoczny', await p.evaluate(() => document.querySelector('#wm-skrot').checkVisibility())); await klik('#wm-skrot'); for (let i = 0; i < 9; i++) { await sp(1.6); await z('chwila'); console.log(await p.evaluate(() => `tryb ${__gra.tv.tryb} podpis ${document.querySelector('#tv-podpis').classList.contains('jest') ? document.querySelector('#tv-podpis').innerText.replace(/\s+/g, ' ') : '-'}`)); }
  await p.waitForFunction(() => __gra.tv.tryb !== 'powtorka', { timeout: 30000, polling: 200 }).catch(() => console.log('powtórka się nie kończy')); await sp(1.5); await z('po'); console.log('po powtórce: tryb', await p.evaluate(() => __gra.tv.tryb + ', tabela ' + document.querySelector('#wmeta').classList.contains('jest')));
  } else {
  // mapa z otwarcia nie ma prawa pokazać się w siodle: pytamy o nią w każdej klatce
  const widac = s => p.evaluate(s => new Promise(o => { const m = document.querySelector('#tv-mapa'), t0 = performance.now(); let n = 0, w = 0, f = () => { n++; if (__gra.tv.tryb === 'jazda' && m.checkVisibility({ opacityProperty: true, visibilityProperty: true })) w++; performance.now() - t0 < s * 1000 ? requestAnimationFrame(f) : o(`${n} klatek, mapa w siodle w ${w}, tryb ${__gra.tv.tryb}`); }; f(); }), s);
  const klik = s => dot ? p.tap(s) : p.click(s), wejdz = () => dot ? klik('#tv-wejdz button') : p.keyboard.press('Space');
  let w1 = widac(4); await klik('#ruszaj'); console.log('od razu        ', await w1); await p.screenshot({ path: `${D}/siodlo-${w}-odrazu.jpg`, type: 'jpeg', quality: 84 });
  await p.reload(); await p.waitForFunction('window.__gotowe', { timeout: 60000 }); await sp(1); await klik('#wlacz'); await sp(2.5); await p.screenshot({ path: `${D}/siodlo-${w}-mapa.jpg`, type: 'jpeg', quality: 84 }); w1 = widac(4); await wejdz(); console.log('spacja z mapy  ', await w1); await p.screenshot({ path: `${D}/siodlo-${w}-zmapy.jpg`, type: 'jpeg', quality: 84 });
  await p.evaluate(() => __gra.tv.akcje.oddaj()); await sp(4); w1 = widac(4); await wejdz(); console.log('powrót i wejście', await w1);
  }
  console.log(kon.length ? [...new Set(kon)].join('\n') : 'konsola czysta');
} catch (e) { console.log('BŁĄD', e.message.slice(0, 500), kon.join('\n').slice(0, 900)); } finally { await Promise.race([b.close(), sp(4)]); srv.close(); process.exit(); }
