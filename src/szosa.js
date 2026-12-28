// Rower szosowy i kolarz ze szkieletem: jeden plik m/szosa.dat, jeden obraz stroju, kości liczone na żywo w szkielet.js.
// Gracz ok. 44 tys. trójkątów w dwóch rysowaniach, rywal ok. 9 tys. w jednym, peleton instancjami z tych samych póz.
import * as THREE from 'three';
import { KASETA, POSTAWY, Szkielet, prom, zebX } from './szkielet.js';
import { faldy, maluj } from './stroj.js';
const { sin, cos, min, max, abs, PI } = Math, clamp = (v, a, b) => min(b, max(a, v)), lerp = (a, b, t) => a + (b - a) * t, gladko = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const obraz = async n => { const i = new Image(); i.src = `t/${n}.webp`; await i.decode(); return i; };
let W = null, czeka = null; // wspólne dane: siatki, szkielet, znaki
export const wczytajSzose = () => czeka ??= (async () => {
  const [b, plecy, rower, kask] = await Promise.all([fetch('m/szosa.dat' + new URL(import.meta.url).search).then(r => { if (!r.ok) throw new Error('szosa.dat ' + r.status); return r.arrayBuffer(); }), obraz('znak-plecy'), obraz('znak-rower'), obraz('znak-kask')]);
  const n = new DataView(b).getUint32(0, true), j = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), T = { Int16: Int16Array, Uint16: Uint16Array, Uint8: Uint8Array, Int8: Int8Array }, buf = q => { const [o, l, t] = j.bufory[q]; return new T[t](b.slice(4 + n + o, 4 + n + o + l * T[t].BYTES_PER_ELEMENT)); };
  const siatki = j.siatki.map((s, i) => { const G = new THREE.BufferGeometry(), p = buf('poz' + i), P = new Float32Array(p.length), A = (n, a, k, norm = true) => G.setAttribute(n, new THREE.BufferAttribute(a, k, norm)); for (let q = 0; q < p.length; q++) P[q] = p[q] / 32000 + (q % 3 === 1 ? .85 : 0); A('position', P, 3, false); A('normal', buf('nor' + i), 3); A('uv', buf('uv' + i), 2); A('skinIndex', buf('ki' + i), 4, false); A('skinWeight', buf('kw' + i), 4); A('aM', buf('mat' + i), 3); G.setIndex(new THREE.BufferAttribute(buf('ix' + i), 1)); G.userData = s; G.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, .85, -.13), 1.25); return G; });
  return W = { j, siatki, sz: new Szkielet(j), plecy, rower, kask, mgla: tarczeMgly(j) };
})();
const wycinek = (G, a, n) => { const g = new THREE.BufferGeometry(); for (const k in G.attributes) g.setAttribute(k, G.attributes[k]); g.setIndex(G.index); g.setDrawRange(a, n); g.boundingSphere = G.boundingSphere; return g; };

