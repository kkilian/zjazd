// Stelvio: kamienne bloki z przerwami dokładnie tam, gdzie stoją (odczytane ze zdjęcia lotniczego), mury oporowe i tablice na agrafkach.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { szewrony } from './przelecz.js';
const los = a => { const x = Math.sin(a * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// Pasy ścian wzdłuż drogi, sklejone w kawałki po 240 m, żeby było mało rysowań.
class Zbior {
  constructor(T, mat, kolory) { this.T = T; this.dr = T.droga; this.mat = mat; this.kolory = kolory; this.k = new Map(); }
  kub(s) { const n = Math.floor(s / 240); if (!this.k.has(n)) this.k.set(n, { P: [], N: [], L: [], U: [], C: [], I: [] }); return this.k.get(n); }
  // przekrój od A do B, obie jako [odległość od hw, wysokość nad drogą] albo funkcje numeru próbki; lista to miejsca wzdłuż drogi
  pas(lista, st, A, B, jas = 1, min = 0) {
    const G = this.kub(lista[0]), p = {}, baza = G.P.length / 3, r = []; for (let i = 0; i < lista.length; i++) { const s = lista[i]; this.dr.wez(s, p); const w = [A, B].map(q => typeof q === 'function' ? q(i, p) : q), X = w.map(([o, h, y]) => { const q = st * (p.hw + o); return [p.x - Math.sin(p.th) * q, y ?? p.y + p.bank * st * (p.hw + Math.min(o, .5)) + h, p.z + Math.cos(p.th) * q]; }); r.push(X); const l = this.T.swiatlo(p.x - Math.sin(p.th) * st * p.hw, p.z + Math.cos(p.th) * st * p.hw), g = Math.hypot(X[1][0] - X[0][0], X[1][1] - X[0][1], X[1][2] - X[0][2]);
      const hn = (X[1][0] - X[0][0]) * -Math.sin(p.th) * st + (X[1][2] - X[0][2]) * Math.cos(p.th) * st, vn = X[1][1] - X[0][1], d = Math.hypot(hn, vn) || 1; for (let q = 0; q < 2; q++) { G.P.push(...X[q]); G.N.push(-Math.sin(p.th) * st * vn / d, -hn / d, Math.cos(p.th) * st * vn / d); G.L.push(l[0], Math.max(l[1], 120)); G.U.push(s * .42, (q ? g : 0) * .42 + (w[0][1] || 0) * .42); G.C.push(jas, jas, jas * .99); } }
    for (let i = 0; i < lista.length - 1; i++) { const k = baza + i * 2; if (st > 0) G.I.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); else G.I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
  }
  bok(s, st, przod, o0, o1, h0, h1, jas) { // ścianka na końcu bloku
    const G = this.kub(s), p = this.dr.wez(s, {}), k = G.P.length / 3, l = this.T.swiatlo(p.x, p.z), z = przod ? 1 : -1; for (const [o, h] of [[o0, h0], [o1, h0], [o0, h1], [o1, h1]]) { const q = st * (p.hw + o); G.P.push(p.x - Math.sin(p.th) * q, p.y + p.bank * st * (p.hw + .5) + h, p.z + Math.cos(p.th) * q); G.N.push(Math.cos(p.th) * z, 0, Math.sin(p.th) * z); G.L.push(l[0], Math.max(l[1], 120)); G.U.push(o * .42, h * .42); G.C.push(jas, jas, jas); }
    if (st * z > 0) G.I.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); else G.I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
  }
  gotowe(scena, cien = true) {
    for (const G of this.k.values()) { const g = new THREE.BufferGeometry(), f = (n, a, i, z) => g.setAttribute(n, new THREE.BufferAttribute(a, i, z)); f('position', new Float32Array(G.P), 3); f('normal', new Float32Array(G.N), 3); f('aL', new Uint8Array(G.L), 2, true); f('uv', new Float32Array(G.U), 2); if (this.kolory) f('color', new Float32Array(G.C), 3); g.setIndex(G.I); g.computeBoundingSphere(); const m = new THREE.Mesh(g, this.mat); m.castShadow = cien; m.receiveShadow = true; m.matrixAutoUpdate = false; scena.add(m); }
  }
}
const co = (a, b, krok) => { const n = Math.max(1, Math.ceil((b - a) / krok)); return Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n); };

