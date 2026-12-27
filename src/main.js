import * as THREE from 'three';
import { Post } from './post.js';
import { Teren, budujSwiat, wczytajTekstury } from './swiat.js';
import { Rower, vBezp, G } from './fizyka.js';
import { budujRower } from './widok.js';
import { Dzwiek } from './dzwiek.js';
import { Rywal } from './rywal.js';
import { Strzalki } from './strzalki.js';
import { wczytajKolarza, zrobKolarza } from './kolarz.js';
import { TRASY } from './trasy.js';
import { Pamiec } from './pamiec.js';
import { bramki, Slad } from './punkty.js';
import { Las, domy } from './las.js';
import { Przeszkody, wczytajModele } from './przeszkody.js';
const $ = q => document.querySelector(q), par = new URLSearchParams(location.search), telefon = matchMedia('(pointer: coarse)').matches || par.has('dotyk'), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const tr = TRASY[par.get('trasa')] || TRASY.rownica; document.title = 'Zjazd: ' + tr.nazwa; $('#t-nad').textContent = tr.nad; $('#t-naz').textContent = tr.nazwa; $('#t-npm').textContent = tr.npm; $('#t-opis').textContent = tr.opis; $('#trasy').innerHTML = Object.values(TRASY).map(t => `<a href="?trasa=${t.id}"${t === tr ? ' aria-current="page"' : ''}><b>${t.nazwa}</b><span>${t.skrot}</span></a>`).join('');
if (telefon) document.body.classList.add('dotyk');
const plotno = $('canvas#gra'), R = new THREE.WebGLRenderer({ canvas: plotno, antialias: true, powerPreference: 'high-performance' });
R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = .92; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap;
const scena = new THREE.Scene(), kam = new THREE.PerspectiveCamera(66, 1, .06, 42000); kam.rotation.order = 'YXZ';
const post = telefon || par.has('bezpost') ? null : new Post();
let dpr = Math.min(devicePixelRatio || 1, telefon ? 1.5 : 1.35); const dprMin = telefon ? .8 : .75;
function rozmiar() { R.setPixelRatio(dpr); R.setSize(innerWidth, innerHeight, false); post?.rozmiar(R); kam.aspect = innerWidth / innerHeight; kam.updateProjectionMatrix(); } addEventListener('resize', rozmiar); rozmiar();

const we = { skret: 0, przod: 0, tyl: 0, pedal: 0, tuck: false }, kl = new Set(), dz = new Dzwiek(); dz.lista = tr.dzwieki;
const MAPA = { ArrowLeft: 'L', KeyA: 'L', ArrowRight: 'P', KeyD: 'P', Space: 'przod', ArrowDown: 'tyl', KeyS: 'tyl', ArrowUp: 'pedal', KeyW: 'pedal', ShiftLeft: 'tuck', ShiftRight: 'tuck' };
addEventListener('keydown', e => { if (MAPA[e.code]) { e.preventDefault(); kl.add(MAPA[e.code]); } if (e.repeat) return; if (stan === 'start' && (e.code === 'Space' || e.code === 'Enter')) { kl.clear(); ruszaj(); } else if (stan === 'meta' && (e.code === 'Space' || e.code === 'Enter')) { kl.clear(); odNowa(); } else if (e.code === 'KeyR' && stan !== 'start') odNowa(); else if (e.code === 'KeyL') slad?.przelacz(); else if (e.code === 'KeyM') { cicho = !cicho; dz.cisza(cicho); } else if ((e.code === 'Escape' || e.code === 'KeyP') && (stan === 'jazda' || stan === 'pauza')) pauza(stan === 'jazda'); });
addEventListener('keyup', e => { if (MAPA[e.code]) kl.delete(MAPA[e.code]); }); addEventListener('blur', () => { kl.clear(); if (stan === 'jazda' && !par.has('bot')) pauza(true); });
// dotyk: lewy kciuk skręca (przesuwanie), prawy trzyma hamulce
let ster = null, skretD = 0; const strefa = $('#ster');
strefa.addEventListener('pointerdown', e => { ster = { id: e.pointerId, x: e.clientX }; strefa.setPointerCapture(e.pointerId); $('#galka').style.cssText = `display:block;left:${e.clientX}px;top:${e.clientY}px`; });
strefa.addEventListener('pointermove', e => { if (ster?.id === e.pointerId) { skretD = clamp((e.clientX - ster.x) / 62, -1, 1); $('#galka i').style.transform = `translateX(${skretD * 34}px)`; } });
for (const n of ['pointerup', 'pointercancel']) strefa.addEventListener(n, e => { if (ster?.id === e.pointerId) { ster = null; skretD = 0; $('#galka').style.display = 'none'; $('#galka i').style.transform = ''; } });
for (const b of document.querySelectorAll('[data-k]')) { const k = b.dataset.k; b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture(e.pointerId); kl.add(k); b.classList.add('on'); }); for (const n of ['pointerup', 'pointercancel']) b.addEventListener(n, () => { kl.delete(k); b.classList.remove('on'); }); }
document.addEventListener('contextmenu', e => e.preventDefault());

