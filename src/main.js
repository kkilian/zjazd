import * as THREE from 'three';
import { Post } from './post.js';
import { Rower, vBezp, G } from './fizyka.js';
import { budujRower } from './widok.js';
import { Dzwiek } from './dzwiek.js';
import { KOLARZE } from './wyscig.js';
import { Akt, naZapas } from './akt.js';
import { nowyEtap, poAkcie, miedzy, wybory, stanDla } from './etap.js';
import { Przewijanie } from './przewijanie.js';
import { EkranWyscigu, wybor } from './ekran.js';
import { wczytajKibicow } from './kibice.js';
import { Tv, ziarnoDnia } from './tv.js';
import { Skupienie } from './skupienie.js';
import { Zapis, Powtorka, zdjecie } from './powtorka.js';
import { wczytajKolarza, zrobKolarza } from './kolarz.js';
import { TRASY, KOLEJ, ZASTEPCZY } from './trasy.js';
import { Pamiec } from './pamiec.js';
import { wczytajModele } from './przeszkody.js';
function clamp0(x) { return Math.min(16, Math.max(1, x)); }
const $ = q => document.querySelector(q), par = new URLSearchParams(location.search), telefon = matchMedia('(pointer: coarse)').matches || par.has('dotyk'), SZYBKO = ['127.0.0.1', 'localhost'].includes(location.hostname) ? clamp0(+par.get('szybko') || 1) : 1, /* przyspieszony czas tylko w testach na tym komputerze */ clamp = (v, a, b) => Math.min(b, Math.max(a, v));
document.title = 'Etap'; let nr = clamp((+par.get('akt') || (par.get('trasa') === 'ucieczka' ? 3 : 1)) - 1, 0, 2), tr = TRASY[KOLEJ[nr]]; // akt: 0 Gavia, 1 Mortirolo, 2 Stelvio
if (telefon) document.body.classList.add('dotyk'); if (tr.wyscig) document.body.classList.add('wyscig');
const plotno = $('canvas#gra'), R = new THREE.WebGLRenderer({ canvas: plotno, antialias: telefon || par.has('bezpost'), /* na komputerze wygładza bufor w post.js, płótno dostaje jeden prostokąt */ powerPreference: 'high-performance' });
R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = .92; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap;
let scena = new THREE.Scene(); const kam = new THREE.PerspectiveCamera(66, 1, .06, 42000); kam.rotation.order = 'YXZ';
const post = telefon || par.has('bezpost') ? null : new Post();
let dpr = Math.min(devicePixelRatio || 1, telefon ? 1.5 : 1.35); const dprMin = telefon ? .8 : .75;
function rozmiar() { R.setPixelRatio(dpr); R.setSize(innerWidth, innerHeight, false); post?.rozmiar(R); kam.aspect = innerWidth / innerHeight; kam.updateProjectionMatrix(); } addEventListener('resize', rozmiar); rozmiar();

const we = { skret: 0, przod: 0, tyl: 0, pedal: 0, tuck: false }, kl = new Set(), dz = new Dzwiek(); dz.lista = tr.dzwieki;
const MAPA = { ArrowLeft: 'L', KeyA: 'L', ArrowRight: 'P', KeyD: 'P', Space: 'przod', ArrowDown: 'tyl', KeyS: 'tyl', ArrowUp: 'pedal', KeyW: 'pedal', ShiftLeft: 'tuck', ShiftRight: 'tuck' };
let trzymana = false; // spacja, którą wchodzi się do wyścigu, nie może od razu hamować
addEventListener('pointerdown', () => { if (stan === 'powtorka') pow?.dalej(); });
addEventListener('keydown', e => { if (e.target.tagName === 'INPUT') return; if (stan === 'powtorka') { if (!e.repeat) { if (e.code === 'Escape') pow?.stop(); else if (['Space', 'Enter', 'ArrowRight'].includes(e.code)) { e.preventDefault(); pow?.dalej(); } } return; } if (MAPA[e.code]) { e.preventDefault(); if (e.code !== 'Space' || !trzymana) kl.add(MAPA[e.code]); } if (e.repeat) return; if (tv && stan === 'tv') { if (e.code === 'Space' || e.code === 'Enter') { trzymana = e.code === 'Space'; kl.clear(); return wejdz(); } if (e.code === 'KeyO' && tv.tryb === 'zapowiedz') return wlacz(); } if (tv && stan === 'jazda' && e.code === 'KeyT') return oddaj(); if (skup && e.code === 'KeyQ') { if (stan === 'jazda') skup.trzyma = true; return; } if (MAPA[e.code] === 'pedal') nacisk(); if (e.code === 'KeyE' && stan === 'jazda') wys?.pomoc?.(); if (stan === 'start' && (e.code === 'Space' || e.code === 'Enter')) { kl.clear(); ruszaj(); } else if (stan === 'meta' && (e.code === 'Space' || e.code === 'Enter')) { kl.clear(); odNowa(); } else if (e.code === 'KeyR' && stan !== 'start' && stan !== 'tv') odNowa(); else if (e.code === 'KeyL') slad?.przelacz(); else if (e.code === 'KeyM') { cicho = !cicho; dz.cisza(cicho); } else if ((e.code === 'Escape' || e.code === 'KeyP') && (stan === 'jazda' || stan === 'pauza')) pauza(stan === 'jazda'); });
addEventListener('keyup', e => { if (e.code === 'Space') trzymana = false; if (skup && e.code === 'KeyQ') skup.trzyma = false; if (MAPA[e.code]) kl.delete(MAPA[e.code]); }); addEventListener('blur', () => { kl.clear(); if (skup) skup.trzyma = false; if (stan === 'jazda' && !par.has('bot')) pauza(true); });
// dotyk: lewy kciuk skręca (przesuwanie), prawy trzyma hamulce
let ster = null, skretD = 0; const strefa = $('#ster');
strefa.addEventListener('pointerdown', e => { ster = { id: e.pointerId, x: e.clientX }; strefa.setPointerCapture(e.pointerId); $('#galka').style.cssText = `display:block;left:${e.clientX}px;top:${e.clientY}px`; });
strefa.addEventListener('pointermove', e => { if (ster?.id === e.pointerId) { skretD = clamp((e.clientX - ster.x) / 62, -1, 1); $('#galka i').style.transform = `translateX(${skretD * 34}px)`; } });
for (const n of ['pointerup', 'pointercancel']) strefa.addEventListener(n, e => { if (ster?.id === e.pointerId) { ster = null; skretD = 0; $('#galka').style.display = 'none'; $('#galka i').style.transform = ''; } });
for (const b of document.querySelectorAll('[data-k]')) { const k = b.dataset.k; b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture(e.pointerId); if (k === 'pomoc') { if (stan === 'jazda') wys?.pomoc?.(); } else kl.add(k); if (k === 'pedal') nacisk(); b.classList.add('on'); }); for (const n of ['pointerup', 'pointercancel']) b.addEventListener(n, () => { kl.delete(k); b.classList.remove('on'); }); }
document.addEventListener('contextmenu', e => e.preventDefault());