// --- stroje ---
const TRAGUARDO = { A: '#c3c0b8', B: '#17213d', C: '#c3c0b8', akcent: '#c8587e', lakier: '#16254c', kask: '#cbc8c0', buty: '#cbc8c0', skarpety: '#cbc8c0', spodenki: '#11141d', rekawiczka: '#151b2e', szklo: '#3a5f96', wzor: 0 };
const hex = c => '#' + new THREE.Color(c).getHexString(), jasny = c => { const h = {}; new THREE.Color(c).getHSL(h); return h.l; };
const kanwa = (c, sr = true) => { const t = new THREE.CanvasTexture(c); t.flipY = false; if (sr) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
export const NUMERY = [11, 24, 37, 52, 68, 73, 81, 95, 102, 115, 126, 133, 141, 154, 162, 177, 183, 191, 204, 213, 12, 25, 38, 53, 69, 74, 82, 96, 103, 116, 127, 0];
let kolejny = 0;
function strojRywala(stroj, drugi, numer) { const i = kolejny++, A = hex(stroj), l = jasny(stroj), B = drugi === null || drugi === undefined ? (l > .55 ? '#15171d' : '#cfccc3') : hex(drugi); return { A, B, C: l > .55 ? '#15171d' : '#cfccc3', akcent: A, lakier: l > .3 ? A : '#1a1c22', kask: i % 2 ? '#cbc8c0' : '#15171d', buty: i % 3 ? '#cbc8c0' : '#17181d', skarpety: i % 2 ? '#cbc8c0' : '#15171d', skora: ['#a87a5c', '#b58a6c', '#976a4d', '#bd9274'][i % 4], szklo: ['#33507c', '#7c3a2c', '#2c6a52', '#6b5a24'][i % 4], wzor: 1 + i % 5, numer: numer || NUMERY[i % 10], ziarno: i + 2 }; }

// Sylwetki: numer startowy -> wzrost, masa, barki, poprawka postawy (miednica, brzuch, klatka, kark, głowa, łokcie w bok). Góral lekki i wyżej na siodle, zjazdowiec cięższy i niżej.
const BUDOWA = { 11: [.968, .92, .96, [-3, -3, -2, 0, 1, .06]], 24: [.956, .90, .95, [-1, -4, 0, 2, 0, -.10]], 37: [1.016, 1.03, 1.02, [4, 4, 2, -2, 0, -.06]], 52: [1.030, 1.08, 1.05, [3, 5, 3, -1, -1, .10]], 86: [1, .99, 1, [2, 0, 0, 0, 0, -.12]], 78: [1.012, 1.03, 1.02, [0, 2, 1, 0, 1, .04]], 73: [1, 1, 1, null] };
const los = i => { const x = Math.sin(i * 91.7 + 13.1) * 43758.5; return x - Math.floor(x); };

// --- materiał: jeden dla całego kolarza z rowerem; aM = cień zagłębień, szorstkość, metal ---
// Łańcuch to taśma, na której cieniowanie rysuje ogniwa; uN.x przesuwa je w centymetrach, uN.y zwęża szprychy, uN.z rozmywa ogniwa
const LANCUCH = () => { const k = W.j.karty.lancuch, f = x => x.toFixed(6); return `if (vMapUv.y > ${f((k[1] + .1) / W.j.wys)} && vMapUv.x > ${f((k[0] + .1) / W.j.szer)} && vMapUv.y < ${f((k[1] + k[3]) / W.j.wys)}) { float s = (vMapUv.x*${f(W.j.szer)} - ${f(k[0] + .5)})*${f(137 / 31)} + uN.x, q = (vMapUv.y*${f(W.j.wys)} - ${f(k[1] + 3)})/2.4*.4;
  float w = max(fwidth(s), uN.z), o = fract(s/2.54), pd = abs(fract(s/1.27 + .5) - .5)*1.27, h = max(.25, sqrt(max(0., .1764 - pd*pd))), pl = smoothstep(.03, -.03, abs(q) - h); vec3 kol = mix(vec3(.030), mix(vec3(.30,.31,.33), vec3(.50,.51,.53), step(.5, o)), pl); kol = mix(kol, vec3(.72), smoothstep(.03, -.03, length(vec2(pd, q)) - .15)); diffuseColor.rgb = mix(kol, vec3(.27), smoothstep(.35, 1.5, w))*vM.x; }`; };
function doMaterialu(m, dodaj) {
  m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aM; varying vec3 vM;').replace('#include <uv_vertex>', '#include <uv_vertex>\nvM = aM;').replace('#include <shadowmap_vertex>', '#ifdef USE_SHADOWMAP\nworldPosition.xyz += transformNormalByInverseViewMatrix(transformedNormal, viewMatrix) * .014;\n#endif\n#include <shadowmap_vertex>'); // odsunięcie cienia: bez niego skraj światła na barkach i udach łamie się w trójkąty
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vM;').replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb *= vM.x;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vM.y;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vM.z;').replace('#include <aomap_fragment>', 'reflectedLight.indirectSpecular *= vM.x; reflectedLight.directSpecular *= vM.x;'); dodaj?.(s); };
  m.customProgramCacheKey = () => 'szosa' + (dodaj ? '-i' : ''); return m;
}
function material(map, uN) {
  const pas = `abs(uv.x - ${((W.j.paleta.indexOf('szprycha') * 4 + 2) / W.j.szer).toFixed(5)}) < .004 && uv.y > ${(178 / W.j.wys).toFixed(5)}`;
  return doMaterialu(new THREE.MeshStandardMaterial({ map, roughness: 1, metalness: 1, normalMap: W.faldy ??= kanwa(faldy(W.j, matchMedia('(pointer: coarse)').matches ? 512 : 1024), false) }), s => { s.uniforms.uN = { value: uN }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec3 uN;').replace('#include <begin_vertex>', `#include <begin_vertex>\nif (${pas}) transformed -= normal*.0014*uN.y;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uN;').replace('float roughnessFactor', LANCUCH() + '\nfloat roughnessFactor'); });
}
// Szprychy w ruchu: dwie przezroczyste tarcze w kołach, gęstsze przy piaście
function tarczeMgly(j) {
  const n = 40, P = [], U = [], K = [], G = new THREE.BufferGeometry(), I = [], nr = q => j.kosci.length + j.rower.indexOf(q); for (const [b, z] of [['przod', -.629], ['tyl', .37]]) { const o = P.length / 3; for (let i = 0; i <= n; i++) for (const r of [.026, .2745]) { const a = i / n * 2 * PI; P.push(0, .34 + r * sin(a), z + r * cos(a)); U.push(i / n, r < .1 ? 0 : 1); K.push(nr(b), 0, 0, 0); } for (let i = 0; i < n; i++) { const q = o + i * 2; I.push(q, q + 1, q + 2, q + 2, q + 1, q + 3); } }
  G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('normal', new THREE.Float32BufferAttribute(P.map((v, i) => i % 3 ? 0 : 1), 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); G.setAttribute('skinIndex', new THREE.Uint8BufferAttribute(K, 4)); G.setAttribute('skinWeight', new THREE.Float32BufferAttribute(K.map((v, i) => i % 4 ? 0 : 1), 4)); G.setIndex(I); G.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, .34, -.13), .9);
  const c = document.createElement('canvas'); c.width = 256; c.height = 64; const x = c.getContext('2d'), im = x.createImageData(256, 64); for (let v = 0; v < 64; v++) for (let u = 0; u < 256; u++) { const r = .026 + (.2745 - .026) * (v + .5) / 64, s = .5 + .5 * cos(u / 256 * 24 * 2 * PI), a = min(.85, 24 * .0032 / (2 * PI * r)) * (.55 + .9 * s * s), q = (v * 256 + u) * 4; im.data[q] = im.data[q + 1] = im.data[q + 2] = 22; im.data[q + 3] = 255 * a; } x.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 4; return { G, t };
}
const KLATKA = { nr: -1, n: 0 }, PUSTY = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }); // nic nie rysuje, ale siatka dalej rzuca cień
class Kosci extends THREE.Skeleton { // macierze liczy Szkielet, więc nie ma drzewa kości ani przeliczania w rendererze
  constructor(ile) { super(Array.from({ length: ile }, () => new THREE.Bone()), Array.from({ length: ile }, () => new THREE.Matrix4())); this.poza = new Float32Array(ile * 16); }
  update() {} wyslij() { this.boneMatrices.set(this.poza); if (this.boneTexture) this.boneTexture.needsUpdate = true; }
}
function siatka(G, m, sk) { const o = new THREE.SkinnedMesh(G, m); o.bind(sk, new THREE.Matrix4()); o.bindMode = 'detached'; o.boundingSphere = G.boundingSphere; o.castShadow = o.receiveShadow = true; return o; }