let stan = 'laduje', cicho = false, T, dr, swiat, bike, rw, prz, kolarz, rywal, strz, las, kamery = [], czas = 0, upadki = 0, hist = 0, gl = { yaw: 0, pitch: 0, roll: 0, y: 1.42, tr: 0 }, start0 = +(par.get('s') || 4), pam, slad, pT = 0; let punkty = Array.isArray(tr.punkty) ? tr.punkty : [];
let zal = 0; const CEL = tr.modele.length + 17, postep = () => { zal++; $('#pasek i').style.width = Math.min(100, zal / CEL * 100) + '%'; };
const fmt = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0').replace('.', ',')}`;
const pokaz = (co, tak) => $(co).classList.toggle('jest', tak);

function ruszaj() { dz.start(); stan = 'jazda'; pokaz('#start', false); pokaz('#hud', true); if (telefon) { pokaz('#dotyk', true); document.documentElement.requestFullscreen?.().catch(() => {}); screen.orientation?.lock?.('landscape').catch(() => {}); } }
function odNowa() { if (stan !== 'meta') pam.porzuc(); pam.nowa(); if (punkty.length) slad.ustaw(pam.d.ost); pokaz('#punkt', false); tyl.a = null; tyl.m = 0; czas = 0; upadki = 0; bike.reset(start0); rywal?.nowa(start0); prz.nowaGra(); stan = 'jazda'; pokaz('#hud', true); if (telefon) pokaz('#dotyk', true); pokaz('#meta', false); pokaz('#pauza', false); pokaz('#gleba', false); }
function pauza(t) { stan = t ? 'pauza' : 'jazda'; pokaz('#pauza', t); }
$('#ruszaj').addEventListener('click', ruszaj); $('#jeszcze').addEventListener('click', odNowa); $('#wroc').addEventListener('click', () => pauza(false)); $('#stop').addEventListener('click', () => pauza(true));

function czytaj() { we.skret = clamp((kl.has('P') ? 1 : 0) - (kl.has('L') ? 1 : 0) + skretD, -1, 1); we.wprost = ster !== null; we.przod = kl.has('przod') ? 1 : 0; we.tyl = kl.has('tyl') ? 1 : 0; we.tuck = kl.has('tuck'); we.pedal = kl.has('pedal') ? 1 : (bike.v < 5.5 && !we.przod && !we.tyl ? .7 : 0);
  const pad = navigator.getGamepads?.().find(p => p?.connected); if (pad) { const a = pad.axes[0]; if (Math.abs(a) > .08) { we.skret = clamp(a * 1.1, -1, 1); we.wprost = true; } we.przod = Math.max(we.przod, pad.buttons[7]?.value || 0); we.tyl = Math.max(we.tyl, pad.buttons[6]?.value || 0); if (pad.buttons[0]?.pressed) we.pedal = 1; if (pad.buttons[5]?.pressed) we.tuck = true; } }
const bq = {}; function bot() { const L = Math.max(5, bike.v * .7), c = dr.wez(bike.s + L, bq), cel = dr.punkt(bike.s + L, 1 + Math.sign(c.k) * Math.min(1, Math.abs(c.k) * 14) * .9, {}), k = Math.atan2(cel.pz - bike.z, cel.px - bike.x) - bike.th, e = Math.atan2(Math.sin(k), Math.cos(k)), f = Math.atan(2 * Math.sin(e) / L * bike.v ** 2 / G), vb = vBezp(dr, bike.s + 2) * .92; we.skret = clamp((f - bike.fi) * 3, -1, 1); we.przod = bike.v > vb * 1.05 ? .8 : 0; we.tyl = bike.v > vb ? .8 : 0; we.pedal = bike.v < Math.min(vb - 2, 12) ? 1 : 0; we.tuck = bike.v < vb - 5 && bike.v > 11; }