let stan = 'laduje', cicho = false, T, dr, swiat, bike, rw, prz, kolarz, wys, ekr, pel, strz, las, kamery = [], czas = 0, upadki = 0, hist = 0, gl = { yaw: 0, pitch: 0, roll: 0, y: 1.42, tr: 0 }, start0 = 4, pam, slad, tv = null, zap = null, pow = null, skup = null, fovS = 66; const punkty = [];
let A = null, et = null, etWej = null, buduje = false, wsp = null, prze = null; // przełęcz, stan etapu teraz i na wejściu w akt
let zal = 0; const CEL = tr.modele.length + 17, postep = () => { zal++; $('#pasek i').style.width = Math.min(100, zal / CEL * 100) + '%'; };
const fmt = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0').replace('.', ',')}`;
const pokaz = (co, tak) => $(co).classList.toggle('jest', tak), MET = '#wmeta';
let typ = KOLARZE[par.get('kolarz')] || KOLARZE[localStorage.getItem('zjazd.kolarz')] || KOLARZE.wszechstronny; // kolarz wybrany do ucieczki
function naStart(s = start0, ziarno) { bike.reset(s); if (wys) { bike.typ = wys.typ = typ; wys.stan = et = structuredClone(etWej); wys.nowy(s, bike, ziarno, stan === 'tv'); zap?.nowy(); podjazd(); } }
const podGore = () => !!wys && bike.s < T.j.szczyt, podjazd = () => document.body.classList.toggle('podjazd', podGore());

// Transmisja: `wlacz` ogląda, `wejdz` nurkuje w siodło, `oddaj` wraca przed telewizor. Zanim ktoś kliknie, wyścig leci już w tle bez dźwięku.
function zapowiedz() { skup?.odNowa(); stan = 'tv'; czas = 0; upadki = 0; bieg.gong = false; naStart(start0, tv.ziarno); tv.nowy(tv.ziarno); kib?.odNowa?.(); tv.ustaw('zapowiedz'); pokaz('#hud', false); pokaz('#dotyk', false); pokaz(MET, false); pokaz('#start', true); }
function wlacz() { dz.start(); zapowiedz(); pokaz('#start', false); tv.ustaw('tv'); }
function wejdz() { dz.start(); const od0 = tv.tryb === 'zapowiedz'; if (od0) zapowiedz(); pokaz('#start', false); pam.nowa(); stan = 'jazda'; tv.wejdz(); pokaz('#gleba', false); pokaz('#hud', true); if (telefon) { pokaz('#dotyk', true); document.documentElement.requestFullscreen?.().catch(() => {}); screen.orientation?.lock?.('landscape').catch(() => {}); } }
// Powtórka: cztery najlepsze chwile wyścigu kamerami realizatora, z tablicy wyników. Stuknięcie przeskakuje o jedną, Escape kończy.
function skrot() { if (stan !== 'meta' || !zap || !tv) return; kl.clear(); dz.zamilknij?.('tv', .4); dz.zamilknij?.('radio', .4); pow = new Powtorka(zap, dr, tv.real, wys.dziennik); if (pow.koniec) { pow = null; return; } stan = 'powtorka'; pokaz(MET, false); tv.ustaw('powtorka'); }
function poSkrocie() { pow = null; stan = 'meta'; lot.m = 1; tv.ustaw('meta'); pokaz(MET, true); }
function oddaj() { stan = 'tv'; kl.clear(); skup?.zgas(); tv.oddaj(); pokaz('#hud', false); pokaz('#dotyk', false); }
// rozdział transmisji: wyścig liczy się szybko do wybranego miejsca i leci dalej na ekranie
async function rozdzial(id) { const s = { podjazd: start0, zjazd: T.j.szczyt + 40, koniec: dr.meta - 1000, kilometr: dr.meta - 1000 }[id] ?? +id; if (!(s >= 0)) return; skup?.odNowa(); if (tv.tryb === 'zapowiedz') { dz.start(); pokaz('#start', false); } naStart(start0, tv.ziarno); tv.nowy(tv.ziarno); if (s > start0) await wys.przewin(s, bike, tv.pilot, tv.ziarno); stan = 'tv'; czas = wys.czas; akum = 0; upadki = 0; bieg.gong = bike.s > dr.meta - 1000; pokaz('#hud', false); pokaz('#dotyk', false); pokaz(MET, false); tv.n = wys.dziennik.length; tv.ustaw('tv'); }
const zywo = () => stan === 'jazda' || stan === 'tv', automat = () => stan === 'tv' || !!tv?.nurkuje;
function ruszaj() { if (tv) return wejdz(); dz.start(); stan = 'jazda'; pokaz('#start', false); pokaz('#hud', true); if (telefon) { pokaz('#dotyk', true); document.documentElement.requestFullscreen?.().catch(() => {}); screen.orientation?.lock?.('landscape').catch(() => {}); } }
function odNowa() { skup?.odNowa(); if (stan !== 'meta') pam.porzuc(); pam.nowa(); if (punkty.length) slad.ustaw(pam.d.ost); tyl.a = null; tyl.m = 0; czas = 0; upadki = 0; bieg.gong = false; if (tv) { const z = 1 + Math.floor(Math.random() * 1e6); naStart(start0, z); tv.nowy(z); lot.m = 0; tv.ustaw('jazda'); } else naStart(); kib?.odNowa?.(); prz.nowaGra(); stan = 'jazda'; pokaz('#hud', true); if (telefon) pokaz('#dotyk', true); pokaz(MET, false); pokaz('#pauza', false); pokaz('#gleba', false); }
function zmienKolarza() { pam.nowa(); lot.m = 0; tv.ziarno = 1 + Math.floor(Math.random() * 1e6); zapowiedz(); }
function pauza(t) { stan = t ? 'pauza' : 'jazda'; dz.pauza?.(t); pokaz('#pauza', t); }
$('#ruszaj').addEventListener('click', ruszaj); $('#wroc').addEventListener('click', () => pauza(false)); $('#stop').addEventListener('click', () => pauza(true));

