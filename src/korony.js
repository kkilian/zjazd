// Cień lasu dla wszystkiego naraz: ziemi, asfaltu, kolarzy, ludzi i motocykli. Dwie mapy: `mapa` z góry co metr na całą okolicę drogi (ile nieba zasłaniają korony i ile słońca przechodzi)
// i ostre `okno` wokół kamery, fotografowane od strony słońca (plamy światła między gałęziami). Dopisuje się do wspólnych kawałków cieniowania three, więc żaden materiał nie musi o tym wiedzieć.
import * as THREE from 'three';
import { wspolny } from './powietrze.js';
const C = THREE.ShaderChunk, SW = 'getDirectionalLightInfo( directionalLight, directLight );', sam = t => { t.clone = () => t; return t; };
const mapa = sam(new THREE.DataTexture(new Uint8Array([0, 255]), 1, 1, THREE.RGFormat)); mapa.minFilter = mapa.magFilter = THREE.LinearFilter; mapa.unpackAlignment = 1; mapa.needsUpdate = true;
export const okno = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter }); okno.texture.isRenderTargetTexture = false; sam(okno.texture); // jeden obiekt na zawsze: materiały gracza pamiętają go z poprzedniej przełęczy
wspolny('tKor', mapa); wspolny('tKok', okno.texture);
const uKor = wspolny('uKor', new Float32Array(4)), uKoA = wspolny('uKoA', new Float32Array(4)), uKoB = wspolny('uKoB', new Float32Array(4));
if (!C.lights_fragment_begin.includes(SW)) throw new Error('korony: inne three');
C.common += `
#ifndef BEZ_LASU
uniform sampler2D tKor, tKok; uniform vec4 uKor, uKoA, uKoB;
vec4 koronyM(vec2 p){ vec2 q=(p-uKor.xy)*uKor.zw, e=min(q,1.-q); return mix(vec4(0.,1.,0.,1.),texture2D(tKor,q),uKor.z > 0. ? smoothstep(0.,.02,min(e.x,e.y)) : 0.); } // r: osłona nieba, g: ile słońca
vec2 korony(vec3 p){ if (uKor.z <= 0.) return vec2(1.); vec4 m=koronyM(p.xz); vec2 k=vec2(dot(p,uKoA.xyz)+uKoA.w,dot(p,uKoB.xyz)+uKoB.w), e=min(k,1.-k); float o=texture2D(tKok,k).r; return vec2(mix(m.g,o,smoothstep(0.,.07,min(e.x,e.y))),1.-m.r); }
#endif`;
// BEZ_KORON: materiał liczy to sam (drzewa); BEZ_LASU: przełęcz bez lasu, wolne miejsca na tekstury
C.lights_fragment_begin = `vec2 gKor = vec2(1.);
#if defined( USE_FOG ) && !defined( BEZ_KORON ) && !defined( BEZ_LASU )
 gKor = korony(cameraPosition+vFogR);
#endif
` + C.lights_fragment_begin.replace(SW, SW + ' directLight.color *= gKor.x;');
// ludzie, stroje i rowery dostają w cieniu więcej światła odbitego niż ziemia: twarze mają być czytelne, a las ciemny
C.lights_fragment_end += '\n#ifdef ZIEMIA\n#define CIEN_LASU vec3(.35,.42,.29)\n#else\n#define CIEN_LASU vec3(.62,.66,.53)\n#endif\nreflectedLight.indirectDiffuse *= mix(CIEN_LASU, vec3(1.), gKor.y); reflectedLight.indirectSpecular *= .22+.78*gKor.y;';