const spokojnie = matchMedia('(prefers-reduced-motion: reduce)').matches || par.has('zoczu'), tyl = { m: 0, a: null, th: 0 }, k1 = new THREE.Vector3(), k2 = new THREE.Vector3(), os = new THREE.Vector3(0, 1, 0), oz = new THREE.Vector3(0, 0, 1), km = new THREE.Matrix4(), kq = new THREE.Quaternion(), kr = new THREE.Quaternion();
const fw = new THREE.Vector3(), q1 = {}, q2 = {}, q3 = {}; let zb = 0, tG = 0;
function kamera(dt) {
  const b = bike, f = b.th, sx = -Math.sin(f), sz = Math.cos(f), nach = Math.atan(b.spadek); fw.set(Math.cos(f), 0, Math.sin(f));
  const g = rw.g; g.position.set(b.x, b.y, b.z); g.rotation.set(nach * .95, -f - Math.PI / 2, -b.fi); const skr = clamp(G * Math.tan(b.fi) / Math.max(b.v * b.v, 9) * .9, -.42, .42); rw.st.rotation.y = -skr * .12 - b.ster * .035; rw.kolo.rotation.x -= b.v / .34 * dt; rw.klamki[0].rotation.x = b.przod * .26; rw.klamki[1].rotation.x = b.tyl * .26;
  // wzrok zagląda w zakręt według kształtu drogi, ale nigdy nie odkręca skrętu gracza
  const L = 7 + b.v * .62; dr.punkt(b.s, 0, q3); dr.punkt(b.s + L, 0, q1); let yaw = Math.atan2(q1.pz - q3.pz, q1.px - q3.px) - q3.th; yaw = clamp(Math.atan2(Math.sin(yaw), Math.cos(yaw)) * .7 + b.ster * .05, -1.05, 1.05); const wz = Math.atan2(q1.py - b.y, L), a = 1 - Math.exp(-dt * 6.5);
  gl.yaw += (yaw - gl.yaw) * a; gl.pitch += ((nach * .55 + wz * .45) - .13 - b.przod * .035 + b.tuck * .035 - b.uniesienie * .5 - gl.pitch) * (1 - Math.exp(-dt * 8)); gl.roll += (-b.fi * .52 - gl.roll) * (1 - Math.exp(-dt * 11)); gl.y += ((1.36 - .24 * b.tuck - .03 * b.przod) - gl.y) * a;
  tG += dt * (9 + b.v); const tr = b.trzesie + (b.blokTyl ? .5 : 0) + b.otarcie * .7, d = .0016 * Math.min(1, b.v / 18), ty = (Math.sin(tG * 2.9) * d + Math.sin(tG * 7.3) * d * .6) + (Math.random() - .5) * tr * .03, h = gl.y, bok = Math.sin(b.fi) * h * .86, prz = .02 + b.tuck * .10;
  if (!b.upadek) { kam.position.set(b.x + sx * bok + fw.x * prz, b.y + Math.cos(b.fi) * h * .98 + .02 + ty - prz * .08, b.z + sz * bok + fw.z * prz); kam.rotation.set(gl.pitch + (Math.random() - .5) * tr * .006, -(f + gl.yaw) - Math.PI / 2, gl.roll + (b.blokTyl ? Math.sin(tG * 1.7) * .02 : 0)); }
  else { const u = b.upadek, k = Math.min(1, u.t / .55), e = 1 - (1 - k) ** 2, st = u.strona || Math.sign(b.fi) || 1, sl = u.v * .55 * (1 - Math.exp(-u.t * 1.5)) / 1.5, przez = u.co === 'Przez kierownicę'; let px = b.x + fw.x * sl, pz = b.z + fw.z * sl; if (u.strona) { px -= Math.sin(dr.wez(b.s, q2).th) * st * sl * .5; pz += Math.cos(q2.th) * st * sl * .5; } const ziem = Math.max(T.wys(px, pz), b.y - 60); kam.position.set(px, Math.max(ziem + .22, b.y + 1.42 * (1 - e) + .24 * e), pz); kam.rotation.set(gl.pitch - (przez ? Math.sin(Math.min(1, u.t / .8) * Math.PI) * 1.2 : 0) + e * .12, -(f + gl.yaw * (1 - e)) - Math.PI / 2 - st * e * .35, gl.roll - st * e * 1.25); g.rotation.z = -b.fi - st * e * 1.35; g.position.x += fw.x * sl * .7; g.position.z += fw.z * sl * .7; }
  // agrafka: kamera wylatuje za plecy, na wyjściu wraca na kierownicę
  if (!b.upadek) { if (tyl.a === null) { const a = kamery.find(a => b.s > a - 13 - b.v * 1.15 && b.s < a + 10); if (a !== undefined && stan === 'jazda' && !spokojnie) tyl.a = a; } else if (b.s > tyl.a + 19 || b.s < tyl.a - 60) tyl.a = null; }
  tyl.m = clamp(tyl.m + (tyl.a !== null ? 1.75 : -1.6) * dt, 0, 1); let dth = b.th - tyl.th; dth = Math.atan2(Math.sin(dth), Math.cos(dth)); tyl.th = tyl.m > 0 ? tyl.th + dth * (1 - Math.exp(-dt * 3.4)) : b.th; const zaMna = tyl.m > .24; kolarz.zMna(zaMna); rw.zOczu(!zaMna); kolarz.klatka(dt, b);
  if (tyl.m > 0) { const e = tyl.m * tyl.m * (3 - 2 * tyl.m), c = Math.cos(tyl.th), s = Math.sin(tyl.th), R = kam.aspect < 1 ? 4.8 : 3.5; k1.set(g.position.x - c * R, 0, g.position.z - s * R); k1.y = Math.max(g.position.y + 2.2 - b.spadek * 2.2, T.wys(k1.x, k1.z) + .75); k2.set(g.position.x + fw.x * 1.5, g.position.y + .92, g.position.z + fw.z * 1.5); km.lookAt(k1, k2, os); kq.setFromRotationMatrix(km); kr.setFromAxisAngle(oz, -b.fi * .24); kq.multiply(kr); k1.x += (Math.random() - .5) * b.trzesie * .02; kam.position.lerp(k1, e); kam.position.y += Math.sin(e * Math.PI) * .55; kam.quaternion.slerp(kq, e); }
  const pion = kam.aspect < 1, fov = (pion ? 82 : 63) + clamp(b.v - 6, 0, 21) * (pion ? .9 : 1.25); if (Math.abs(fov - kam.fov) > .05) { kam.fov += (fov - kam.fov) * a; kam.updateProjectionMatrix(); }
}
// --- licznik na ekranie ---
let hT = 0; const H = Object.fromEntries(['v', 'czas', 'dys', 'agr', 'alt', 'pz', 'tz', 'fi', 'fiv', 'kr', 'ryw'].map(k => [k, $('#h-' + k)]));
function hud(t) {
  for (const [e, x, gr] of [[H.pz, bike.przod, bike.granP], [H.tz, bike.tyl, bike.granT]]) { const k = e.parentNode.parentNode, st = x < .12 || bike.v < 2 ? 0 : x > gr ? 2 : x > gr * .8 ? 1 : 0; e.style.transform = `scaleY(${x})`; e.nextElementSibling.style.bottom = clamp(gr, 0, 1) * 100 + '%'; if (k.st !== st) { k.st = st; k.classList.toggle('uwaga', st === 1); k.classList.toggle('zle', st === 2); const n = k.lastElementChild; n.textContent = st === 2 ? 'puść!' : n.dataset.n; } } H.fi.style.transform = `rotate(${bike.fi * 57.3}deg)`; H.kr.style.left = clamp((bike.s - p0()) / (dr.meta - p0()) * 100, 0, 100) + '%';
  if (t - hT < .09) return; hT = t; { const k = Math.round(bike.v * 3.6); H.v.textContent = k; H.v.className = k >= 75 ? 'ogien' : k >= 60 ? 'szybko' : ''; } if (rywal) { const d = Math.round(rywal.s - bike.s), e = H.ryw; e.textContent = d > 0 ? (rywal.atak ? `Rywal ucieka, ${d} m` : rywal.slaby && d < 40 ? `Rywal słabnie, ${d} m` : `Rywal ${d} m przed Tobą`) : `Prowadzisz o ${-d} m`; e.className = d > 0 ? 'gorzej' : 'lepiej'; } H.czas.textContent = fmt(czas); { const d = punkty.length ? pam.roznica(bike.s, czas) : null, e = $('#h-roz'); e.textContent = d === null ? '' : roz(d); e.className = klasa(d); } H.dys.textContent = (Math.max(0, dr.meta - bike.s) / 1000).toFixed(1).replace('.', ',') + ' km do mety'; const n = dr.agrafki.filter(a => a < bike.s + 4).length, a = dr.agrafki[n]; H.agr.textContent = a && a < dr.meta ? `Agrafka ${tr.numer(n)} za ${Math.max(0, Math.round((a - bike.s) / 10) * 10)} m` : tr.koniec; H.agr.classList.toggle('blisko', !!a && a - bike.s < 25 + bike.v * bike.v / 5.2 && a < dr.meta); H.alt.textContent = Math.round(bike.y / T.S) + ' m n.p.m.'; H.fiv.textContent = Math.abs(Math.round(bike.fi * 57.3)) + '°';
}
const p0 = () => T.j.start || 0;
function profil() { const n = 160, a0 = p0(), dl = dr.meta - a0, P = []; let lo = 1e9, hi = -1e9; for (let i = 0; i <= n; i++) { const y = dr.wez(a0 + i / n * dl, {}).y; P.push(y); lo = Math.min(lo, y); hi = Math.max(hi, y); } $('#profil path').setAttribute('d', 'M0,40 ' + P.map((y, i) => `L${(i / n * 300).toFixed(1)},${(38 - (y - lo) / (hi - lo) * 34).toFixed(1)}`).join(' ') + ' L300,40Z'); $('#profil g').innerHTML = dr.agrafki.filter(a => a > a0 && a < dr.meta).map(a => `<line x1="${(a - a0) / dl * 300}" x2="${(a - a0) / dl * 300}" y1="36" y2="40"/>`).join(''); }