// Pedałowanie w wyścigu: trzymany klawisz to swoje tempo (0,5), stukanie dokłada mocy, tym więcej, im szybsze. Jedno stuknięcie = jedna noga.
const stuk = { t: [], moc: 0, pad: [] }; let poMecie = 0; function nacisk() { const t = performance.now() / 1000; stuk.t = stuk.t.filter(x => t - x < 1.6).slice(-4); stuk.t.push(t); }
function pedaluj(dt, trzyma) { const t = performance.now() / 1000, n = stuk.t.length, od = n ? t - stuk.t[n - 1] : 9; let cel = trzyma ? .5 : 0;
  if (n > 1 && od < .62) { const f = Math.min((n - 1) / Math.max(.05, stuk.t[n - 1] - stuk.t[0]), 1 / Math.max(od, .01)); cel = Math.max(cel, clamp(.5 + (f - 1.7) / 2.6 * .5, .32, 1)); } else if (n && od < .4) cel = Math.max(cel, .4);
  stuk.moc += (cel - stuk.moc) * Math.min(1, dt * (cel > stuk.moc ? 9 : 4)); return stuk.moc < .03 ? 0 : stuk.moc; }
function czytaj(dt = 0) { we.skret = clamp((kl.has('P') ? 1 : 0) - (kl.has('L') ? 1 : 0) + skretD, -1, 1); we.wprost = ster !== null; we.przod = kl.has('przod') ? 1 : 0; we.tyl = kl.has('tyl') ? 1 : 0; we.tuck = kl.has('tuck'); we.calosc = false; if (wys) { const g = podGore(), sh = kl.has('tuck'); we.tuck = sh && !g; we.calosc = kl.has('calosc') || sh && g; we.pedal = pedaluj(dt, kl.has('pedal')); } else we.pedal = kl.has('pedal') ? 1 : (bike.v < 5.5 && !we.przod && !we.tyl ? .7 : 0);
  const pad = navigator.getGamepads?.().find(p => p?.connected); if (pad) { const a = pad.axes[0]; if (Math.abs(a) > .08) { we.skret = clamp(a * 1.1, -1, 1); we.wprost = true; } if (skup) { const l = !!pad.buttons[4]?.pressed; if (l !== !!stuk.pad[4]) skup.trzyma = stuk.pad[4] = l; } we.przod = Math.max(we.przod, pad.buttons[7]?.value || 0); we.tyl = Math.max(we.tyl, pad.buttons[6]?.value || 0); const B = i => !!pad.buttons[i]?.pressed, raz = i => { const x = B(i) && !stuk.pad[i]; stuk.pad[i] = B(i); return x; }; if (wys) { if (raz(0)) nacisk(); if (B(0)) we.pedal = Math.max(we.pedal, .5); if (raz(3)) wys.pomoc?.(); if (B(5)) { if (podGore()) we.calosc = true; else we.tuck = true; } } else { if (B(0)) we.pedal = 1; if (B(5)) we.tuck = true; } } }
const bq = {}; function bot() { const L = Math.max(5, bike.v * .7), c = dr.wez(bike.s + L, bq), cel = dr.punkt(bike.s + L, 1 + Math.sign(c.k) * Math.min(1, Math.abs(c.k) * 14) * .9, {}), k = Math.atan2(cel.pz - bike.z, cel.px - bike.x) - bike.th, e = Math.atan2(Math.sin(k), Math.cos(k)), f = Math.atan(2 * Math.sin(e) / L * bike.v ** 2 / G), vb = vBezp(dr, bike.s + 2) * .92; we.skret = clamp((f - bike.fi) * 3, -1, 1); we.przod = bike.v > vb * 1.05 ? .8 : 0; we.tyl = bike.v > vb ? .8 : 0; we.pedal = bike.v < Math.min(vb - 2, 12) ? 1 : 0; we.tuck = bike.v < vb - 5 && bike.v > 11; if (podGore()) we.pedal = T.j.szczyt - bike.s < 260 && bike.nogi > .2 ? 1 : .5; }

