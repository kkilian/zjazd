import * as THREE from 'three';
import { Post } from './post.js';
import { Teren, budujSwiat, wczytajTekstury } from './swiat.js';
import { Rower, vBezp, G } from './fizyka.js';
import { budujRower } from './widok.js';
import { Dzwiek } from './dzwiek.js';
import { budujKolarza } from './kolarz.js';
import { Przeszkody, wczytajModele } from './przeszkody.js';
const $ = q => document.querySelector(q), par = new URLSearchParams(location.search), telefon = matchMedia('(pointer: coarse)').matches || par.has('dotyk'), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
if (telefon) document.body.classList.add('dotyk');
const plotno = $('canvas#gra'), R = new THREE.WebGLRenderer({ canvas: plotno, antialias: true, powerPreference: 'high-performance' });
R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = .92; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap;
const scena = new THREE.Scene(), kam = new THREE.PerspectiveCamera(66, 1, .06, 42000); kam.rotation.order = 'YXZ';
const post = telefon || par.has('bezpost') ? null : new Post();
let dpr = Math.min(devicePixelRatio || 1, telefon ? 1.5 : 1.35); const dprMin = telefon ? .8 : .75;
function rozmiar() { R.setPixelRatio(dpr); R.setSize(innerWidth, innerHeight, false); post?.rozmiar(R); kam.aspect = innerWidth / innerHeight; kam.updateProjectionMatrix(); } addEventListener('resize', rozmiar); rozmiar();

const we = { skret: 0, przod: 0, tyl: 0, pedal: 0, tuck: false }, kl = new Set(), dz = new Dzwiek();
const MAPA = { ArrowLeft: 'L', KeyA: 'L', ArrowRight: 'P', KeyD: 'P', Space: 'przod', ArrowDown: 'tyl', KeyS: 'tyl', ArrowUp: 'pedal', KeyW: 'pedal', ShiftLeft: 'tuck', ShiftRight: 'tuck' };
addEventListener('keydown', e => { if (MAPA[e.code]) { e.preventDefault(); kl.add(MAPA[e.code]); } if (e.repeat) return; if (stan === 'start' && (e.code === 'Space' || e.code === 'Enter')) { kl.clear(); ruszaj(); } else if (stan === 'meta' && (e.code === 'Space' || e.code === 'Enter')) { kl.clear(); odNowa(); } else if (e.code === 'KeyR' && stan !== 'start') odNowa(); else if (e.code === 'KeyM') { cicho = !cicho; dz.cisza(cicho); } else if ((e.code === 'Escape' || e.code === 'KeyP') && (stan === 'jazda' || stan === 'pauza')) pauza(stan === 'jazda'); });
addEventListener('keyup', e => { if (MAPA[e.code]) kl.delete(MAPA[e.code]); }); addEventListener('blur', () => { kl.clear(); if (stan === 'jazda' && !par.has('bot')) pauza(true); });
// dotyk: lewy kciuk skręca (przesuwanie), prawy trzyma hamulce
let ster = null, skretD = 0; const strefa = $('#ster');
strefa.addEventListener('pointerdown', e => { ster = { id: e.pointerId, x: e.clientX }; strefa.setPointerCapture(e.pointerId); $('#galka').style.cssText = `display:block;left:${e.clientX}px;top:${e.clientY}px`; });
strefa.addEventListener('pointermove', e => { if (ster?.id === e.pointerId) { skretD = clamp((e.clientX - ster.x) / 62, -1, 1); $('#galka i').style.transform = `translateX(${skretD * 34}px)`; } });
for (const n of ['pointerup', 'pointercancel']) strefa.addEventListener(n, e => { if (ster?.id === e.pointerId) { ster = null; skretD = 0; $('#galka').style.display = 'none'; $('#galka i').style.transform = ''; } });
for (const b of document.querySelectorAll('[data-k]')) { const k = b.dataset.k; b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture(e.pointerId); kl.add(k); b.classList.add('on'); }); for (const n of ['pointerup', 'pointercancel']) b.addEventListener(n, () => { kl.delete(k); b.classList.remove('on'); }); }
document.addEventListener('contextmenu', e => e.preventDefault());