export function brzegStelvio(T) { // 0 zbocze, 1 murek, 3 mur oporowy
  const n = T.droga.n, b = { '-1': new Uint8Array(n), '1': new Uint8Array(n) }; for (const [st, a, c] of T.j.opor || []) b[st].fill(3, a, c + 1); for (const [st, a, c, d = 0] of T.j.mury) if (d < .5) b[st].fill(1, Math.max(0, Math.floor(a) - 1), Math.ceil(c) + 1); for (const [st, a, c] of [...T.j.bariery || [], ...T.j.plotki || []]) b[st].fill(2, Math.floor(a), Math.ceil(c)); return b;
}

export function murki(T, scena, matMur, matTeren) {
  const dr = T.droga, M = new Zbior(T, matMur, true), Z = new Zbior(T, matTeren, false), ost = { '-1': null, '1': null }, ciagi = [];
  for (const [st, a, b, d0 = 0, d1 = 0] of T.j.mury) { // d0, d1: o ile dalej od krawędzi stoi początek i koniec bloku
    if (b > dr.n - 3) continue; const j = .9 + .2 * los(a), h = .76 + .07 * los(a + 7), L = co(a, b, 1.3), q = d0 || d1 ? (o, h) => i => [o + d0 + (d1 - d0) * i / (L.length - 1), h] : (o, h) => [o, h];
    M.pas(L, st, q(.60, h), q(.55, -.3), j * .96); M.pas(L, st, q(.54, h + .11), q(.54, h), j * 1.3); M.pas(L, st, q(1.06, h + .11), q(.54, h + .11), j * 1.3); M.pas(L, st, q(1.06, h), q(1.06, h + .11), j * 1.25); M.pas(L, st, q(1.08, -.1), q(1.02, h), j);
    for (const [s, p] of [[a, false], [b, true]]) { const d = p ? d1 : d0; M.bok(s, st, p, .55 + d, 1.06 + d, -.05, h + .11, j * 1.05); }
    const c = ost[st]; if (c && a - c[2] < 1.6 && !c[3] === !(d0 || d1)) { c[2] = b; c[4] = d1; } else ciagi.push(ost[st] = [st, a, b, d0, d1]);
  }
  // pod blokami jeden ciągły mur aż do ziemi: to on trzyma drogę nad niższą nitką
  for (const [st, a, b, d0, d1] of ciagi) { const L = co(a, b, 1.25), D = i => d0 + (d1 - d0) * i / (L.length - 1); const dno = (i, p) => { const o = st * (p.hw + 1.75 + D(i)), y = T.wys(p.x - Math.sin(p.th) * o, p.z + Math.cos(p.th) * o), gora = p.y + p.bank * st * (p.hw + .5), g = Math.max(.5, gora - y + .5); return [1.09 + D(i) + Math.min(.55, g * .1), 0, gora - g]; }; M.pas(L, st, dno, i => [1.09 + D(i), .01], .93); M.pas(L, st, i => [1.09 + D(i), .01], i => [.48 + D(i), .005], 1.1); }
  // od strony zbocza: mur trzyma ziemię nad drogą, za nim od razu trawa
  for (const [st, a, b, H] of T.j.opor || []) {
    const L = H.map((_, i) => a + i); if (L.length < 3 || b > dr.n - 3) continue; const hh = i => Math.max(.25, H[i] * Math.min(1, (i + .5) / 3, (H.length - .5 - i) / 3)), g = i => .62 + .13 * hh(i);
    M.pas(L, st, i => [g(i), hh(i)], [.62, -.3], .95); M.pas(L, st, i => [g(i) + .38, hh(i) + .03], i => [g(i), hh(i)], 1.25);
    Z.pas(L, st, (i, p) => { const o = st * (p.hw + 3.3); return [3.3, 0, T.wys(p.x - Math.sin(p.th) * o, p.z + Math.cos(p.th) * o) + .03]; }, i => [g(i) + .38, hh(i) + .02]);
  }
  M.gotowe(scena); Z.gotowe(scena, false);
}

