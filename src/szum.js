// Szum do ziemi i asfaltu policzony raz, zamiast w każdym pikselu: r to jedna warstwa (oczko co 1), g to cztery warstwy o tych samych wagach co fb() w swiat.js. Powtarza się co 64 oczka.
import * as THREE from 'three';
let dane = null; const OK = 64;
function licz(n) {
  let z = 48271; const los = () => (z = z * 48271 % 2147483647) / 2147483647, W = [], waga = [.5, .28, .15, .07];
  for (const m of [1, 2, 4, 9]) { const b = OK * m, t = new Float32Array(b * b); for (let i = 0; i < t.length; i++) t[i] = los(); const X = new Int32Array(n), Y = new Int32Array(n), F = new Float32Array(n); for (let i = 0; i < n; i++) { const p = i / n * b, a = Math.floor(p), f = p - a; X[i] = a % b; Y[i] = (a + 1) % b; F[i] = f * f * (3 - 2 * f); } W.push({ b, t, X, Y, F }); }
  const D = new Uint16Array(n * n * 2), H = THREE.DataUtils.toHalfFloat; for (let i = 0; i < n; i++) for (let k = 0; k < n; k++) { let s = 0, s0 = 0; for (let w = 0; w < 4; w++) { const { b, t, X, Y, F } = W[w], u = X[i] * b, v = Y[i] * b, f = F[k], g = F[i], q = (t[u + X[k]] * (1 - f) + t[u + Y[k]] * f) * (1 - g) + (t[v + X[k]] * (1 - f) + t[v + Y[k]] * f) * g; if (!w) s0 = q; s += q * waga[w]; } const o = (i * n + k) * 2; D[o] = H(s0); D[o + 1] = H(s); }
  return D;
}
export function szumTekstura(telefon) { const n = telefon ? 512 : 1024; if (dane?.length !== n * n * 2) dane = licz(n); const t = new THREE.DataTexture(dane, n, n, THREE.RGFormat, THREE.HalfFloatType); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t; }
export const SZUM_T = ` uniform sampler2D tSzum; float sz(vec2 p){ return texture2D(tSzum, p*${(1 / OK).toFixed(6)}, -.7).r; } float fb(vec2 p){ return texture2D(tSzum, p*${(1 / OK).toFixed(6)}, -.7).g; }\n`;