const los = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); }, szum = (x, z) => { const a = Math.floor(x), b = Math.floor(z), f = x - a, g = z - b, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return (los(a, b) * (1 - u) + los(a + 1, b) * u) * (1 - v) + (los(a, b + 1) * (1 - u) + los(a + 1, b + 1) * u) * v; };
export function bezLasu() { uKor.fill(0); mapa.image = { data: new Uint8Array([0, 255]), width: 1, height: 1 }; mapa.needsUpdate = true; okno.dispose(); }
// drzewa: [{ x, y, z, h, od, r, g }] — wysokość, od jakiej wysokości korona, promień korony, gęstość 0..1
export function mapaKoron(T, drzewa) {
  const g = T.j.siatki[0], W = (g.nx - 1) * g.d, D = (g.nz - 1) * g.d, d = Math.max(1, Math.ceil(Math.max(W, D) / 2048)), nx = Math.ceil(W / d), nz = Math.ceil(D / d), O = new Float32Array(nx * nz), S = new Float32Array(nx * nz), sx = T.sun.x / T.sun.y, sz = T.sun.z / T.sun.y;
  const kolo = (A, x, z, r, sila) => { const u0 = (x - g.x) / d, v0 = (z - g.z) / d, R = r / d + .7, a0 = Math.max(0, Math.ceil(u0 - R)), a1 = Math.min(nx - 1, Math.floor(u0 + R)), b0 = Math.max(0, Math.ceil(v0 - R)), b1 = Math.min(nz - 1, Math.floor(v0 + R)); for (let b = b0; b <= b1; b++) for (let a = a0; a <= a1; a++) { const q = Math.hypot(a - u0, b - v0) / R; if (q < 1) A[b * nx + a] += sila * (1 - q * q); } };
  for (const t of drzewa) { kolo(O, t.x, t.z, t.r * 1.25, t.g * 1.5); for (let i = 0; i < 4; i++) { const f = (i + .5) / 4, h = t.od + (t.h - t.od) * f, r = t.r * (t.kopula ? Math.sqrt(1 - (f * 2 - 1) ** 2 * .8) : 1.05 - f * .85); let k = h; for (let n = 0; n < 2; n++) k = Math.max(0, h + t.y - T.wys(t.x - sx * k, t.z - sz * k)); kolo(S, t.x - sx * k, t.z - sz * k, r, t.g * .85); } }
  const B = new Uint8Array(nx * nz * 2); for (let b = 0; b < nz; b++) for (let a = 0; a < nx; a++) { const o = b * nx + a, X = a * d, Z = b * d, n = szum(X * .31, Z * .31) * .6 + szum(X * .83 + 9, Z * .83) * .4; B[o * 2] = 255 * (1 - Math.exp(-O[o])); const s = Math.exp(-S[o] * (.35 + 1.9 * n)); B[o * 2 + 1] = 255 * s; } // szum: prześwity
  mapa.image = { data: B, width: nx, height: nz }; mapa.needsUpdate = true; uKor.set([g.x - d / 2, g.z - d / 2, 1 / (nx * d), 1 / (nz * d)]);
  const wez = (x, z, k) => { const a = Math.round((x - g.x) / d), b = Math.round((z - g.z) / d); return a < 0 || b < 0 || a >= nx || b >= nz ? k : B[(b * nx + a) * 2 + k] / 255; }; T.oslona = (x, z) => wez(x, z, 0) || 0; T.slonce = (x, z) => { const a = Math.round((x - g.x) / d), b = Math.round((z - g.z) / d); return a < 0 || b < 0 || a >= nx || b >= nz ? 1 : B[(b * nx + a) * 2 + 1] / 255; };
}
// Ostre okno: kwadrat 2·POL m widziany od słońca, środek przyciągnięty do całych punktów, żeby plamy nie drżały
export class Okno {
  constructor(T, bok) { this.pol = 60; this.bok = bok; this.kam = new THREE.OrthographicCamera(-60, 60, 60, -60, 1, 420); this.sl = T.sun.clone().normalize(); this.c = new THREE.Vector3(1e9, 0, 0); this.X = new THREE.Vector3(); this.Y = new THREE.Vector3(); this.b = new THREE.Color(); okno.setSize(bok, bok); this.kam.position.copy(this.sl); this.kam.up.set(1, 0, 0); this.kam.lookAt(0, 0, 0); this.kam.updateMatrixWorld(); const e = this.kam.matrixWorld.elements; this.X.set(e[0], e[1], e[2]); this.Y.set(e[4], e[5], e[6]); }
  trzeba(c) { const x = c.x - this.c.x, y = c.y - this.c.y, z = c.z - this.c.z, u = x * this.X.x + y * this.X.y + z * this.X.z, v = x * this.Y.x + y * this.Y.y + z * this.Y.z; return Math.abs(u) > 14 || Math.abs(v) > 14; }
  zrob(R, c, sc) { const { kam, X, Y, pol } = this, px = 2 * pol / this.bok; this.c.copy(c); const u = Math.round(c.dot(X) / px) * px, v = Math.round(c.dot(Y) / px) * px, w = c.dot(this.sl); kam.position.set(0, 0, 0).addScaledVector(X, u).addScaledVector(Y, v).addScaledVector(this.sl, w + 210); kam.updateMatrixWorld();
    uKoA.set([X.x / 2 / pol, X.y / 2 / pol, X.z / 2 / pol, .5 - u / 2 / pol]); uKoB.set([Y.x / 2 / pol, Y.y / 2 / pol, Y.z / 2 / pol, .5 - v / 2 / pol]);
    const st = R.getRenderTarget(), a = R.getClearAlpha(), ci = R.shadowMap.autoUpdate, ac = R.autoClear; R.getClearColor(this.b); R.shadowMap.autoUpdate = false; R.autoClear = true; R.setRenderTarget(okno); R.setClearColor(0xffffff, 1); R.render(sc, kam); R.setRenderTarget(st); R.setClearColor(this.b, a); R.shadowMap.autoUpdate = ci; R.autoClear = ac; }
}