export function tablice(T, scena) { // na Stelvio: czarna tablica z białą strzałką i numer, 1 na samej górze
  const dr = T.droga, rys = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return new THREE.MeshStandardMaterial({ map: t, roughness: .5 }); };
  const tyl = new THREE.MeshStandardMaterial({ color: 0x8f9290, roughness: .6, metalness: .3 }), rura = new THREE.CylinderGeometry(.03, .03, 1, 8), str = {};
  for (const w of [-1, 1]) str[w] = rys(128, 128, x => { x.fillStyle = '#15181d'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#f2f2ee'; x.beginPath(); for (const [u, v] of [[30, 8], [68, 8], [112, 64], [68, 120], [30, 120], [74, 64]]) x.lineTo(w > 0 ? u : 128 - u, v); x.fill(); });
  if (T.j.szewrony) szewrony(T, scena, str, tyl);
  const zb = new Map(), daj = (m, g) => { g.clearGroups(); if (!zb.has(m)) zb.set(m, []); zb.get(m).push(g); };
  dr.agrafki.forEach((a, i) => { const wl = T.j.numeryA?.[i], n = wl ?? T.j.numery + i; if (a > dr.meta || n < 1) return; const w = Math.sign(dr.wez(a, {}).k), th = dr.wez(a - 15, {}).th, nr = wl ? rys(192, 224, x => { /* przełęcz z lasem: numer i wysokość, zawieszone nad głowami kibiców */ x.fillStyle = '#5b3a1e'; x.fillRect(0, 0, 192, 224); x.strokeStyle = '#f3eddc'; x.lineWidth = 5; x.strokeRect(9, 9, 174, 206); x.fillStyle = '#f3eddc'; x.textAlign = 'center'; x.font = '600 36px "Barlow Condensed", sans-serif'; x.fillText('tornante', 96, 48); x.font = '700 122px "Barlow Condensed", sans-serif'; x.fillText(n, 96, 151); x.font = '600 36px "Barlow Condensed", sans-serif'; x.fillText(Math.round(dr.wez(a, {}).y / T.S) + ' m', 96, 196); }) : rys(192, 224, x => { x.fillStyle = '#f3f2ec'; x.fillRect(0, 0, 192, 224); x.fillStyle = '#14161a'; x.textAlign = 'center'; x.font = '700 124px "Barlow Condensed", sans-serif'; x.fillText(n + '°', 100, 112); x.font = '600 42px "Barlow Condensed", sans-serif'; x.fillText('Kehre', 96, 160); x.fillText('tornante', 96, 202); });
    for (const [s, m, W, H, y] of wl ? [[a - 9, nr, .66, .77, 2.75]] : [[a - 9, str[w], .8, .8, 1.5], [a - 3.5, str[w], .8, .8, 1.5], [a + 2, str[w], .8, .8, 1.5], [a - 14, nr, .62, .72, 1.75]]) { const o = (T.j.opor || []).find(o => o[0] === -w && s >= o[1] && s <= o[2]), h = o ? o[3][Math.floor(s) - o[1]] || 0 : 0, q = dr.punkt(s, -w * (dr.wez(s, {}).hw + (h ? .95 : 1.45)), {}), t = new THREE.BoxGeometry(W, H, .03), z = Math.max(.6, q.py - T.wys(q.px, q.pz) + .3), Y = h ? h + .75 : y, r = rura.clone(), M = new THREE.Matrix4().makeRotationY(-th - Math.PI / 2).setPosition(q.px, q.py, q.pz);
      t.translate(0, Y, 0); r.scale(1, h ? .9 : y + z, 1).translate(0, h ? h + .4 : (y - z) / 2, -.04); for (const f of [t, r]) f.applyMatrix4(M); const I = [...t.index.array], przod = t.clone(); przod.setIndex(I.slice(24, 30)); t.setIndex([...I.slice(0, 24), ...I.slice(30)]); daj(m, przod); daj(tyl, t); daj(tyl, r); } });
  for (const [m, l] of zb) { const s = new THREE.Mesh(mergeGeometries(l), m); s.castShadow = true; s.matrixAutoUpdate = false; scena.add(s); } // wszystkie tablice jednym rysowaniem na materiał
}