// --- co kolarz robi: z prędkości, mocy i hamulców powstaje płynna postawa ---
export class Krok {
  constructor(ziarno = Math.random()) { Object.assign(this, { z: ziarno, f: ziarno * 6.2832, k: 0, t: ziarno * 40, sto: 0, dolny: 0, tuck: 0, luz: 0, wiwat: 0, zg: 0, ster: 0, hp: 0, ht: 0, wys: .3, odd: ziarno * 6, kr: 1, zm: 0, glowa: [0, 0, 0], przech: 0, garb: 0, mo: .4, rytm: 1, blat: 1, zeb: 5, r1: prom(52), x1: 0, r2: prom(19), x2: zebX(5), kas: 0, lan: 0, zm_: 0, ob: 0, ok: 0, vk: 0 }); }
  // s: rower albo rywal; czytane pola mogą nie istnieć
  klatka(dt, v, spadek, s = {}) {
    if (!(dt > 0)) dt = 0; this.t += dt; const fi = s.fi || 0, d = (n, cel, t) => this[n] += (cel - this[n]) * (1 - Math.exp(-dt * t)), slaby = s.slaby || s.bomba > 0, hamP = +s.przod || 0, hamT = +s.tyl || 0;
    // korba: kąt z fizyki prowadzi przyrostami, bez niego kadencja wynika z prędkości; bez pedałowania korby poziomo, w zakręcie zewnętrzna noga w dół
    let kr, dk = 0; if (typeof s.korba === 'number') { dk = s.korba - (this.kb ?? s.korba); this.kb = s.korba; if (dk < 0 || dk > 2) dk = 0; kr = dk > dt * 2.5; } else { kr = s.pedal ?? (v > .4 && (spadek > -.012 || v < 6 || s.atak && v < 13) && abs(fi) < .3 && hamP + hamT < .1); if (kr) dk = dt * 6.283 * clamp(v / 3.5 * (slaby ? .8 : 1), .75, 1.75); }
    if (dt) d('kr', kr ? 1 : 0, kr ? 9 : 5);
    if (kr) this.f += dk; else if (dt) { const cel = abs(fi) > .22 && v > 3 ? (fi > 0 ? PI / 2 : -PI / 2) : 0, okr = cel ? 2 * PI : PI, r = this.f - cel, e = r - Math.round(r / okr) * okr; this.f -= e * (1 - Math.exp(-dt * 4.5)); }
    if (kr) { const dl = dk * this.r1; this.kas = (this.kas + dl / this.r2) % 6.2832; this.lan = (this.lan + dl * 100) % 254; } if (dt) this.biegi(dt, v, kr ? dk / dt : 0);
    this.k = (this.k + v / .34 * dt) % 6.2832; if (abs(this.f) > 628.3185) this.f -= 628.3185 * Math.sign(this.f);
    const zryw = s.stoi === undefined && kr && spadek > .035 && !slaby && sin(this.t * .34 + this.z * 20) > .72; // na stromym co jakiś czas każdy na chwilę wstaje
    d('sto', !kr && !(s.stoi > .5) ? 0 : s.stoi ?? (s.atak && spadek > -.02 ? 1 : zryw ? .85 : 0), 4.2); d('tuck', clamp(s.tuck || 0, 0, 1) || (s.atak && !kr && v > 14 ? .8 : 0), 5); d('luz', clamp(s.relaks || 0, 0, 1), 2.2); d('wiwat', clamp(s.wiwat || 0, 0, 1), 3);
    if (dt) { const szybko = v > (this.zjazd ? 7 : 9) && spadek < -.012 || hamP + hamT > .12 && v > 6.5; this.zjazd = szybko; const p = this.dolny; d('dolny', szybko ? 1 : 0, 4); this.zm = 4 * this.dolny * (1 - this.dolny); }
    d('hp', hamP, 14); d('ht', hamT, 14); d('zg', clamp(fi * 2.2, -1, 1), 6); d('ster', s.sterKier ?? clamp(9.81 * Math.tan(fi) / max(v * v, 9) * .9, -.42, .42) * .16 + (s.ster || 0) * .035, 12);
    const wysilek = clamp(max((s.moc || (s.atak ? 420 : kr && spadek > .02 ? 260 : 120)) / 520, s.glebia || 0, slaby ? .9 : 0, v < .3 && s.relaks ? .9 : 0), .15, 1); d('wys', wysilek, .6); d('mo', kr ? clamp(((s.moc ?? (s.atak ? 420 : 240)) - 120) / 330, .1, 1) : 0, 3); this.rytm = slaby ? 1 + .45 * sin(this.t * 2.3) * sin(this.t * .71 + 2) : 1 + .12 * sin(this.t * .9 + this.z * 9); this.odd += dt * (1.6 + 3.4 * this.wys); // zmęczony kołysze się nierówno
    d('garb', slaby ? .055 : (s.glebia || 0) * .05 + this.sto * .02, 2);
    // głowa patrzy w zakręt i trzyma poziom; na całość pracuje, w kryzysie opada
    const g = this.glowa, a = 1 - Math.exp(-dt * 5); g[0] += (-fi * .95 - g[0]) * a; g[1] += ((slaby ? 13 + 5 * sin(this.t * .9) : (s.glebia || 0) * 12) + this.sto * 3 - g[1]) * a; g[2] += (fi * .55 - g[2]) * a;
    this.ok = (.004 + .110 * this.sto) * sin(this.f + 4.712389 - .25) * (.25 + .75 * this.kr) * (this.sto > .03 ? 1 : 0); this.przech = (.004 + .003 * this.mo + (.095 + .075 * this.mo) * this.sto) * this.rytm * sin(this.f + 4.712389 - .25) * (.15 + .85 * this.kr); this.slaby = slaby; return this;
  }
  // Przełożenie dobrane do prędkości i kadencji: blat 52 albo 36, zębatka z kasety; łańcuch przechodzi w ułamku sekundy
  biegi(dt, v, ob) {
    const a = 1 - Math.exp(-dt * 2.5); this.vk += (v / .34 - this.vk) * a; if (ob > 1) this.ob += (ob - this.ob) * a; this.zm_ -= dt; const p = this.vk / max(this.ob, 2);
    if (this.zm_ < 0 && ob > 1 && this.vk > 2) { const b = p > 2.35 ? 1 : p < 1.95 ? 0 : this.blat, c = (b ? 52 : 36) / p; let n = this.zeb; if (b !== this.blat || abs(KASETA[n] - c) > (c > 22 ? 1.9 : 1.1)) { n = 0; for (let i = 1; i < 12; i++) if (abs(KASETA[i] - c) < abs(KASETA[n] - c)) n = i; } if (b !== this.blat || n !== this.zeb) { this.zm_ = 1.1; this.blat = b; this.zeb = n; } }
    const e = 1 - Math.exp(-dt * 11), k = (n, c) => this[n] += (c - this[n]) * e; k('r1', prom(this.blat ? 52 : 36)); k('x1', this.blat ? 0 : -.0075); k('r2', prom(KASETA[this.zeb])); k('x2', zebX(this.zeb));
  }
  get w() { return this.przech; }
  get st() { return this.sto - (1 - this.sto) * min(2, this.dolny + this.tuck); } // jedna liczba dla peletonu: 1 stoi, 0 siedzi, -1 dolny chwyt, -2 schowany
  // liczby dla szkieletu
  poza(siodlo = 0) {
    const m = (a, b, t) => a.map((x, i) => lerp(x, b[i], t)); let q = m(POSTAWY.siedzi, POSTAWY.dolny, this.dolny); q = m(q, POSTAWY.schowany, this.tuck); q = m(q, POSTAWY.stojka, this.sto); q = m(q, POSTAWY.luz, this.luz); q = m(q, POSTAWY.triumf, this.wiwat); if (this.slaby) { q[3] += 2; q[4] += 4; q[5] += 3; } if (this.styl) { const e = (1 - this.wiwat) * (1 - .6 * this.tuck); for (let i = 0; i < 5; i++) q[2 + i] += this.styl[i] * e; q[7] += this.styl[5] * e; }
    const dol = max(this.dolny * (1 - this.sto), this.tuck) * (1 - this.luz) * (1 - this.wiwat), gora = this.luz * (1 - this.wiwat), wi = this.wiwat;
    return { postawa: q, chwyt: { klamki: max(0, 1 - dol - gora - wi), dolny: dol, gora, wiwat: wi }, lukChwytu: 4 * dol * (1 - dol), f: this.f, kolo: -this.k, kol: this.kr, przech: this.przech, ster: -this.ster, ham: [this.hp, this.ht], stoi: this.sto, zg: this.zg, bok: this.zg * .022, glowa: [this.glowa[0], this.glowa[1], this.glowa[2]], garb: this.garb * sin(this.odd * .5), oddech: sin(this.odd) * (.5 + 1.9 * this.wys), siodlo, moc: this.mo, rytm: this.rytm, budowa: this.budowa, bieg: this };
  }
}