const spokojnie = matchMedia('(prefers-reduced-motion: reduce)').matches || par.has('zoczu'), tyl = { m: 0, a: null, th: 0 }, k1 = new THREE.Vector3(), k2 = new THREE.Vector3(), os = new THREE.Vector3(0, 1, 0), oz = new THREE.Vector3(0, 0, 1), km = new THREE.Matrix4(), kq = new THREE.Quaternion(), kr = new THREE.Quaternion();
const siodlo = { p: new THREE.Vector3(), q: new THREE.Quaternion() }, kSi = new THREE.Vector3(), qSi = new THREE.Quaternion(), lot = { m: 0, k: 0 }; // widok z drona: 1 = cały, 0 = z siodła
const fw = new THREE.Vector3(), q1 = {}, q2 = {}, q3 = {}; let zb = 0, tG = 0;
function kamera(dt) {
  const b = bike, f = b.th, sx = -Math.sin(f), sz = Math.cos(f), nach = Math.atan(b.spadek); fw.set(Math.cos(f), 0, Math.sin(f));
  const g = rw.g; g.position.set(b.x, b.y, b.z); g.rotation.set(nach * .95, -f - Math.PI / 2, -b.fi); const skr = clamp(G * Math.tan(b.fi) / Math.max(b.v * b.v, 9) * .9, -.42, .42); rw.st.rotation.y = -skr * .12 - b.ster * .035; rw.kolo.rotation.x -= b.v / .34 * dt; rw.klamki[0].rotation.x = b.przod * .26; rw.klamki[1].rotation.x = b.tyl * .26;
  // wzrok zagląda w zakręt według kształtu drogi, ale nigdy nie odkręca skrętu gracza
  const L = 7 + b.v * .62; dr.punkt(b.s, 0, q3); dr.punkt(b.s + L, 0, q1); let yaw = Math.atan2(q1.pz - q3.pz, q1.px - q3.px) - q3.th; yaw = clamp(Math.atan2(Math.sin(yaw), Math.cos(yaw)) * .7 + b.ster * .05, -1.05, 1.05); const wz = Math.atan2(q1.py - b.y, L), a = 1 - Math.exp(-dt * 6.5);
  gl.yaw += (yaw - gl.yaw) * a; gl.pitch += ((nach * .55 + wz * .45) - .13 - b.przod * .035 + b.tuck * .035 - b.uniesienie * .5 - gl.pitch) * (1 - Math.exp(-dt * 8)); gl.roll += (-b.fi * .52 - gl.roll) * (1 - Math.exp(-dt * 11)); gl.y += ((1.36 - .24 * b.tuck - .03 * b.przod) - gl.y) * a;
  tG += dt * (9 + b.v); const tr = b.trzesie * (wys ? 1 - .45 * b.oslona : 1) + (b.blokTyl ? .5 : 0) + b.otarcie * .7, d = .0016 * Math.min(1, b.v / 18), ty = (Math.sin(tG * 2.9) * d + Math.sin(tG * 7.3) * d * .6) + (Math.random() - .5) * tr * .03, h = gl.y, bok = Math.sin(b.fi) * h * .86, prz = .02 + b.tuck * .10;
  if (!b.upadek) { const o = kolarz.oko, d2 = prz + o.z; kam.position.set(b.x + sx * (bok + o.x) + fw.x * d2, b.y + Math.cos(b.fi) * h * .98 + .02 + ty - prz * .08 + o.y, b.z + sz * (bok + o.x) + fw.z * d2); kam.rotation.set(gl.pitch + o.pochyl + (Math.random() - .5) * tr * .006, -(f + gl.yaw) - Math.PI / 2, gl.roll + (b.blokTyl ? Math.sin(tG * 1.7) * .02 : 0)); }
  else { const u = b.upadek, k = Math.min(1, u.t / .55), e = 1 - (1 - k) ** 2, st = u.strona || Math.sign(b.fi) || 1, sl = u.v * .55 * (1 - Math.exp(-u.t * 1.5)) / 1.5, przez = u.co === 'Przez kierownicę'; let px = b.x + fw.x * sl, pz = b.z + fw.z * sl; if (u.strona) { px -= Math.sin(dr.wez(b.s, q2).th) * st * sl * .5; pz += Math.cos(q2.th) * st * sl * .5; } const ziem = Math.max(T.wys(px, pz), b.y - 60); kam.position.set(px, Math.max(ziem + .22, b.y + 1.42 * (1 - e) + .24 * e), pz); kam.rotation.set(gl.pitch - (przez ? Math.sin(Math.min(1, u.t / .8) * Math.PI) * 1.2 : 0) + e * .12, -(f + gl.yaw * (1 - e)) - Math.PI / 2 - st * e * .35, gl.roll - st * e * 1.25); g.rotation.z = -b.fi - st * e * 1.35; g.position.x += fw.x * sl * .7; g.position.z += fw.z * sl * .7; }
  kSi.copy(kam.position); qSi.copy(kam.quaternion); // agrafka: kamera wylatuje za plecy, na wyjściu wraca na kierownicę
  if (!b.upadek) { if (tyl.a === null) { const a = kamery.find(a => b.s > a - 13 - b.v * 1.15 && b.s < a + 10); if (a !== undefined && stan === 'jazda' && !spokojnie) tyl.a = a; } else if (b.s > tyl.a + 19 || b.s < tyl.a - 60) tyl.a = null; }
  tyl.m = clamp(tyl.m + (tyl.a !== null ? 1.75 : -1.6) * dt, 0, 1); let dth = b.th - tyl.th; dth = Math.atan2(Math.sin(dth), Math.cos(dth)); tyl.th = tyl.m > 0 ? tyl.th + dth * (1 - Math.exp(-dt * 3.4)) : b.th; b.relaks = stan === 'meta' ? 1 : 0; b.wiwat = stan === 'meta' && wys?.miejsce === 1 && b.v > 2 ? 1 : 0; kolarz.klatka(dt, b, podGore());
  if (tyl.m > 0) { const e = tyl.m * tyl.m * (3 - 2 * tyl.m), c = Math.cos(tyl.th), s = Math.sin(tyl.th), R = kam.aspect < 1 ? 4.8 : 3.5; k1.set(g.position.x - c * R, 0, g.position.z - s * R); k1.y = Math.max(g.position.y + 2.2 - b.spadek * 2.2, T.wys(k1.x, k1.z) + .75); k2.set(g.position.x + fw.x * 1.5, g.position.y + .92, g.position.z + fw.z * 1.5); km.lookAt(k1, k2, os); kq.setFromRotationMatrix(km); kr.setFromAxisAngle(oz, -b.fi * .24); kq.multiply(kr); k1.x += (Math.random() - .5) * b.trzesie * .02; kam.position.lerp(k1, e); kam.position.y += Math.sin(e * Math.PI) * .55; kam.quaternion.slerp(kq, e); }
  if (wys) { const chce = stan === 'meta' ? 1 : 0; lot.m = spokojnie && !chce ? 0 : clamp(lot.m + (chce ? (stan === 'start' ? 9 : .55) : -.5) * dt, 0, 1); if (lot.m > 0) { const e = lot.m * lot.m * (3 - 2 * lot.m), pion = kam.aspect < 1, meta_ = stan === 'meta', a = b.th + (meta_ ? 2.5 : 3.75) + Math.sin(zegar * .11) * (spokojnie ? 0 : .30), R = meta_ ? 7.5 : pion ? 12 : 8.2; 
    k1.set(b.x + Math.cos(a) * R, 0, b.z + Math.sin(a) * R); k1.y = Math.max(b.y + (meta_ ? 2.6 : 2.3) + Math.sin(zegar * .17) * .3, T.wys(k1.x, k1.z) + .9); const pr = meta_ ? 0 : 4.5, bok = meta_ || pion || telefon ? 0 : 3.2; k2.set(b.x + fw.x * pr + sx * bok, b.y + (pion ? -1.1 : .7), b.z + fw.z * pr + sz * bok); km.lookAt(k1, k2, os); kq.setFromRotationMatrix(km); kam.position.lerp(k1, e); kam.quaternion.slerp(kq, e); } }
  if (kam.near !== .06) { kam.near = .06; kam.updateProjectionMatrix(); } /* realizator przysuwa bliską płaszczyznę do długiego obiektywu */
  const pion = kam.aspect < 1, fov = Math.max((pion ? 82 : 63) + clamp(b.v - 6, 0, 21) * (pion ? .9 : 1.25), podGore() ? (pion ? 88 : 78) : 0); fovS += (fov - fovS) * a; if (Math.abs(fovS - kam.fov) > .05) { kam.fov = fovS; kam.updateProjectionMatrix(); }
  if (tv && stan === 'przejscie') tv.pozegnanie(dt); else if (tv && (stan === 'tv' || stan === 'jazda')) tv.klatka(dt, stan === 'tv' ? tv.tryb : 'jazda', { p: siodlo.p.copy(kam.position), q: siodlo.q.copy(kam.quaternion), fov: fovS });
  if (skup) skup.kamera({ p: siodlo.p.copy(kam.position), q: siodlo.q.copy(kam.quaternion), fov: kam.fov });
  kolarz.widok(kam, kSi, qSi, b.upadek);
}
// --- licznik na ekranie ---
let hT = 0; const H = Object.fromEntries(['v', 'czas', 'dys', 'agr', 'alt', 'pz', 'tz', 'fi', 'fiv', 'kr'].map(k => [k, $('#h-' + k)]));
function hud(t) {
  for (const [e, x, gr] of [[H.pz, bike.przod, bike.granP], [H.tz, bike.tyl, bike.granT]]) { const k = e.parentNode.parentNode, st = x < .12 || bike.v < 2 ? 0 : x > gr ? 2 : x > gr * .8 ? 1 : 0; e.style.transform = `scaleY(${x})`; e.nextElementSibling.style.bottom = clamp(gr, 0, 1) * 100 + '%'; if (k.st !== st) { k.st = st; k.classList.toggle('uwaga', st === 1); k.classList.toggle('zle', st === 2); const n = k.lastElementChild; n.textContent = st === 2 ? 'puść!' : n.dataset.n; } } H.fi.style.transform = `rotate(${bike.fi * 57.3}deg)`; H.kr.style.left = clamp((bike.s - p0()) / (dr.meta - p0()) * 100, 0, 100) + '%';
  if (t - hT < .09) return; hT = t; { const k = Math.round(bike.v * 3.6); H.v.textContent = k; H.v.className = k >= 75 ? 'ogien' : k >= 60 ? 'szybko' : ''; } H.czas.textContent = fmt(czas); H.dys.textContent = (Math.max(0, dr.meta - bike.s) / 1000).toFixed(1).replace('.', ',') + ' km do mety'; const n = dr.agrafki.filter(a => a < bike.s + 4).length, a = dr.agrafki[n]; H.agr.textContent = podGore() ? `Do szczytu ${Math.max(0, Math.round((T.j.szczyt - bike.s) / 10) * 10)} m` : a && a < dr.meta ? `Agrafka ${tr.numer(n - nPod)} za ${Math.max(0, Math.round((a - bike.s) / 10) * 10)} m` : tr.koniec; H.agr.classList.toggle('blisko', !podGore() && !!a && a - bike.s < 25 + bike.v * bike.v / 5.2 && a < dr.meta); H.alt.textContent = Math.round(bike.y / T.S) + ' m n.p.m.'; H.fiv.textContent = Math.abs(Math.round(bike.fi * 57.3)) + '°';
}
let nPod = 0; const p0 = () => T.j.start || 0; // nPod: agrafki podjazdu nie mają numerów
function profil() { const n = 160, a0 = p0(), dl = dr.meta - a0, P = []; let lo = 1e9, hi = -1e9; for (let i = 0; i <= n; i++) { const y = dr.wez(a0 + i / n * dl, {}).y; P.push(y); lo = Math.min(lo, y); hi = Math.max(hi, y); } $('#profil path').setAttribute('d', 'M0,40 ' + P.map((y, i) => `L${(i / n * 300).toFixed(1)},${(38 - (y - lo) / (hi - lo) * 34).toFixed(1)}`).join(' ') + ' L300,40Z'); $('#profil g').innerHTML = dr.agrafki.filter(a => a > a0 && a < dr.meta).map(a => `<line x1="${(a - a0) / dl * 300}" x2="${(a - a0) / dl * 300}" y1="36" y2="40"/>`).join(''); }

