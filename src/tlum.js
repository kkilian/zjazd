// Rysowanie tłumu kolarzy na karcie graficznej. Jeden kolarz to jeden wiersz w tablicy `tI`; pozy są upieczone raz (6 sylwetek × 8 postaw × 32 kąty korby),
// karta sama miesza z nich co klatkę 150 szkieletów, a każda siatka (pięć dokładności i cień) czyta gotowy szkielet ze swojego wiersza.
import * as THREE from 'three';
import { dane, doMaterialu, kanwa, faldyStroju, ruchome, ROZMYCIE } from './szosa.js';
import { POSTAWY } from './szkielet.js';
import { maluj, strojDruzyny } from './stroj.js';
import { DRUZYNY } from './obsada.js';
const { sin, cos, min, max, PI } = Math;
export const FAZ = 32, POZA = { schowany: 0, dolny: 1, klamki: 2, stojka: 3, gora: 4, zmeczony: 5, zakretP: 6, zakretL: 7 }, ILE_POZ = 8, SZEROKO = 8;
// sylwetki: masa, barki, poprawka postawy (miednica, brzuch, klatka, kark, głowa, łokcie w bok), ile pracują ramiona
const SYLWETKI = [[1, 1, [0, 0, 0, 0, 0, 0], 1], [.91, .95, [-3, -3, -2, 0, 1, .06], .8], [1.07, 1.05, [4, 4, 2, -2, 0, -.08], 1.1], [.95, .97, [3, -4, 4, 2, -2, .20], 1.3], [1.03, 1.02, [-2, 5, -3, 3, 3, -.16], .9], [.97, 1, [6, 3, 4, -4, -3, .02], 1.05]];
export const ILE_SYLWETEK = SYLWETKI.length;
const GORA = [1.082, .182, -4, -6, -11, -13, -7, .58, -.80, .10, .01, -1]; // spokojnie pod górę, dłonie na środku kierownicy
let pozy = null, stroje = null, maska = null, cyfry = null;

function upieczPozy(W) {
  if (pozy) return pozy; const { sz } = W, n = sz.ile, D = new Float32Array(n * 12 * FAZ * ILE_POZ * SYLWETKI.length), o = new Float32Array(n * 16), KL = { klamki: 1 }, DO = { dolny: 1 }, GO = { gora: 1 };
  const P = [ // postawa, chwyt, stoi, moc, praca ramion, głowa w dół
    [POSTAWY.schowany, DO, 0, .1, 0, 0], [POSTAWY.dolny, DO, 0, .45, 0, 0], [POSTAWY.siedzi, KL, 0, .5, 0, 0], [POSTAWY.stojka, KL, 1, .8, .02, 2], [GORA, GO, 0, .55, 0, 0], [POSTAWY.siedzi.map((v, i) => v + ([0, 0, 0, 3, 5, 4][i] || 0)), KL, 0, .95, .06, 13],
    [POSTAWY.dolny, DO, 0, .1, 0, 0, 1], [POSTAWY.dolny, DO, 0, .1, 0, 0, -1]]; // zakręt: wewnętrzne kolano wychodzi w bok, tułów idzie za nim
  let k = 0; for (const [masa, bark, styl, praca] of SYLWETKI) { const budowa = sz.budowa(masa, bark); for (const [q0, chwyt, stoi, moc, garb, glowa, zg = 0] of P) { const q = [...q0]; for (let i = 0; i < 5; i++) q[2 + i] += styl[i]; q[7] += styl[5];
    for (let f = 0; f < FAZ; f++) { const a = f / FAZ * 2 * PI, mo = moc * praca; sz.licz({ postawa: q, chwyt, f: a, kolo: 0, kol: 1, przech: (.004 + .003 * mo + (.085 + .075 * mo) * stoi) * praca * sin(a + 4.712389 - .25), ster: 0, stoi, zg, bok: zg * .022, glowa: [0, glowa, 0], garb: garb * praca, oddech: 0, siodlo: 0, moc: mo, rytm: 1, budowa }, o); for (let b = 0; b < n; b++) for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) D[k++] = o[b * 16 + c * 4 + r]; } } }
  pozy = new THREE.DataTexture(D, n * 3, FAZ * ILE_POZ * SYLWETKI.length, THREE.RGBAFormat, THREE.FloatType); pozy.needsUpdate = true; return pozy;
}