// Z siodła oko gry siedzi za plecami prawdziwego kolarza. Barki podchodzą pod oko i patrzą razem z nim, nogi trochę do przodu, żeby było widać kolana.
export const OKO = { dol: .165, tyl: .105, biodra: [-.10, .10], nogi: [0, .030, -.060], nogiSt: [0, .02, -.04] }; const CIECIE = .9, pomoc = new THREE.Vector3(), okoW = new THREE.Vector3(), odw = new THREE.Matrix4();
// stroj: kolor koszulki rywala, bez niego Traguardo; lekki: uproszczony; numer startowy i drugi kolor dla rywali
export function zrobKolarza(rodzic, stroj = null, { lekki = false, numer = 0, drugi = null, rozmiar = 0 } = {}) {
  const gracz = stroj === null, telefon = matchMedia('(pointer: coarse)').matches, bok = rozmiar || (gracz ? telefon ? 1024 : 2048 : telefon ? 512 : 1024), ryw = gracz ? null : strojRywala(stroj, drugi, numer), kolega = numer === 78, /* Sartori jedzie w tej samej drużynie, tylko w ciemnym kasku */ spec = gracz || kolega ? { ...TRAGUARDO, logo: W, numer: gracz ? 73 : numer, ...(kolega ? { kask: '#17213d', szklo: '#7c3a2c' } : {}) } : ryw;
  const uN = new THREE.Vector3(), map = kanwa(maluj(W.j, bok, bok, spec)), m = material(map, uN), sk = new Kosci(W.sz.ile), g = new THREE.Group(), kr = new Krok(gracz ? 0 : Math.random()), pelny = W.siatki[lekki ? 1 : 0], [nR, nK, nT] = pelny.userData.cz.map(x => x * 3); rodzic.add(g); if (gracz) kr.f = 0;
  const bud = BUDOWA[gracz ? 73 : numer] || [.97 + .06 * los(kolejny), .94 + .13 * los(kolejny + 40), 1, [4 * los(kolejny + 7) - 2, 0, 3 * los(kolejny + 9) - 1, 0, 0, .2 * los(kolejny + 3) - .1]]; if (!gracz) g.scale.setScalar(bud[0]); kr.budowa = W.sz.budowa(bud[1], bud[2]); kr.styl = bud[3];
  const mgla = new THREE.SkinnedMesh(W.mgla.G, new THREE.MeshBasicMaterial({ map: W.mgla.t, transparent: true, depthWrite: false, side: THREE.DoubleSide, opacity: 0 })); mgla.bind(sk, new THREE.Matrix4()); mgla.bindMode = 'detached'; mgla.boundingSphere = W.mgla.G.boundingSphere; mgla.visible = false; mgla.name = 'mgla'; g.add(mgla);
  const siatki = (gracz ? [wycinek(pelny, 0, nR + nK), wycinek(pelny, nR + nK, nT)] : [pelny]).map(G => siatka(G, m, sk)); g.add(...siatki);
  let odl = 0, wid = 1; siatki[0].onBeforeRender = (r, sc, kam) => { odl = pomoc.setFromMatrixPosition(g.matrixWorld).distanceTo(kam.position); wid = .9 * kam.projectionMatrix.elements[5] / max(odl, .1); if (wid > .34) { if (KLATKA.nr !== r.info.render.frame) { KLATKA.nr = r.info.render.frame; KLATKA.n = 0; } if (KLATKA.n++ > 3) wid = .33; } }; // wid: jaką część wysokości kadru zajmuje kolarz; najwyżej czterech naraz w pełnej dokładności
  const oko = { p: 0, x: 0, y: 0, z: 0, pochyl: 0 }, kier = W.sz.nr.kier * 16, gdzie = { z: 9, oko: [0, 1.36, -.02], wzrok: 0, gleba: false }; let zewn = false; // z: ile metrów od siodła jest kamera
  const przelicz = () => {
    const p = kr.poza(gracz && !gdzie.z ? 1 : 0);
    if (gracz) { siatki[1].material = gdzie.z ? m : PUSTY; siatki[0].geometry.setDrawRange(0, gdzie.gleba ? nR : nR + nK); }
    if (p.siodlo) { const e = gdzie.oko, w = gdzie.wzrok, st = kr.sto; p.wzrok = w; p.oko = [e[0] - sin(w) * OKO.tyl, e[1] - OKO.dol, e[2] + cos(w) * OKO.tyl]; p.nogi = OKO.nogi.map((x, i) => lerp(x, OKO.nogiSt[i], st) * (1 - .8 * kr.tuck) * (1 - .6 * abs(kr.zg))); p.nogi[1] += .085 * oko.p * (1 - .5 * st) - .17 * kr.tuck; p.nogi[2] -= .09 * oko.p * (1 - .5 * st); p.biodra = [0, OKO.biodra[0], OKO.biodra[1] + .05 * oko.p + .20 * st]; }
    W.sz.licz(p, sk.poza); sk.wyslij(); const l = rodzic.userData.licznik; if (l && gracz) l.matrix.fromArray(sk.poza, kier);
  };
  return { g, krok: kr, oko, material: m, siatki, szkielet: sk,
    zMna(t) { if (!zewn && gdzie.z !== (t ? 9 : 0)) { gdzie.z = t ? 9 : 0; przelicz(); } }, // dla podglądów: cały kolarz albo widok z siodła
    // kam: gotowa kamera; siodlo i wzrok: gdzie stałaby i jak patrzyła z siodła. Ostatni metr dolotu jest cięciem, jak w filmie:
    // bliżej niż CIECIE kamera staje od razu w siodle, więc nigdy nie przelatuje przez głowę ani nie pokazuje ciała bez tułowia.
    widok(kam, siodlo, wzrok, gleba = false) {
      zewn = true; gdzie.z = kam.position.distanceTo(siodlo); if (gleba || gdzie.z < CIECIE) gdzie.z = 0; gdzie.gleba = !!gleba; if (!gdzie.z && !gleba) { kam.position.copy(siodlo); kam.quaternion.copy(wzrok); }
      rodzic.updateMatrixWorld(); odw.copy(g.matrixWorld).invert(); gdzie.oko = okoW.copy(siodlo).applyMatrix4(odw).toArray(); pomoc.set(0, 0, -1).applyQuaternion(kam.quaternion).transformDirection(odw); gdzie.wzrok = clamp(Math.atan2(pomoc.x, -pomoc.z), -1.2, 1.2); przelicz();
    },
    klatka(dt, s, pod = false) {
      kr.klatka(dt, s.v || 0, s.spadek ?? s.p?.spadek ?? 0, s); if (!g.visible) return; if (!gracz) { const G = W.siatki[wid > .4 && !telefon ? 0 : odl > 42 && wid < .12 ? 2 : wid < .34 || telefon ? 1 : siatki[0].geometry === W.siatki[0] ? 0 : 1]; if (siatki[0].geometry !== G) siatki[0].geometry = G; }
      { const u = gladko(3.5, 13, s.v || 0), blisko = wid > .12 || gracz && gdzie.z; uN.set(kr.lan, .85 * u, 1.1 * kr.kr * clamp(kr.ob * kr.r1 - .75, 0, 1)); mgla.visible = u > .02 && !!blisko; mgla.material.opacity = u; } if (!zewn) przelicz();
      // na podjeździe oko siada wyżej i patrzy trochę w dół, żeby było widać kolana; w stójce kołysze się przeciwnie do ramy
      oko.p += ((pod ? 1 : 0) - oko.p) * (1 - Math.exp(-dt * 1.8)); const e = oko.p; oko.x = -kr.ok * .22; oko.y = .09 * e + .05 * kr.sto; oko.z = -.12 * e + .08 * kr.sto; oko.pochyl = -.215 * e;
    } };
}