// --- punkty pomiaru i meta ---
const roz = r => (r < 0 ? '−' : '+') + (Math.abs(r) >= 60 ? fmt(Math.abs(r)) : Math.abs(r).toFixed(1).replace('.', ',') + ' s'), klasa = r => r === null ? '' : r <= 0 ? 'lepiej' : 'gorzej';
function punkt() { const i = pam.p.length, r = pam.d.rek?.p?.[i], d = r ? czas - r : null; pam.p.push(czas); $('#p-nr').textContent = 'Punkt ' + (i + 1); $('#p-czas').textContent = fmt(czas); const e = $('#p-roz'); e.textContent = d === null ? '' : roz(d); e.className = klasa(d); pokaz('#punkt', true); pT = 3; }
function meta() {
  const { j, nowy, rek0, poprz } = pam.koniec(czas, upadki); $('#m-czas').textContent = fmt(czas); $('#m-info').textContent = (!rek0 ? 'Pierwszy przejazd zapisany.' : nowy ? `Nowy rekord, o ${roz(czas - rek0.c).slice(1)} szybciej.` : `${roz(czas - rek0.c).slice(1)} za rekordem ${fmt(rek0.c)}.`) + ` Upadki: ${upadki}. Najszybciej ${j.v} km/h.`; const wygr = rywal?.t === null; if (rywal && pam.zapis) rywal.wynik(wygr); $('#m-ryw').textContent = !rywal ? '' : wygr ? `Rywal pokonany, ${Math.max(1, Math.round(bike.s - rywal.s))} m za Tobą. Następnym razem pojedzie mocniej.` : `Rywal był szybszy o ${roz(czas - rywal.t).slice(1)}. Rewanż?`;
  const kom = (a, b) => { const d = b ? a - b : null; return `<td class="${klasa(d)}">${d === null ? '' : roz(d)}</td>`; }, w = [...j.p.map((c, i) => [`Punkt ${i + 1}`, c, rek0?.p?.[i], poprz?.p?.[i]]), ['Meta', czas, rek0?.c, poprz?.c]];
  $('#m-tab').innerHTML = punkty.length && rek0 ? `<tr><th></th><th>czas</th><th>do rekordu</th><th>do poprzedniej</th></tr>` + w.map(([n, c, r, p]) => `<tr><td>${n}</td><td>${fmt(c)}</td>${kom(c, r)}${kom(c, p)}</tr>`).join('') : ''; const h = pam.d.hist.slice(0, 5); $('#m-hist').innerHTML = punkty.length && h.length > 1 ? 'Ostatnie: ' + h.map(x => x.c === pam.d.rek.c ? `<b>${fmt(x.c)}</b>` : fmt(x.c)).join(' · ') : ''; pokaz('#punkt', false); pokaz('#hud', false); pokaz('#dotyk', false); pokaz('#meta', true);
}
function gleba() { const u = bike.upadek; u.zgl = true; upadki++; dz.lup(); $('#gleba b').textContent = u.co; $('#gleba span').textContent = u.rada; pokaz('#gleba', true); }
let mD = 0; function mijanie(dt) { // drzewa i słupki bariery świszczą obok, serce przyspiesza z prędkością
  const v = bike.v, i = Math.floor(bike.s); dz.serce(clamp((v - 13) / 9, 0, 1) * .75, 96 + clamp((v - 10) / 14, 0, 1) * 78); mD += v * dt; if (mD < 4) return; mD -= 4; if (v < 9) return; const w = clamp((v - 9) / 13, 0, 1);
  for (const st of [-1, 1]) if (swiat.brzeg[st][i] === 2) dz.swist(st, .10 + w * .34 * (Math.sign(bike.off) === st ? 1 : .55), 1500); else if (swiat.brzeg[st][i]) dz.swist(st, (.08 + w * .34) * (Math.sign(bike.off) === st ? 1 : .5), swiat.brzeg[st][i] === 1 ? 1150 : 520); else if (las && Math.random() < .42) dz.swist(st, (.07 + w * .30) * (.5 + Math.random() * .5), 700 + Math.random() * 500);
}
const pom = { n: 0, t: 0, fps: 0 }; let ost = performance.now(), akum = 0, zegar = 0;
function klatka(now) {
  requestAnimationFrame(klatka); const surowe = (now - ost) / 1000, dt = Math.min(.05, surowe); ost = now; zegar += dt; if (!bike) return;
  if (stan === 'jazda') {
    if (bike.upadek) { bike.upadek.t += dt; czas += dt; if (bike.upadek.t > 1.5) { const s = Math.max(4, bike.s); bike.reset(s, .8); tyl.a = null; tyl.m = 0; bike.v = Math.max(5, Math.min(11, vBezp(dr, s) * .7)); bike.duch = 2; prz.wznow(s); gl.roll = 0; gl.yaw = 0; pokaz('#gleba', false); } }
    else { par.has('bot') ? bot() : czytaj(); akum += dt; while (akum >= 1 / 120) { bike.krok(1 / 120, we); akum -= 1 / 120; } czas += dt; pam.probka(bike.s, czas, bike.off, bike.przod + bike.tyl > .15, bike.v); if (pam.p.length < punkty.length && bike.s >= punkty[pam.p.length]) punkt();
      if (bike.s >= dr.meta) { stan = 'meta'; meta(); } }
    hud(zegar); if (pT > 0 && (pT -= dt) <= 0) pokaz('#punkt', false);
  } else if (stan === 'start') { bike.v = 0; }
  kamera(stan === 'pauza' ? 0 : dt); rw.dlonie.zegnij(bike.przod, bike.tyl); prz.klatka(stan === 'pauza' ? 0 : dt, bike, kam, fw, stan === 'jazda'); rywal?.klatka(stan === 'pauza' ? 0 : dt, bike, czas, stan === 'jazda' || stan === 'meta'); strz.klatka(dt, bike, stan === 'jazda' && !bike.upadek); if (bike.upadek && !bike.upadek.zgl) gleba(); rw.lic.rysuj(zegar, bike, T.S); swiat.klatka(kam, fw, zegar); if (las) { las.klatka(kam, zegar); dz.poziom('ptaki', stan === 'jazda' ? .5 : .25); } dz.klatka(bike, stan === 'jazda' && !bike.upadek); if (stan === 'jazda' && !bike.upadek) mijanie(dt); if (post) post.rysuj(R, scena, kam, bike, stan === 'jazda', tyl.m); else R.render(scena, kam);
  pom.n++; pom.t += surowe; if (pom.t > 1) { pom.fps = pom.n / pom.t; pom.n = pom.t = 0; if (!par.has('dpr') && document.hasFocus()) { if (pom.proba) { if (pom.fps < pom.proba.fps * 1.07) { dpr = pom.proba.dpr; pom.stop = true; rozmiar(); } pom.proba = null; } else if (pom.fps < 48 && dpr > dprMin && !pom.stop) { pom.proba = { fps: pom.fps, dpr }; dpr = Math.max(dprMin, dpr * .88); rozmiar(); } /* niższa ostrość nie pomaga (np. limit 30 klatek na baterii): wraca pełna */ } }
}
(async () => {
  try {
    if (par.has('dpr')) { dpr = +par.get('dpr'); rozmiar(); }
    await Promise.all([document.fonts.load('600 20px "Barlow Condensed"'), document.fonts.load('700 20px "Barlow Condensed"')]).catch(() => {});
    const [t, tex, modele] = await Promise.all([Teren.wczytaj(tr.dat + new URL(import.meta.url).search).then(t => (postep(), t)), wczytajTekstury(R, postep, telefon, tr), wczytajModele(postep, tr.modele)]); T = t; dr = T.droga; if (T.j.start && !par.has('s')) start0 = T.j.start; if (typeof tr.punkty === 'number') punkty = Array.from({ length: tr.punkty }, (_, i) => Math.round((T.j.start || 0) + (dr.meta - (T.j.start || 0)) * (i + 1) / (tr.punkty + 1))); scena.environment = tex.env; scena.environmentIntensity = .55; const uS = Math.atan2(T.sun.z, T.sun.x) / (2 * Math.PI) + .5, obrot = .5952 - uS; scena.environmentRotation.y = obrot * Math.PI * 2;
    swiat = budujSwiat(T, tex, scena, { tr, post: !!post, obrot, cien: telefon ? 1024 : 2048 }); if (tr.las) { las = new Las(T, scena, tex, R, telefon); domy(T, scena); } else if (T.j.bud) domy(T, scena, true); kamery = dr.agrafki.filter(a => a < dr.meta); if (tr.las) for (let s = 80; s < dr.meta - 60; s += 5) { let k = 0; for (let i = -28; i <= 28; i++) k += dr.wez(s + i, q1).k; if (Math.abs(k) > .56 && kamery.every(a => Math.abs(a - s) > 110)) kamery.push(s); } postep(); rw = budujRower(scena); const tg = await wczytajKolarza(); kolarz = zrobKolarza(rw.g); kolarz.zMna(false); postep(); if (tr.rywal && !par.has('sam')) rywal = new Rywal(dr, scena, tr.id); strz = new Strzalki(dr, scena); bike = new Rower(dr); bike.scena = (s, st) => { const b = swiat.brzeg[st][Math.floor(s)]; return b === 1 ? 'Prosto w murek' : b === 2 ? 'Prosto w barierę' : b === 3 ? 'Prosto w mur' : 'Prosto w skały'; }; bike.reset(start0); rywal?.nowa(start0); prz = new Przeszkody(T, scena, modele, tex, dz, telefon, swiat.brzeg, tr); profil(); pam = new Pamiec(tr.pam || tr.id, dr.meta, !par.has('s') && (!par.has('bot') || par.has('zapis'))); slad = new Slad(dr, scena); if (punkty.length) { bramki(dr, scena, punkty, tg.plecy, T.j.start); slad.ustaw(pam.d.ost); } if (pam.d.rek) $('#rek').textContent = 'Twój rekord: ' + fmt(pam.d.rek.c) + (pam.d.hist[0] ? ' · ostatnio ' + fmt(pam.d.hist[0].c) : '');
    window.__gra = { RT: THREE.WebGLRenderTarget, HALF: THREE.HalfFloatType, Rower, vBezp, prz, kolarz, rw, rywal, strz, bike, dr, T, kam, scena, R, pom, swiat, las, kamery, pam, slad, odNowa, we, get punkty() { return punkty; }, get start0() { return start0; }, get stan() { return stan; }, get czas() { return czas; }, set czas(x) { czas = x; }, get upadki() { return upadki; }, tyl, ustaw(s, v = 0) { tyl.a = null; tyl.m = 0; bike.reset(s); if (rywal) { rywal.nowa(s); rywal.v = v; } bike.v = v; gl.yaw = 0; } };
    kamera(1); swiat.klatka(kam, fw, 0); las?.klatka(kam, 0); await R.compileAsync(scena, kam); R.render(scena, kam); stan = 'start'; document.body.classList.add('gotowe'); if (par.has('bot')) { stan = 'jazda'; pokaz('#start', false); pokaz('#hud', true); if (telefon) pokaz('#dotyk', true); } window.__gotowe = true;
  } catch (e) { console.error(e); $('#ladunek').textContent = 'Nie udało się wczytać gry: ' + e.message; window.__blad = String(e.stack || e); }
})();
requestAnimationFrame(klatka);
