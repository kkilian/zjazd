// Bliski teren, który rzednie z odległością: kwadraty 256 m daleko mają oczko 8 albo 4 m, bliżej rozpadają się na kafle 64 m z oczkiem 1..4 m.
// Brzegi siatek o różnym oczku zakrywa opuszczony w dół rąbek.
import * as THREE from 'three';
import { obraz } from './obraz.js';
const K = 64, BL = 256;
export function terenLod(T, scena, mat, normalna, geo, skala = 1) {
  const g = T.j.siatki[0], H = T.H[0], e0 = T.d.e0, l0 = T.d.l0, nx = g.nx, idx = {}, bloki = [];
  // rzadka siatka przy drodze sięgałaby zboczem nad jezdnię albo zakrywała mur pod nią, więc węzły przy asfalcie i pod nim schodzą do najniższego punktu obok
  const wys = (gi, gj, k) => { const o = gi * nx + gj; let h = H[o]; if (k === 1 || e0[o] > 20 + k * 3.2) return h; for (let a = Math.max(0, gi - k); a <= Math.min(g.nz - 1, gi + k); a++) for (let b = Math.max(0, gj - k); b <= Math.min(nx - 1, gj + k); b++) h = Math.min(h, H[a * nx + b]); return h; };
  const ind = (ni, nq) => idx[ni + ',' + nq] ||= (() => { const I = [], w = nq + 1, n = (ni + 1) * w; for (let i = 0; i < ni; i++) for (let q = 0; q < nq; q++) { const p = i * w + q; if ((i + q) & 1) I.push(p, p + w, p + 1, p + 1, p + w, p + w + 1); else I.push(p, p + w, p + w + 1, p, p + w + 1, p + 1); }
    let o = n; const rabek = (lista, od) => { for (let i = 0; i < lista.length - 1; i++) { const a = lista[i], b = lista[i + 1], c = o + i, d = c + 1; if (od) I.push(a, b, c, b, d, c); else I.push(a, c, b, b, c, d); } o += lista.length; }, R = (n, f) => Array.from({ length: n }, (_, i) => f(i)); rabek(R(w, q => q), true); rabek(R(w, q => ni * w + q), false); rabek(R(ni + 1, i => i * w), false); rabek(R(ni + 1, i => i * w + nq), true); return new THREE.BufferAttribute(new Uint16Array(I), 1); })();
  const siatka = (i0, q0, di, dq, k) => {
    const ni = di / k, nq = dq / k, w = nq + 1, n = (ni + 1) * w, m = n + 2 * w + 2 * (ni + 1), P = new Float32Array(m * 3), N = new Int8Array(m * 4), L = new Uint8Array(m * 2), rk = Math.max(2, k), sr = k > 2 ? [-k / 3, 0, k / 3].map(Math.round) : [0];
    for (let i = 0; i <= ni; i++) for (let q = 0; q <= nq; q++) { const gi = i0 + i * k, gj = q0 + q * k, o = i * w + q; P[o * 3] = g.x + gj * g.d; P[o * 3 + 1] = wys(gi, gj, k); P[o * 3 + 2] = g.z + gi * g.d; normalna(H, nx, g.nz, gi, gj, g.d, rk, N, o * 4);
      let a = 0, b = 0; for (const u of sr) for (const v of sr) { const z = (Math.min(g.nz - 1, Math.max(0, gi + u)) * nx + Math.min(nx - 1, Math.max(0, gj + v))) * 2; a += l0[z]; b += l0[z + 1]; } L[o * 2] = a / sr.length ** 2; L[o * 2 + 1] = b / sr.length ** 2; }
    let o = n; const dol = k * .9 + .3, kop = z => { P[o * 3] = P[z * 3]; P[o * 3 + 1] = P[z * 3 + 1] - dol; P[o * 3 + 2] = P[z * 3 + 2]; for (let c = 0; c < 4; c++) N[o * 4 + c] = N[z * 4 + c]; L[o * 2] = L[z * 2]; L[o * 2 + 1] = L[z * 2 + 1]; o++; };
    for (let q = 0; q < w; q++) kop(q); for (let q = 0; q < w; q++) kop(ni * w + q); for (let i = 0; i <= ni; i++) kop(i * w); for (let i = 0; i <= ni; i++) kop(i * w + nq);
    const s = new THREE.Mesh(geo(P, N, L, ind(ni, nq)), mat); s.receiveShadow = true; s.matrixAutoUpdate = false; s.visible = false; scena.add(s); return s; };
  for (let i0 = 0; i0 < g.nz - 1; i0 += BL) for (let q0 = 0; q0 < nx - 1; q0 += BL) { const di = Math.min(BL, g.nz - 1 - i0), dq = Math.min(BL, nx - 1 - q0), kafle = [];
    for (let a = i0; a < i0 + di; a += K) for (let b = q0; b < q0 + dq; b += K) { let m = 255; for (let i = 0; i <= K; i += 2) for (let q = 0; q <= K; q += 2) m = Math.min(m, e0[(a + i) * nx + b + q]); const kr = m < 76 ? 1 : m < 180 ? 2 : 4; kafle.push({ i: a, q: b, di: K, dq: K, p: kr === 1 ? [siatka(a, b, K, K, 1), siatka(a, b, K, K, 2)] : [siatka(a, b, K, K, kr)] }); }
    bloki.push({ i: i0, q: q0, di, dq, kafle, p: [siatka(i0, q0, di, dq, 4), siatka(i0, q0, di, dq, 8)], w: 0 }); }
  const R = [110, 250, 850].map(r => r * skala), odl = (b, X, Z) => Math.hypot(Math.max(0, g.x + b.q * g.d - X, X - g.x - (b.q + b.dq) * g.d), Math.max(0, g.z + b.i * g.d - Z, Z - g.z - (b.i + b.di) * g.d)), ust = (l, n) => l.forEach((m, i) => { m.visible = i === n; });
  return kam => { const { x, z } = kam.position, lu = obraz.lupa; for (const b of bloki) { const d = odl(b, x, z) / lu, s = b.st ?? 9, w = d < R[1] * (s === 0 ? 1.06 : 1) ? 0 : d < R[2] * (s <= 1 ? 1.04 : 1) ? 1 : 2; if (w !== b.st) { b.st = w; ust(b.p, w - 1); if (w) for (const f of b.kafle) { f.st = -1; ust(f.p, -1); } }
    if (!w) for (const f of b.kafle) { const v = f.p.length > 1 && odl(f, x, z) / lu > R[0] * (f.st === 0 ? 1.08 : 1) ? 1 : 0; if (v !== f.st) { f.st = v; ust(f.p, v); } } } };
}