// Stroje wszystkich drużyn: jedna tablica obrazów, malowana raz na całą grę i wysyłana warstwami prosto z płótna
function wszystkieStroje(W, telefon) {
  if (stroje) return stroje; const w = telefon ? 384 : 576, h = telefon ? 512 : 768, t = new THREE.DataArrayTexture(null, w, h, DRUZYNY.length); t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = telefon ? 2 : 6; t.source.dataReady = false; t.needsUpdate = true;
  stroje = { t, w, h, warstwy: DRUZYNY.map((d, i) => maluj(W.j, w, h, { ...strojDruzyny(d, i, W), numer: 0, plytki: true })) };
  return stroje;
}
function wyslijStroje(R) {
  const { t, w, h, warstwy } = stroje, gl = R.getContext(); R.initTexture(t); R.state.activeTexture(gl.TEXTURE0); R.state.bindTexture(gl.TEXTURE_2D_ARRAY, R.properties.get(t).__webglTexture);
  R.state.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); R.state.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); R.state.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
  warstwy.forEach((c, i) => gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, w, h, 1, gl.RGBA, gl.UNSIGNED_BYTE, c)); gl.generateMipmap(gl.TEXTURE_2D_ARRAY); stroje.warstwy = null; R.state.unbindTexture?.();
}
// czerwony: skóra, zielony: buty, niebieski: szkła okularów; dzięki temu każdy ma swoją karnację i buty mimo wspólnego stroju
const obrazMaski = W => maska ??= kanwa(maluj(W.j, 512, 512, { A: '#000000', B: '#000000', buty: '#0b0b0b', szklo: '#0c0c0c', tryb: 'skora', wzor: 9 }), false);
function obrazCyfr() { if (cyfry) return cyfry; const c = document.createElement('canvas'); c.width = 640; c.height = 96; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 640, 96); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.font = '700 108px "Barlow Condensed", sans-serif'; for (let i = 0; i < 10; i++) x.fillText(i, i * 64 + 32, 86, 58); return cyfry = kanwa(c, false); }

// --- wspólny kawałek wierzchołków: kość z wiersza kolarza, potem ustawienie kolarza na drodze ---
const RUCH = `
attribute float iR; attribute vec4 skinIndex, skinWeight; uniform highp sampler2D tP, tI;
void ruch(inout vec3 p, inout vec3 n){ int w = int(iR+.5); vec4 a = vec4(0.), b = a, c = a, P = vec4(p,1.); int x;
#define KOSC(I,U) if (U > .004) { x = int(I+.5)*3; a += U*texelFetch(tP, ivec2(x,w), 0); b += U*texelFetch(tP, ivec2(x+1,w), 0); c += U*texelFetch(tP, ivec2(x+2,w), 0); }
  KOSC(skinIndex.x, skinWeight.x) KOSC(skinIndex.y, skinWeight.y) KOSC(skinIndex.z, skinWeight.z) KOSC(skinIndex.w, skinWeight.w)
  P = vec4(dot(a,P), dot(b,P), dot(c,P), 1.); n = vec3(dot(a.xyz,n), dot(b.xyz,n), dot(c.xyz,n));
  a = texelFetch(tI, ivec2(0,w), 0); b = texelFetch(tI, ivec2(1,w), 0); c = texelFetch(tI, ivec2(2,w), 0); p = vec3(dot(a,P), dot(b,P), dot(c,P)); n = vec3(dot(a.xyz,n), dot(b.xyz,n), dot(c.xyz,n)); }`;