let stan = 'laduje', cicho = false, T, dr, swiat, bike, rw, prz, kolarz, czas = 0, upadki = 0, hist = 0, gl = { yaw: 0, pitch: 0, roll: 0, y: 1.42, tr: 0 }, start0 = +(par.get('s') || 4), rekord = +(localStorage.getItem('zjazd.stelvio.rekord') || 0);
let zal = 0; const CEL = 23, postep = () => { zal++; $('#pasek i').style.width = Math.min(100, zal / CEL * 100) + '%'; };
const fmt = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0').replace('.', ',')}`;
const pokaz = (co, tak) => $(co).classList.toggle('jest', tak);

function ruszaj() { dz.start(); stan = 'jazda'; pokaz('#start', false); pokaz('#hud', true); if (telefon) { pokaz('#dotyk', true); document.documentElement.requestFullscreen?.().catch(() => {}); screen.orientation?.lock?.('landscape').catch(() => {}); } }
function odNowa() { tyl.a = null; tyl.m = 0; czas = 0; upadki = 0; bike.reset(start0); prz.nowaGra(); stan = 'jazda'; pokaz('#meta', false); pokaz('#pauza', false); pokaz('#gleba', false); }
function pauza(t) { stan = t ? 'pauza' : 'jazda'; pokaz('#pauza', t); }
$('#ruszaj').addEventListener('click', ruszaj); $('#jeszcze').addEventListener('click', odNowa); $('#wroc').addEventListener('click', () => pauza(false)); $('#stop').addEventListener('click', () => pauza(true));

function czytaj() { we.skret = clamp((kl.has('P') ? 1 : 0) - (kl.has('L') ? 1 : 0) + skretD, -1, 1); we.przod = kl.has('przod') ? 1 : 0; we.tyl = kl.has('tyl') ? 1 : 0; we.tuck = kl.has('tuck'); we.pedal = kl.has('pedal') ? 1 : (bike.v < 5.5 && !we.przod && !we.tyl ? .7 : 0);
  const pad = navigator.getGamepads?.().find(p => p?.connected); if (pad) { const a = pad.axes[0]; if (Math.abs(a) > .08) we.skret = clamp(a * 1.1, -1, 1); we.przod = Math.max(we.przod, pad.buttons[7]?.value || 0); we.tyl = Math.max(we.tyl, pad.buttons[6]?.value || 0); if (pad.buttons[0]?.pressed) we.pedal = 1; if (pad.buttons[5]?.pressed) we.tuck = true; } }
const bq = {}; function bot() { const L = Math.max(5, bike.v * .7), c = dr.wez(bike.s + L, bq), cel = dr.punkt(bike.s + L, 1 + Math.sign(c.k) * Math.min(1, Math.abs(c.k) * 14) * .9, {}), k = Math.atan2(cel.pz - bike.z, cel.px - bike.x) - bike.th, e = Math.atan2(Math.sin(k), Math.cos(k)), f = Math.atan(2 * Math.sin(e) / L * bike.v ** 2 / G), vb = vBezp(dr, bike.s + 2) * .92; we.skret = clamp((f - bike.fi) * 3, -1, 1); we.przod = bike.v > vb * 1.05 ? .8 : 0; we.tyl = bike.v > vb ? .8 : 0; we.pedal = bike.v < Math.min(vb - 2, 12) ? 1 : 0; we.tuck = bike.v < vb - 5 && bike.v > 11; }