// --- to, co main.js zna jako rower z siodła: grupa w świecie, licznik i kilka uchwytów, które dziś liczy szkielet ---
export function budujRower(scena) {
  const g = new THREE.Group(), st = new THREE.Group(), O = () => new THREE.Object3D(); g.rotation.order = 'YXZ'; scena.add(g); const klamki = [O(), O()], kolo = O();
  const c = document.createElement('canvas'); c.width = 240; c.height = 384; const x = c.getContext('2d'), tx = kanwa(c), l = new THREE.Group(); l.matrixAutoUpdate = false; const ek = new THREE.Mesh(new THREE.PlaneGeometry(.0530, .0850), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false })); tx.flipY = true; ek.position.set(0, .9727 + .0010, -.5797); ek.rotation.x = -PI / 2 + .34; ek.name = 'licznik'; l.add(ek); g.add(l); g.userData.licznik = l;
  let ost = 0; const cz = (r, t, a, b) => { x.font = `${r > 60 ? 700 : 600} ${r}px "Barlow Condensed", sans-serif`; x.fillText(t, a, b); };
  return { g, st, klamki, kolo, dlonie: { zegnij() {} }, zOczu() {}, lic: { rysuj(t, r, S) { if (t - ost < .2) return; ost = t; x.fillStyle = '#dfe5dc'; x.fillRect(0, 0, 240, 384); x.fillStyle = '#10140f'; x.textAlign = 'center'; cz(204, Math.round(r.v * 3.6), 120, 168); cz(34, 'km/h', 120, 204); x.fillRect(14, 218, 212, 3); cz(88, (r.spadek * 100).toFixed(0).replace('-', '\u2212') + '%', 120, 296); cz(62, Math.round(r.y / S) + ' m', 120, 362); tx.needsUpdate = true; } } };
}