// Mieszanie szkieletów: wiersz tI[3] = poza z, poza do, ile, kąt korby; tI[4] = kąt koła, głowa (obrót, skłon, przechył)
const MIESZAJ = (W, n) => { const K = W.sz.nr, o0 = W.sz.o0, v = a => `vec3(${a.map(x => x.toFixed(5)).join()})`; return `
precision highp float; precision highp int; uniform highp sampler2D tB, tI; out vec4 kol; int B, w; vec4 I3, I4; ivec4 F; float ff;
vec4 wiersz(int b, int r){ int x = b*3+r; return mix(mix(texelFetch(tB, ivec2(x,F.x),0), texelFetch(tB, ivec2(x,F.y),0), ff), mix(texelFetch(tB, ivec2(x,F.z),0), texelFetch(tB, ivec2(x,F.w),0), ff), I3.z); }
mat4 kosc(int b){ return transpose(mat4(wiersz(b,0), wiersz(b,1), wiersz(b,2), vec4(0.,0.,0.,1.))); }
mat3 obrot(float k){ float y = I4.y*k, x = -I4.z*k, z = I4.w*k, cy = cos(y), sy = sin(y), cx = cos(x), sx = sin(x), cz = cos(z), sz = sin(z); return mat3(cy,0.,-sy, 0.,1.,0., sy,0.,cy)*mat3(cz,sz,0., -sz,cz,0., 0.,0.,1.)*mat3(1.,0.,0., 0.,cx,sx, 0.,-sx,cx); }
void main(){ ivec2 c = ivec2(gl_FragCoord.xy); B = c.x/3; int r = c.x-B*3; w = c.y; I3 = texelFetch(tI, ivec2(3,w),0); I4 = texelFetch(tI, ivec2(4,w),0);
  float f = I3.w; int f0 = int(floor(f)) % ${FAZ}, f1 = (f0+1) % ${FAZ}; ff = fract(f); int a = int(I3.x+.5)*${FAZ}, d = int(I3.y+.5)*${FAZ}; F = ivec4(a+f0, a+f1, d+f0, d+f1);
  if (B == ${K.przod} || B == ${K.tyl}) { vec4 q = wiersz(B, r); vec2 o = B == ${K.przod} ? vec2(.34,-.629) : vec2(.34,.37); float C = cos(I4.x), S = sin(I4.x); // koło kręci się wokół osi
    vec3 e = vec3(q.x, q.y*C + q.z*S, -q.y*S + q.z*C); kol = vec4(e, q.w + dot(q.yz, o) - dot(e.yz, o)); return; }
  if (B == ${K.szyja} || B == ${K.glowa}) { mat4 S = kosc(${K.szyja}); mat3 O = obrot(.45); vec3 os = (S*vec4(${v(o0[K.szyja])},1.)).xyz; mat4 M = S; vec3 na = os; if (B == ${K.glowa}) { M = kosc(B); vec3 g = (M*vec4(${v(o0[K.glowa])},1.)).xyz; na = os + O*(g-os); os = g; O = obrot(1.); }
    mat3 R = O*mat3(M); vec3 t = O*(M[3].xyz-os)+na; kol = vec4(R[0][r], R[1][r], R[2][r], t[r]); return; }
  kol = wiersz(B, r); }`; };