const spokojnie = matchMedia('(prefers-reduced-motion: reduce)').matches || par.has('zoczu'), tyl = { m: 0, a: null, th: 0 }, k1 = new THREE.Vector3(), k2 = new THREE.Vector3(), os = new THREE.Vector3(0, 1, 0), oz = new THREE.Vector3(0, 0, 1), km = new THREE.Matrix4(), kq = new THREE.Quaternion(), kr = new THREE.Quaternion();
const fw = new THREE.Vector3(), q1 = {}, q2 = {}; let zb = 0, tG = 0;
function kamera(dt) {
  const b = bike, f = b.th, sx = -Math.sin(f), sz = Math.cos(f), nach = Math.atan(b.spadek); fw.set(Math.cos(f), 0, Math.sin(f));
  const g = rw.g; g.position.set(b.x, b.y, b.z); g.rotation.set(nach * .95, -f - Math.PI / 2, -b.fi); const skr = clamp(G * Math.tan(b.fi) / Math.max(b.v * b.v, 9) * .9, -.42, .42); rw.st.rotation.y = -skr * .8; rw.kolo.rotation.x -= b.v / .34 * dt; rw.klamki[0].rotation.x = b.przod * .26; rw.klamki[1].rotation.x = b.tyl * .26;
  // wzrok idzie w wyjście z zakrętu
  const L = 7 + b.v * .62; dr.punkt(b.s + L, 0, q1); let yaw = Math.atan2(q1.pz - b.z, q1.px - b.x) - f; yaw = clamp(Math.atan2(Math.sin(yaw), Math.cos(yaw)) * .78, -1.05, 1.05); const wz = Math.atan2(q1.py - b.y, L), a = 1 - Math.exp(-dt * 6.5);
  gl.yaw += (yaw - gl.yaw) * a; gl.pitch += ((nach * .55 + wz * .45) - .13 - b.przod * .035 + b.tuck * .035 - b.uniesienie * .5 - gl.pitch) * (1 - Math.exp(-dt * 8)); gl.roll += (-b.fi * .52 - gl.roll) * (1 - Math.exp(-dt * 11)); gl.y += ((1.44 - .23 * b.tuck - .03 * b.przod) - gl.y) * a;
  tG += dt * (9 + b.v); const tr = b.trzesie + (b.blokTyl ? .5 : 0) + b.otarcie * .7, d = .0016 * Math.min(1, b.v / 18), ty = (Math.sin(tG * 2.9) * d + Math.sin(tG * 7.3) * d * .6) + (Math.random() - .5) * tr * .03, h = gl.y, bok = Math.sin(b.fi) * h * .86, prz = .02 + b.tuck * .10;
  if (!b.upadek) { kam.position.set(b.x + sx * bok + fw.x * prz, b.y + Math.cos(b.fi) * h * .98 + .02 + ty - prz * .08, b.z + sz * bok + fw.z * prz); kam.rotation.set(gl.pitch + (Math.random() - .5) * tr * .006, -(f + gl.yaw) - Math.PI / 2, gl.roll + (b.blokTyl ? Math.sin(tG * 1.7) * .02 : 0)); }
  else { const u = b.upadek, k = Math.min(1, u.t / .55), e = 1 - (1 - k) ** 2, st = u.strona || Math.sign(b.fi) || 1, sl = u.v * .55 * (1 - Math.exp(-u.t * 1.5)) / 1.5, przez = u.co === 'Przez kierownicę'; let px = b.x + fw.x * sl, pz = b.z + fw.z * sl; if (u.strona) { px -= Math.sin(dr.wez(b.s, q2).th) * st * sl * .5; pz += Math.cos(q2.th) * st * sl * .5; } const ziem = Math.max(T.wys(px, pz), b.y - 60); kam.position.set(px, Math.max(ziem + .22, b.y + 1.42 * (1 - e) + .24 * e), pz); kam.rotation.set(gl.pitch - (przez ? Math.sin(Math.min(1, u.t / .8) * Math.PI) * 1.2 : 0) + e * .12, -(f + gl.yaw * (1 - e)) - Math.PI / 2 - st * e * .35, gl.roll - st * e * 1.25); g.rotation.z = -b.fi - st * e * 1.35; g.position.x += fw.x * sl * .7; g.position.z += fw.z * sl * .7; }
  // agrafka: kamera wylatuje za plecy, na wyjściu wraca na kierownicę
  if (!b.upadek) { if (tyl.a === null) { const a = dr.agrafki.find(a => a < dr.meta && b.s > a - 13 - b.v * 1.15 && b.s < a + 10); if (a !== undefined && stan === 'jazda' && !spokojnie) tyl.a = a; } else if (b.s > tyl.a + 19 || b.s < tyl.a - 60) tyl.a = null; }
  tyl.m = clamp(tyl.m + (tyl.a !== null ? 1.75 : -1.6) * dt, 0, 1); let dth = b.th - tyl.th; dth = Math.atan2(Math.sin(dth), Math.cos(dth)); tyl.th = tyl.m > 0 ? tyl.th + dth * (1 - Math.exp(-dt * 3.4)) : b.th; const zaMna = tyl.m > .24; kolarz.g.visible = zaMna; rw.zOczu(!zaMna); if (zaMna) kolarz.klatka(dt, b);
  if (tyl.m > 0) { const e = tyl.m * tyl.m * (3 - 2 * tyl.m), c = Math.cos(tyl.th), s = Math.sin(tyl.th), R = kam.aspect < 1 ? 5.4 : 4.1; k1.set(g.position.x - c * R, 0, g.position.z - s * R); k1.y = Math.max(g.position.y + 1.95 - b.spadek * 2.2, T.wys(k1.x, k1.z) + .75); k2.set(g.position.x + fw.x * 1.5, g.position.y + .92, g.position.z + fw.z * 1.5); km.lookAt(k1, k2, os); kq.setFromRotationMatrix(km); kr.setFromAxisAngle(oz, -b.fi * .24); kq.multiply(kr); k1.x += (Math.random() - .5) * b.trzesie * .02; kam.position.lerp(k1, e); kam.position.y += Math.sin(e * Math.PI) * .55; kam.quaternion.slerp(kq, e); }
  const pion = kam.aspect < 1, fov = (pion ? 82 : 62) + clamp(b.v - 6, 0, 20) * .85; if (Math.abs(fov - kam.fov) > .05) { kam.fov += (fov - kam.fov) * a; kam.updateProjectionMatrix(); }
}
// --- licznik na ekranie ---
let hT = 0; const H = Object.fromEntries(['v', 'czas', 'dys', 'agr', 'alt', 'pz', 'tz', 'fi', 'fiv', 'kr'].map(k => [k, $('#h-' + k)]));
function hud(t) {
  H.pz.style.transform = `scaleY(${bike.przod})`; H.tz.style.transform = `scaleY(${bike.tyl})`; H.pz.parentNode.classList.toggle('zle', bike.uniesienie > .12 || bike.nadP > .05); H.tz.parentNode.classList.toggle('zle', bike.blokTyl); H.fi.style.transform = `rotate(${bike.fi * 57.3}deg)`; H.kr.style.left = clamp(bike.s / dr.meta * 100, 0, 100) + '%';
  if (t - hT < .09) return; hT = t; H.v.textContent = Math.round(bike.v * 3.6); H.czas.textContent = fmt(czas); H.dys.textContent = (Math.max(0, dr.meta - bike.s) / 1000).toFixed(1).replace('.', ',') + ' km do mety'; const n = dr.agrafki.filter(a => a < bike.s + 4).length, a = dr.agrafki[n]; H.agr.textContent = a && a < dr.meta ? `Agrafka ${48 - n} za ${Math.max(0, Math.round((a - bike.s) / 10) * 10)} m` : 'Ostatnia prosta'; H.agr.classList.toggle('blisko', !!a && a - bike.s < 25 + bike.v * bike.v / 5.2 && a < dr.meta); H.alt.textContent = Math.round(bike.y / T.S) + ' m n.p.m.'; H.fiv.textContent = Math.abs(Math.round(bike.fi * 57.3)) + '°';
}
function profil() { const n = 160, P = []; let lo = 1e9, hi = -1e9; for (let i = 0; i <= n; i++) { const y = dr.wez(i / n * dr.meta, {}).y; P.push(y); lo = Math.min(lo, y); hi = Math.max(hi, y); } $('#profil path').setAttribute('d', 'M0,40 ' + P.map((y, i) => `L${(i / n * 300).toFixed(1)},${(38 - (y - lo) / (hi - lo) * 34).toFixed(1)}`).join(' ') + ' L300,40Z'); $('#profil g').innerHTML = dr.agrafki.filter(a => a < dr.meta).map(a => `<line x1="${a / dr.meta * 300}" x2="${a / dr.meta * 300}" y1="36" y2="40"/>`).join(''); }