// --- peleton: te same pozy zapisane w obrazie (32 kąty korby, 4 postawy), instancje czytają je w shaderze ---
const FAZ = 32, POST = 4; let pozy = null, maski = null, numery = null;
function obrazPoz() {
  if (pozy) return pozy; const { sz } = W, n = sz.ile, D = new Float32Array(n * 3 * 4 * FAZ * POST), o = new Float32Array(n * 16), kr = new Krok(0);
  for (let q = 0; q < POST; q++) for (let i = 0; i < FAZ; i++) { Object.assign(kr, { f: i / FAZ * 2 * PI, sto: q === 3 ? 1 : 0, dolny: q < 2 ? 1 : 0, tuck: q === 0 ? 1 : 0, k: 0, kr: 1, glowa: [0, 0, 0] }); kr.przech = (.004 + .110 * kr.sto) * sin(kr.f + 4.712389 - .25); const p = kr.poza(); p.oddech = 0; sz.licz(p, o); for (let b = 0; b < n; b++) for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) D[((q * FAZ + i) * n * 3 + b * 3 + r) * 4 + k] = o[b * 16 + k * 4 + r]; }
  pozy = new THREE.DataTexture(D, n * 3, FAZ * POST, THREE.RGBAFormat, THREE.FloatType); pozy.needsUpdate = true; return pozy;
}
function obrazNumerow() { if (numery) return numery; const c = document.createElement('canvas'); c.width = 1024; c.height = 384; const x = c.getContext('2d'); x.textAlign = 'center'; x.textBaseline = 'middle'; NUMERY.forEach((n, i) => { const u = i % 8 * 128, v = Math.floor(i / 8) * 96; x.fillStyle = '#d8d5cb'; x.fillRect(u, v, 128, 96); x.fillStyle = '#12151c'; x.font = '700 92px "Barlow Condensed", sans-serif'; if (n) x.fillText(n, u + 64, v + 53, 112); }); numery = kanwa(c); return numery; }
const RUCH = () => { const n = W.sz.nr, w = [[.34, -.629], [.34, .37]].map(a => `vec2(${a.map(x => x.toFixed(3))})`); return `
attribute vec4 iR, skinIndex, skinWeight; uniform sampler2D tP;
mat4 kosc(float b, int w){ int x = int(b+.5)*3; vec4 r0 = texelFetch(tP, ivec2(x,w), 0), r1 = texelFetch(tP, ivec2(x+1,w), 0), r2 = texelFetch(tP, ivec2(x+2,w), 0); return mat4(r0.x,r1.x,r2.x,0., r0.y,r1.y,r2.y,0., r0.z,r1.z,r2.z,0., r0.w,r1.w,r2.w,1.); }
// iR: kąt korby, postawa (-2 schowany, -1 dolny chwyt, 0 siedzi, 1 stoi), kąt koła, przechył ciała
void ruch(inout vec3 p, inout vec3 n){
  float b = skinIndex.x; if (b > ${n.przod - .5} && b < ${n.tyl + .5}) { vec2 o = b < ${n.przod + .5} ? ${w[0]} : ${w[1]}; float c = cos(iR.z), s = -sin(iR.z); mat2 M = mat2(c,s,-s,c); p.yz = o + M*(p.yz-o); n.yz = M*n.yz; }
  int f = int(floor(fract(iR.x/6.2831853)*${FAZ}.+.5)) % ${FAZ}; float q = clamp(iR.y+2., 0., 2.999); int w = int(q)*${FAZ}+f; float t = q-floor(q);
  mat4 A = kosc(b,w)*skinWeight.x, B = kosc(b,w+${FAZ})*skinWeight.x; if (skinWeight.y > .01) { A += kosc(skinIndex.y,w)*skinWeight.y; B += kosc(skinIndex.y,w+${FAZ})*skinWeight.y; } if (skinWeight.z > .01) { A += kosc(skinIndex.z,w)*skinWeight.z; B += kosc(skinIndex.z,w+${FAZ})*skinWeight.z; } if (skinWeight.w > .01) { A += kosc(skinIndex.w,w)*skinWeight.w; B += kosc(skinIndex.w,w+${FAZ})*skinWeight.w; }
  A = A*(1.-t)+B*t; float g = step(b, ${W.j.kosci.length - .5})*smoothstep(.95,1.5,p.y); p = (A*vec4(p,1.)).xyz; n = mat3(A)*n; p.x += g*iR.w*.03;
}`; };
export const wczytajLekkiego = wczytajSzose, siatkaLekka = n => W.siatki[n === 'bliski' ? 1 : 2];
export function materialLekki(uni = {}) {
  if (!maski) { const s = { A: '#f00', B: '#0f0', C: '#cbc8c0', akcent: '#25272d', lakier: '#17191f', kask: '#cbc8c0', buty: '#cbc8c0', wzor: 4 }; maski = ['baza', 'maska'].map(tryb => kanwa(maluj(W.j, 512, 512, { ...s, tryb }), tryb === 'baza')); }
  const U = { tP: { value: obrazPoz() }, tN: { value: obrazNumerow() }, tK: { value: maski[1] }, ...uni }, inst = s => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + RUCH()); }, t = W.j.karty.tyl, nx = (t[0] + t[2] / 2) / W.j.szer, ny = 56.4 / W.j.wys;
  const m = doMaterialu(new THREE.MeshStandardMaterial({ map: maski[0], roughness: 1, metalness: 1 }), s => { inst(s); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 iA, iB; attribute float iN; varying vec3 vA, vB; varying float vN;').replace('#include <beginnormal_vertex>', 'vec3 objectNormal = normal, pozR = position; ruch(pozR, objectNormal); vA = iA; vB = iB; vN = iN;').replace('#include <begin_vertex>', 'vec3 transformed = pozR;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vA, vB; varying float vN; uniform sampler2D tK, tN;').replace('#include <map_fragment>', `#include <map_fragment>
      { vec2 ms = texture2D(tK, vMapUv).rg; ms *= ms; diffuseColor.rgb += vA*ms.r + vB*ms.g; vec2 q = vec2(abs(vMapUv.x-${nx.toFixed(5)})-${(7.2 / W.j.szer).toFixed(5)}, vMapUv.y-${ny.toFixed(5)})/vec2(${(10.5 / W.j.szer).toFixed(5)}, ${(8.4 / W.j.wys).toFixed(5)}); if (vMapUv.x < ${(nx).toFixed(5)}) q.x = -q.x; q += .5; if (vN < 30.5 && q.x > 0. && q.x < 1. && q.y > 0. && q.y < 1.) { float i = floor(vN+.5); diffuseColor.rgb = texture2D(tN, (vec2(mod(i,8.), floor(i/8.))+q)/vec2(8.,4.)).rgb; } }`); });
  const g = new THREE.MeshDepthMaterial(); g.onBeforeCompile = s => { inst(s); s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position, nieN = vec3(0.,1.,0.); ruch(transformed, nieN);'); }; g.customProgramCacheKey = () => 'szosa-cien-i'; return { m, g };
}
export async function wczytajKolarza() { const w = await wczytajSzose(); return { plecy: w.plecy, rower: w.rower, kask: w.kask }; }