// --- punkty pomiaru i meta ---
const roz = r => (r < 0 ? '−' : '+') + (Math.abs(r) >= 60 ? fmt(Math.abs(r)) : Math.abs(r).toFixed(1).replace('.', ',') + ' s'), klasa = r => r === null ? '' : r <= 0 ? 'lepiej' : 'gorzej';
function meta() {
  if (wys) { wys.klatka(1 / 240, bike, czas, true); /* zapisuje moment przecięcia mety */ const mozna = pam.zapis; pam.zapis = mozna && tv.udzial > .97; const { nowy, rek0 } = pam.zapis ? pam.koniec(czas, upadki) : { nowy: false, rek0: null }; pam.zapis = mozna; if (wys.wynik().podium) kib?.konfetti?.(); tv.lot = null; const ile = tv.udzial; tv.ustaw('meta'); ekr.meta(wys.wynik(), czas, { nowy, przed: rek0 ? rek0.c : null }); tv.studio.wynik?.(wys.wynik(), tv.wersja, ile); if (pam.zapis && ile > .5) wys.zapisz?.(); pokaz('#hud', false); pokaz('#dotyk', false); pokaz(MET, true); return; }
}
function gleba() { const u = bike.upadek; u.zgl = true; upadki++; dz.lup(); $('#gleba b').textContent = u.co; $('#gleba span').textContent = u.rada; pokaz('#gleba', true); }
let mD = 0; function mijanie(dt) { // drzewa i słupki bariery świszczą obok, serce przyspiesza z prędkością
  const v = bike.v, i = Math.floor(bike.s); dz.serce(clamp((v - 13) / 9, 0, 1) * .75, 96 + clamp((v - 10) / 14, 0, 1) * 78); mD += v * dt; if (mD < 4) return; mD -= 4; if (v < 9) return; const w = clamp((v - 9) / 13, 0, 1);
  for (const st of [-1, 1]) if (swiat.brzeg[st][i] === 2) dz.swist(st, .10 + w * .34 * (Math.sign(bike.off) === st ? 1 : .55), 1500); else if (swiat.brzeg[st][i]) dz.swist(st, (.08 + w * .34) * (Math.sign(bike.off) === st ? 1 : .5), swiat.brzeg[st][i] === 1 ? 1150 : 520); else if (las && Math.random() < .42) dz.swist(st, (.07 + w * .30) * (.5 + Math.random() * .5), 700 + Math.random() * 500);
}
const bieg = { n: 0, t: 0, gong: false }; let kib = null; // kibice
let odd = 0; function oddech(dt) { // im mniej nóg i im mocniej pod górę, tym głośniej i szybciej
  const cel = stan === 'jazda' && !bike.upadek ? clamp((bike.moc - 230) / 260, 0, 1) * .45 + (1 - bike.nogi) * .55 : 0; odd += (cel - odd) * Math.min(1, dt * .7); dz.poziom('oddech', odd * odd * 1.1 * clamp(1.25 - bike.v / 22, .15, 1), .85 + odd * .4); if (podGore()) dz.serce(Math.max(odd * .5, (bike.glebia || 0) * .9), 110 + odd * 70);
  const gra = stan === 'jazda' && !bike.upadek, w = gra ? clamp((bike.moc - 180) / 420, 0, 1) : 0; dz.poziom('lancuch', w * .35 * clamp(1.3 - bike.v / 14, 0, 1), .8 + bike.v * .035); dz.poziom('smiglo', stan === 'pauza' ? 0 : podGore() ? 2.2 : .8);
  const bg = Math.floor(bike.v / 1.7 + (we.pedal > .75 ? .5 : 0)); if (gra && bike.moc > 60 && bg !== bieg.n && zegar - bieg.t > 1.1) { bieg.n = bg; bieg.t = zegar; dz.graj('bieg', .5, .94 + Math.random() * .12); }
  if (gra && !bieg.gong && bike.s > dr.meta - 1000) { bieg.gong = true; dz.graj('gong', .7); } if (kib) dz.tlum(kib.halasL || 0, kib.halasP || 0);
}
// za metą rower toczy się sam jeszcze kawałek, kamera zostaje i patrzy, jak dojeżdżają następni
function zaMeta(dt) { bike.v = Math.max(0, bike.v - (bike.v > 9 ? 5 : 2.6) * dt); bike.s = Math.min(dr.n - 40, bike.s + bike.v * dt); bike.off += (1.2 - bike.off) * dt; const p = dr.punkt(bike.s, bike.off, bike.p); bike.x = p.px; bike.y = p.py; bike.z = p.pz; bike.th = p.th; bike.spadek = p.spadek; bike.fi *= 1 - Math.min(1, dt * 4); bike.przod = bike.tyl = bike.moc = 0; }
const MOJA_SILA = 1.05; // o tyle mocniejszy jest Zaręba, gdy jedzie nim gracz, a nie automat w transmisji
const pom = { n: 0, t: 0, fps: 0 }; let ost = performance.now(), akum = 0, zegar = 0;
// finisz na styk: ostatnie metry płyną wolniej (zegar wyścigu też, więc nikt na tym nie traci)
function tempo() { if (tv?.nurkuje) return .7; if (skup?.m > 0) return skup.tempo; if (!wys || stan !== 'jazda' || spokojnie || bike.upadek) return 1; const d = dr.meta - bike.s; if (d > 16 || d < 0) return 1; return wys.jada.some(r => !r.gracz && !r.pomocnik && r.t === null && Math.abs(r.s - bike.s) < 7) ? .42 : 1; }
function klatka(now) {
  requestAnimationFrame(klatka); const surowe = (now - ost) / 1000; if (skup && stan !== 'pauza') skup.licz(Math.min(.05, surowe), stan === 'jazda' && !tv.nurkuje && !bike.upadek); if (skup) { dz.skupienie?.(skup.e); tv.skup = skup.e; } const dt = Math.min(.05, surowe) * tempo() * (['jazda', 'tv'].includes(stan) ? SZYBKO : 1); ost = now; zegar += dt; if (!bike || buduje) return; bike.sila = stan === 'jazda' && !tv?.nurkuje ? MOJA_SILA : 1;
  if (stan === 'przejscie') { akum = Math.min(.12, akum + dt); while (akum >= 1 / 120 && bike.s < dr.n - 60) { wys.tyk(bike, we, tv.pilot); akum -= 1 / 120; } }
  if (zywo()) {
    if (bike.upadek && stan === 'jazda' && !tv?.nurkuje) { bike.upadek.t += dt; czas += dt; if (wys) { akum += dt; while (akum >= 1 / 120) { wys.tyk(bike, we); akum -= 1 / 120; } czas = wys.czas; } if (bike.upadek.t > 1.5) { const s = Math.max(4, bike.s); if (wys) wys.wstan(bike); else { bike.reset(s, .8); bike.v = Math.max(5, Math.min(11, vBezp(dr, s) * .7)); } tyl.a = null; tyl.m = 0; bike.duch = 2; prz.wznow(s); gl.roll = 0; gl.yaw = 0; pokaz('#gleba', false); } }
    else { const au = automat(); tv?.licz(dt, !au); if (!au) par.has('bot') ? bot() : czytaj(dt); akum += dt; while (akum >= 1 / 120) { if (wys) wys.tyk(bike, we, au ? tv.pilot : null); else bike.krok(1 / 120, we); akum -= 1 / 120; } czas = wys ? wys.czas : czas + dt; pam.probka(bike.s, czas, bike.off, bike.przod + bike.tyl > .15, bike.v);
      if (bike.s >= dr.meta) { if (nr < 2) { if (tv.tryb === 'zapowiedz') zapowiedz(); else dalej(); } else { stan = 'meta'; poMecie = 0; meta(); } } else if (nr < 2 && !telefon && bike.s > dr.meta - 350 && tv.tryb !== 'zapowiedz') naZapas(trasa(nr + 1), wsp.wer).catch(() => {}); }
    if (stan === 'jazda') hud(zegar); else if (tv?.tryb === 'zapowiedz' && (bike.s > start0 + 330 || bike.upadek)) zapowiedz(); /* w tle leci w kółko początek */
  } else if (stan === 'start') { bike.v = 0; } else if (stan === 'meta' && wys) { zaMeta(dt); if ((poMecie += dt) > (tv?.kom ? 1 : 6) && !tv?.kom?.zajety) wys.radio(); /* dyrektor odzywa się, gdy komentator skończy */ tv?.poMecie(dt); }
  if (stan === 'powtorka') { pow.scena(dt, { wys, rw, kolarz, kib, pel, kam }); if (pow.koniec) poSkrocie(); else tv.studio.chwila?.(pow.chwila); if (kib) dz.tlum(kib.halasL || 0, kib.halasP || 0); } else {
  kamera(stan === 'pauza' ? 0 : dt); rw.dlonie.zegnij(bike.przod, bike.tyl); prz.klatka(stan === 'pauza' ? 0 : dt, bike, kam, fw, stan === 'jazda'); if (wys) { const d = stan === 'pauza' ? 0 : dt; wys.klatka(d, bike, czas, zywo() || stan === 'meta' || stan === 'przejscie'); if (wys.tlum) pel.klatka(d, wys.tlum, wys, kam); else pel.klatka(d, wys.peloton.s, wys.peloton.v || 0, kam); kib?.klatka(d, bike, kam, wys); for (const r of wys.wsz) if (r.k?.g.visible && k1.copy(r.k.g.position).setY(r.k.g.position.y + 1).distanceToSquared(kam.position) < (stan === 'tv' || stan === 'przejscie' ? .5 : tyl.m > .3 || lot.m > .3 || skup?.m > .1 ? 6.5 : .2)) r.k.g.visible = false; /* nikt nie wchodzi w obiektyw */ if (stan === 'jazda') { ekr.klatka(d, wys, bike, dr); podjazd(); } oddech(d); }
  if (zap && (zywo() && tv.tryb !== 'zapowiedz' || stan === 'meta' && poMecie < 2.5)) zap.probka(czas, wys, bike, stan === 'jazda'); }
  strz.klatka(dt, bike, stan === 'jazda' && !bike.upadek); if (bike.upadek && !bike.upadek.zgl) gleba(); rw.lic.rysuj(zegar, bike, T.S); swiat.klatka(kam, fw, zegar, stan === 'tv' || stan === 'powtorka' || stan === 'przejscie' ? tv.real.cel : undefined); if (las) { las.klatka(kam, zegar, stan === 'jazda' || stan === 'meta' ? undefined : tv?.real.cel); dz.poziom('ptaki', stan === 'jazda' ? .5 : .25); } dz.klatka(bike, stan === 'jazda' && !bike.upadek); try { dz.peleton?.(wys, bike, T, kam, pel?.wlasny); } catch (e) { if (!dz.zle) { dz.zle = true; console.warn('dźwięk peletonu', e.message); } } /* dźwięk nigdy nie zatrzymuje obrazu */ if (stan === 'jazda' && !bike.upadek) mijanie(dt); if (post) post.rysuj(R, scena, kam, bike, stan === 'jazda' && !tv?.nurkuje && !(skup?.m > 0), tyl.m); else R.render(scena, kam);
  pom.n++; pom.t += surowe; if (pom.t > 1) { pom.fps = pom.n / pom.t; pom.n = pom.t = 0; if (!par.has('dpr') && document.hasFocus()) { if (pom.proba) { if (pom.fps < pom.proba.fps * 1.07) { dpr = pom.proba.dpr; pom.stop = true; rozmiar(); } pom.proba = null; } else if (pom.fps < 48 && dpr > dprMin && !pom.stop) { pom.proba = { fps: pom.fps, dpr }; dpr = Math.max(dprMin, dpr * .88); rozmiar(); } /* niższa ostrość nie pomaga (np. limit 30 klatek na baterii): wraca pełna */ } }
}
// --- przełęcze: jedna naraz w pamięci ---
const trasa = i => { const x = TRASY[KOLEJ[i]]; return wsp?.brak?.has(x.id) ? ZASTEPCZY(x) : x; }, oddech_ = () => new Promise(r => setTimeout(r, 40));
function wsiadz(a) {
  A = a; ({ T, dr, scena, swiat, las, kamery, kib, wys, pel, strz, bike, prz, slad, tr } = a); start0 = par.has('s') && !tv ? +par.get('s') : a.start; scena.add(rw.g); nPod = dr.agrafki.filter(x => x < a.szczyt).length; bike.typ = wys.typ = typ; tyl.a = null; tyl.m = 0; lot.m = 0; dz.lista = tr.dzwieki; document.body.dataset.akt = nr + 1;
  { const r0 = wys.radio.bind(wys); wys.radio = () => { const r = r0(); if (r) dz.mow(r.klucz); return r; }; } naStart(); profil(); pam = new Pamiec(tr.pam || tr.id, dr.meta, !!tr.pam && !par.has('s') && (!par.has('bot') || par.has('zapis')));
  const o = { T, scena, dr, wys, bike, we, dz, kam, telefon, kib, start: start0, szczyt: a.szczyt, meta: a.meta, tr, akt: nr }; if (tv) tv.przesiadka(o); else tv = new Tv({ ...o, akcje: { wejdz, wlacz, oddaj, rozdzial, inny: zapowiedz, zmienKolarza, skrot, odAktu, jeszczeRaz: odNowa } }); ekr.przesiadka?.(o);
  zap = new Zapis(dr); skup?.zwolnij?.(); skup?.el?.remove(); skup = new Skupienie({ T, dr, kam, wys, bike, zaslony: tv.real.Z }); if (window.__gra) Object.assign(window.__gra, { prz, kib, wys, pel, strz, bike, dr, T, scena, swiat, las, kamery, pam, slad, tv, zap, skup, A });
}
async function przesiadz(i) {
  buduje = true; try { await oddech_(); if (A) { bike = null; A.zwolnij(R, rw.g); A = null; await oddech_(); } nr = i; const a = await cierpliwie(() => Akt.wczytaj(trasa(i), { ...wsp, typ })); wsiadz(a); kam.near = .06; bike.v = 5; kamera(1); swiat.klatka(kam, fw, 0); las?.klatka(kam, 0); await R.compileAsync(scena, kam); R.render(scena, kam); ost = performance.now(); akum = 0; } finally { buduje = false; }
}
// zerwana sieć: próbuje dalej coraz rzadziej, bo za przewijaniem i tak nic nie widać
async function cierpliwie(co) { for (let n = 1; ; n++) try { return await co(); } catch (e) { if (n > 6 || !/fetch|network|load|^teren /i.test(e.message)) throw e; /* błąd w kodzie: czekanie nie pomoże */ console.warn('wczytywanie, próba', n, e.message); await new Promise(r => setTimeout(r, 700 * n)); } }
// akt znika z pamięci razem ze swoją górą: zostaje po nim jedno zdjęcie na końcową tablicę
const zdjecia = []; function pamiatka() { try { zdjecia[nr] = zdjecie(zap, dr, tv.real, wys.dziennik, { wys, rw, kolarz, kib, pel, kam, R, scena, post, swiatlo: K => { swiat.klatka(K, 0, 0, tv.real.cel); las?.klatka?.(K, 0); } }); } catch (e) { zdjecia[nr] = null; console.warn('zdjęcie z przełęczy', e.message); } tv.zdjecia = zdjecia; }
// koniec granego kawałka: nudne kilometry lecą w skrócie, a pod spodem wymienia się świat
async function dalej() {
  const jechal = stan === 'jazda'; stan = 'przejscie'; kl.clear(); skup?.zgas?.(); pokaz('#hud', false); pokaz('#dotyk', false); pokaz('#gleba', false); dz.zamilknij?.('radio', .4); const po = poAkcie(et, wys), i = nr + 1, z = tv.ziarno; pamiatka(); tv.ustaw('przewijanie');
  try {
    const p = prze.graj({ akt: nr, nastepny: i, stan: po, wybory: wybory(po), kronika: w => { const k = miedzy(po, w).kronika; tv.kom.poWyborze?.(w, k); return k; }, auto: !jechal }); await prze.zaslona; await przesiadz(i); prze.gotowe(); const { wybor } = await p; etWej = miedzy(po, wybor).stan;
    czas = 0; upadki = 0; akum = 0; bieg.gong = false; tv.ustaw('tv'); stan = 'tv'; naStart(start0, z); tv.nowy(z); kib?.odNowa?.(); if (jechal) wejdz(); tv.zdjecia = zdjecia;
  } catch (e) { blad(e); }
}
// menu: etap od wybranej przełęczy, z typowym stanem na wejściu
async function odAktu(i, ziarno = tv.ziarno) { stan = 'laduje'; zdjecia.length = 0; pokaz(MET, false); pokaz('#hud', false); pokaz('#dotyk', false); etWej = i ? stanDla(i, ziarno, typ) : nowyEtap(ziarno, typ); try { if (i !== nr || !A) await przesiadz(i); tv.ziarno = ziarno; zapowiedz(); } catch (e) { blad(e); } }
function blad(e) { console.error(e); window.__blad = String(e.stack || e); pokaz('#start', true); $('#ladunek').textContent = 'Nie udało się wczytać: ' + e.message; }
(async () => {
  try {
    if (par.has('dpr')) { dpr = +par.get('dpr'); rozmiar(); } const wer = new URL(import.meta.url).search;
    await Promise.all([document.fonts.load('600 20px "Barlow Condensed"'), document.fonts.load('700 20px "Barlow Condensed"')]).catch(() => {});
    const brak = new Set(); wsp = { R, telefon, post: !!post, postep, dz, typ, wer, brak, pusto: par.has('pusto') }; const jest = await Promise.all([0, 1].map(i => fetch(TRASY[KOLEJ[i]].dat + wer, { method: 'HEAD' }).then(r => r.ok, () => false))); jest.forEach((ok, i) => { if (!ok) brak.add(KOLEJ[i]); });
    const [modele, ludzie, tg] = await Promise.all([wczytajModele(postep, []), wczytajKibicow(postep, telefon).catch(e => (console.warn('kibice', e.message), null)), wczytajKolarza(true)]); Object.assign(wsp, { modele, ludzie, logo: tg.plecy });
    rw = budujRower(scena); kolarz = zrobKolarza(rw.g); kolarz.zMna(false); postep(); ekr = new EkranWyscigu({ rewanz: odNowa, zmien: zmienKolarza, odAktu }); ekr.czekaj = () => !!tv?.kom?.spina; /* dyrektor nie wchodzi komentatorom w zdanie */ prze = new Przewijanie(document.body, { telefon, dz });
    wybor($('#kolarze'), KOLARZE, typ.id, id => { typ = KOLARZE[id]; try { localStorage.setItem('zjazd.kolarz', id); } catch { /* trudno */ } if (tv?.tryb === 'zapowiedz') { if (nr === 0) etWej = nowyEtap(tv.ziarno, typ); zapowiedz(); } });
    window.__gra = { RT: THREE.WebGLRenderTarget, HALF: THREE.HalfFloatType, Rower, vBezp, kolarz, rw, ekr, KOLARZE, kam, R, pom, odNowa, we, skrot, dalej, odAktu, punkty, get etap() { return et; }, get nr() { return nr; }, get buduje() { return buduje; }, get start0() { return start0; }, get stan() { return stan; }, get czas() { return czas; }, set czas(x) { czas = x; }, get upadki() { return upadki; }, tyl, ustaw(s, v = 0) { tyl.a = null; tyl.m = 0; bike.reset(s); wys.nowy(s, bike); bike.v = v; gl.yaw = 0; } };
    const z0 = ziarnoDnia(); etWej = nr ? stanDla(nr, z0, typ) : nowyEtap(z0, typ); await przesiadz(nr); zapowiedz(); document.body.classList.add('gotowe'); if (par.has('bot')) { stan = 'jazda'; tv.ustaw('jazda'); pokaz('#start', false); pokaz('#hud', true); if (telefon) pokaz('#dotyk', true); } window.__gotowe = true;
  } catch (e) { blad(e); }
})();
requestAnimationFrame(klatka);