function gleba() { const u = bike.upadek; u.zgl = true; upadki++; dz.lup(); $('#gleba b').textContent = u.co; $('#gleba span').textContent = u.rada; pokaz('#gleba', true); }
const pom = { n: 0, t: 0, fps: 0 }; let ost = performance.now(), akum = 0, zegar = 0;
function klatka(now) {
  requestAnimationFrame(klatka); const surowe = (now - ost) / 1000, dt = Math.min(.05, surowe); ost = now; zegar += dt; if (!bike) return;
  if (stan === 'jazda') {
    if (bike.upadek) { bike.upadek.t += dt; czas += dt; if (bike.upadek.t > 2.6) { const s = Math.max(4, bike.s - 14); bike.reset(s, .8); tyl.a = null; tyl.m = 0; bike.v = 3; bike.duch = 2; prz.wznow(s); gl.roll = 0; gl.yaw = 0; pokaz('#gleba', false); } }
    else { par.has('bot') ? bot() : czytaj(); akum += dt; while (akum >= 1 / 120) { bike.krok(1 / 120, we); akum -= 1 / 120; } czas += dt; 
      if (bike.s >= dr.meta) { stan = 'meta'; const nowy = !rekord || czas < rekord; if (nowy && start0 < 10 && !par.has('bot')) { rekord = czas; localStorage.setItem('zjazd.stelvio.rekord', czas); } $('#m-czas').textContent = fmt(czas); $('#m-info').textContent = `Upadki: ${upadki}. ` + (nowy ? 'To Twój rekord.' : `Rekord: ${fmt(rekord)}.`); pokaz('#meta', true); } }
    hud(zegar);
  } else if (stan === 'start') { bike.v = 0; }
  kamera(stan === 'pauza' ? 0 : dt); rw.dlonie.zegnij(bike.przod, bike.tyl); prz.klatka(stan === 'pauza' ? 0 : dt, bike, kam, fw, stan === 'jazda'); if (bike.upadek && !bike.upadek.zgl) gleba(); rw.lic.rysuj(zegar, bike, T.S); swiat.klatka(kam, fw, zegar); dz.klatka(bike, stan === 'jazda' && !bike.upadek); if (post) post.rysuj(R, scena, kam, bike, stan === 'jazda', tyl.m); else R.render(scena, kam);
  pom.n++; pom.t += surowe; if (pom.t > 1) { pom.fps = pom.n / pom.t; pom.n = pom.t = 0; if (!par.has('dpr') && document.hasFocus()) { if (pom.fps < 48 && dpr > dprMin) { dpr = Math.max(dprMin, dpr * .88); rozmiar(); } } }
}
(async () => {
  try {
    if (par.has('dpr')) { dpr = +par.get('dpr'); rozmiar(); }
    await Promise.all([document.fonts.load('600 20px "Barlow Condensed"'), document.fonts.load('700 20px "Barlow Condensed"')]).catch(() => {});
    const [t, tex, modele] = await Promise.all([Teren.wczytaj('teren.dat').then(t => (postep(), t)), wczytajTekstury(R, postep, telefon), wczytajModele(postep)]); T = t; dr = T.droga; scena.environment = tex.env; scena.environmentIntensity = .55; const uS = Math.atan2(T.sun.z, T.sun.x) / (2 * Math.PI) + .5, obrot = .5952 - uS; scena.environmentRotation.y = obrot * Math.PI * 2;
    swiat = budujSwiat(T, tex, scena, { post: !!post, obrot, cien: telefon ? 1024 : 2048 }); postep(); rw = budujRower(scena); kolarz = budujKolarza(rw.g); kolarz.g.visible = false; bike = new Rower(dr); bike.scena = (s, st) => { const b = swiat.brzeg[st][Math.floor(s)]; return b === 1 ? 'Prosto w murek' : b === 2 ? 'Prosto w barierę' : 'Prosto w skały'; }; bike.reset(start0); prz = new Przeszkody(T, scena, modele, tex, dz, telefon, swiat.brzeg); profil(); if (rekord) $('#rek').textContent = 'Twój rekord: ' + fmt(rekord);
    window.__gra = { Rower, vBezp, prz, bike, dr, T, kam, scena, R, pom, swiat, we, get stan() { return stan; }, get czas() { return czas; }, get upadki() { return upadki; }, tyl, ustaw(s, v = 0) { tyl.a = null; tyl.m = 0; bike.reset(s); bike.v = v; gl.yaw = 0; } };
    kamera(1); swiat.klatka(kam, fw, 0); R.compile(scena, kam); R.render(scena, kam); stan = 'start'; document.body.classList.add('gotowe'); if (par.has('bot')) { stan = 'jazda'; pokaz('#start', false); pokaz('#hud', true); if (telefon) pokaz('#dotyk', true); } window.__gotowe = true;
  } catch (e) { console.error(e); $('#ladunek').textContent = 'Nie udało się wczytać gry: ' + e.message; window.__blad = String(e.stack || e); }
})();
requestAnimationFrame(klatka);