export const POZIOMY = ['pelny', 'bliski', 'sredni', 'daleki', 'plamka'];
export class Tlum {
  // ile: najwięcej kolarzy naraz
  constructor(scena, { telefon = false, ile = 160 } = {}) {
    const W = this.W = dane(), n = W.sz.ile; this.scena = scena; this.ile = ile; this.I = new Float32Array(SZEROKO * 4 * ile); this.tI = new THREE.DataTexture(this.I, SZEROKO, ile, THREE.RGBAFormat, THREE.FloatType); this.tI.needsUpdate = true; this.g = new THREE.Group(); this.g.name = 'tlum'; scena.add(this.g);
    this.rt = null; this.pelnaPrecyzja = true; wszystkieStroje(W, telefon); const U = this.U = { uT: { value: 0 }, tP: { value: null }, tI: { value: this.tI }, tS: { value: stroje.t }, tC: { value: obrazCyfr() } };
    this.mPozy = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, uniforms: { tB: { value: upieczPozy(W) }, tI: { value: this.tI } }, vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: MIESZAJ(W, n) }); this.scPozy = new THREE.Scene(); { const g = new THREE.PlaneGeometry(2, 2), q = new THREE.Mesh(g, this.mPozy); q.frustumCulled = false; this.scPozy.add(q); } this.kPozy = new THREE.Camera(); this.szerPozy = n * 3;
    const m = [2, 1, 0].map(q => this.material(W, q)), cien = this.cien(), siatki = [telefon ? 1 : 0, 1, 2, 3, 4]; this.p = siatki.map((nr, i) => this.siatka(W.siatki[nr] || W.siatki[2], m[i < 2 ? 0 : i === 2 ? 1 : 2], POZIOMY[i]));
    for (const o of this.p) { o.o.receiveShadow = true; }
    this.c = [2, 3].map(nr => { const o = this.siatka(W.siatki[nr] || W.siatki[2], NIC, 'cien' + nr); o.o.castShadow = true; o.o.customDepthMaterial = cien; o.o.onBeforeRender = () => { o.G.instanceCount = 0; }; o.o.onBeforeShadow = () => { o.G.instanceCount = o.n; }; return o; });
    this.m = this.siatka(W.mgla, this.mgla(), 'mgla'); this.m.o.renderOrder = 2; // rozmyte szprychy
    const stare = this.stare = scena.onBeforeRender; this.hak = scena.onBeforeRender = (R, ...r) => { stare.call(scena, R, ...r); this.przed(R); };
  }
  siatka(z, m, nazwa) { const G = new THREE.InstancedBufferGeometry(), a = new THREE.InstancedBufferAttribute(new Float32Array(this.ile), 1); G.setIndex(z.index); for (const k in z.attributes) G.setAttribute(k, z.attributes[k]); a.setUsage(THREE.DynamicDrawUsage); G.setAttribute('iR', a); G.instanceCount = 0; const o = new THREE.Mesh(G, m); o.frustumCulled = false; o.name = nazwa; o.visible = false; this.g.add(o); return { o, G, a, n: 0 }; }
  // ile: 2 fałdy i cyfry, 1 same cyfry, 0 ani jedno, ani drugie
  material(W, ile) {
    const { U } = this, t = W.j.karty.tyl, nx = (t[0] + t[2] / 2) / W.j.szer, ny = 56.4 / W.j.wys, m = new THREE.MeshStandardMaterial({ map: obrazMaski(W), roughness: 1, metalness: 1, normalMap: ile > 1 ? faldyStroju() : null });
    return doMaterialu(m, s => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + RUCH + '\nuniform float uT; varying vec4 vD; varying vec3 vS;').replace('#include <beginnormal_vertex>', `vec3 objectNormal = normal, pozR = position; vD = texelFetch(tI, ivec2(5, int(iR+.5)), 0); { vec4 e = texelFetch(tI, ivec2(6, int(iR+.5)), 0); vS = e.rgb; ${ile ? ruchome.SZPRYCHY('pozR', 'normal', 'e.a') + (ile > 1 ? ruchome.TRZEPOT('pozR', 'objectNormal', '(uT + vD.w*9.)', 'e.a*34.') : '') : ''} } ruch(pozR, objectNormal);`).replace('#include <begin_vertex>', 'vec3 transformed = pozR;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vD; varying vec3 vS; uniform mediump sampler2DArray tS; uniform sampler2D tC;').replace('#include <map_fragment>', `
      { vec3 k = texture(tS, vec3(vMapUv, floor(vD.x+.5))).rgb, ms = texture2D(map, vMapUv).rgb; k *= mix(vec3(1.), vS, ms.r); float bt = floor(vD.z+.5); if (bt > .5) k = mix(k, bt < 1.5 ? vec3(.012) : bt < 2.5 ? vec3(.40,.02,.02) : vec3(.05,.10,.30), ms.g); k = mix(k, k*(.6+1.6*vec3(fract(vD.w*7.), fract(vD.w*13.), fract(vD.w*23.))), ms.b);
      ${ile ? `vec2 q = vec2(abs(vMapUv.x-${nx.toFixed(5)})-${(7.2 / W.j.szer).toFixed(5)}, vMapUv.y-${ny.toFixed(5)})/vec2(${(10.5 / W.j.szer).toFixed(5)}, ${(8.4 / W.j.wys).toFixed(5)}); if (vMapUv.x < ${nx.toFixed(5)}) q.x = -q.x; vec2 gx = dFdx(vMapUv)*vec2(${(W.j.szer / 10.5).toFixed(4)}, ${(W.j.wys / 8.4).toFixed(4)}), gy = dFdy(vMapUv)*vec2(${(W.j.szer / 10.5).toFixed(4)}, ${(W.j.wys / 8.4).toFixed(4)});
      if (abs(q.x) < .5 && abs(q.y) < .42) { float N = floor(vD.y+.5), nd = N > 99.5 ? 3. : N > 9.5 ? 2. : 1., wd = nd > 2.5 ? .30 : .38, x = q.x/wd + nd*.5, i = floor(x); if (N > .5 && i >= 0. && i < nd) { float d = mod(floor(N/(nd-i < 1.5 ? 1. : nd-i < 2.5 ? 10. : 100.) + .001), 10.); vec2 sk = vec2(.1/wd, 1./.84); k = mix(k, vec3(.006,.007,.010), textureGrad(tC, vec2((d + fract(x))*.1, (q.y+.42)/.84), gx*sk, gy*sk).r); } }` : ''}
      diffuseColor.rgb = k; }`); }, '-tlum' + ile);
  }
  mgla() { const { U } = this, m = new THREE.MeshBasicMaterial({ color: 0x0b0b0d, transparent: true, depthWrite: false, side: THREE.DoubleSide }); m.onBeforeCompile = s => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + RUCH + '\nvarying vec2 vRz; varying float vO;').replace('#include <begin_vertex>', 'vec3 transformed = position, nieN = vec3(0.,1.,0.); ruch(transformed, nieN); vRz = uv; vO = texelFetch(tI, ivec2(6, int(iR+.5)), 0).a;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vRz; varying float vO;').replace('#include <map_fragment>', ROZMYCIE('vO')); }; m.customProgramCacheKey = () => 'szosa-tlum-mgla'; return m; }
  cien() { const { U } = this, g = new THREE.MeshDepthMaterial(); g.onBeforeCompile = s => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + RUCH).replace('#include <begin_vertex>', 'vec3 transformed = position, nieN = vec3(0.,1.,0.); ruch(transformed, nieN);').replace('#include <project_vertex>', 'float ro = step(' + (this.W.j.kosci.length - .5) + ', skinIndex.x); transformed.y += .045*ro;\n#include <project_vertex>\ngl_Position.z -= .0011*ro;'); }; /* rower odrobinę bliżej słońca: inaczej cień zaczyna się kilkanaście centymetrów za kołem */ g.customProgramCacheKey = () => 'szosa-tlum-cien'; return g; }
  nowa() { for (const o of this.p) o.n = 0; for (const o of this.c) o.n = 0; this.m.n = 0; }
  dodaj(l, w) { const o = this.p[l]; o.a.array[o.n++] = w; }
  dodajMgle(w) { const o = this.m; o.a.array[o.n++] = w; }
  dodajCien(l, w) { const o = this.c[l]; o.a.array[o.n++] = w; }
  // po wypełnieniu wierszy: wysyła, co się zmieniło
  wyslij() { for (const o of [...this.p, ...this.c, this.m]) { o.G.instanceCount = o.n; o.o.visible = o.n > 0; if (o.n) { o.a.clearUpdateRanges(); o.a.addUpdateRange(0, o.n); o.a.needsUpdate = true; } } this.tI.needsUpdate = true; this.brudne = true; }
  przed(R) {
    if (stroje.warstwy) wyslijStroje(R); if (!this.brudne) return; this.brudne = false;
    if (!this.rt) { const pelna = R.extensions.has('EXT_color_buffer_float'); this.rt = new THREE.WebGLRenderTarget(this.szerPozy, this.ile, { type: pelna ? THREE.FloatType : THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false, generateMipmaps: false }); this.U.tP.value = this.rt.texture; }
    const c = R.getRenderTarget(), t = R.toneMapping, inf = R.info.autoReset; R.info.autoReset = false; R.setRenderTarget(this.rt); R.render(this.scPozy, this.kPozy); R.setRenderTarget(c); R.info.autoReset = inf; R.toneMapping = t;
  }
  zwolnij() { if (this.scena.onBeforeRender === this.hak) this.scena.onBeforeRender = this.stare; for (const o of [...this.p, ...this.c, this.m]) { o.G.dispose(); if (o.o.material !== NIC) o.o.material.dispose(); } this.c[0].o.customDepthMaterial.dispose(); this.rt?.dispose(); this.mPozy.dispose(); this.tI.dispose(); this.scPozy.children[0].geometry.dispose(); this.scena.remove(this.g); }
}
const NIC = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
