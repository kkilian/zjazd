// Kolarz i rower Traguardo. Z siodła widać sam rower, z tyłu (agrafki, upadki) całość z logo na plecach, kasku i kole.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
let wzor = null; const V0 = new THREE.Color();
const obraz = async n => { const i = new Image(); i.src = `t/${n}.webp`; await i.decode(); return i; };
function znak(i, kolor) { const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0); if (kolor) { x.globalCompositeOperation = 'source-in'; x.fillStyle = kolor; x.fillRect(0, 0, c.width, c.height); } const t = new THREE.CanvasTexture(c); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
// zLekkim: od razu także uproszczony kolarz dla rywali i peletonu (wyścig)
export async function wczytajKolarza(zLekkim = false) { const [gl, kask, rower, plecy] = await Promise.all([new GLTFLoader().loadAsync('m/kolarz.glb'), obraz('znak-kask'), obraz('znak-rower'), obraz('znak-plecy'), zLekkim && wczytajLekkiego()]); wzor = { gl: gl.scene, kask, rower, plecy }; return wzor; }
// stroj: kolor koszulki i skarpet; bez niego zostaje biały z konfiguratora
// nogi: pełny model gracza też kręci korbą i wstaje w pedały, a z siodła widać własne uda i kolana (zMna(false)); kokpit: rower z widok.js, żeby ręce i licznik kołysały się razem z ramą. Bez tego wygląda i kosztuje jak zawsze
// lekki: uproszczony rywal z kręcącymi się nogami, jedno rysowanie i ok. 7,6 tys. trójkątów zamiast 53 tys.; numer: startowy na plecach, drugi: kolor rękawów i pasa
export function zrobKolarza(rodzic, stroj = null, { lekki = false, numer = 0, drugi = null, nogi = false, kokpit = null } = {}) {
  if (lekki) return zrobLekkiego(rodzic, stroj ?? 0xf6f3ea, drugi, numer);
  const g = new THREE.Group(), r = new THREE.Group(), czl = new THREE.Group(), kolo = new THREE.Group(), kask = znak(wzor.kask), tex = { znak_l: kask, znak_p: kask, znak_rower: znak(wzor.rower), znak_plecy: znak(wzor.plecy, stroj ? '#f6f3ea' : null) }; g.add(r, czl); rodzic.add(g); kolo.position.set(0, .34, -.629); r.add(kolo);
  for (const o0 of wzor.gl.children) { const o = o0.clone(); o.traverse(m => { if (!m.isMesh) return; m.castShadow = m.receiveShadow = true; m.frustumCulled = false; if (tex[o.name]) { m.material = new THREE.MeshStandardMaterial({ map: tex[o.name], transparent: true, depthWrite: false, roughness: .55, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }); m.castShadow = false; return; } m.material = m.material.clone(); m.material.vertexColors = true;
      if (stroj && o.name === 'kolarz_mat') { const G = m.geometry = m.geometry.clone(), c = G.attributes.color, p = G.attributes.position, n = new Float32Array(c.count * 3), S = new THREE.Color(stroj); for (let i = 0; i < c.count; i++) { V0.setRGB(c.getX(i), c.getY(i), c.getZ(i)); const mx = Math.max(V0.r, V0.g, V0.b), mn = Math.min(V0.r, V0.g, V0.b); if (mx > .12 && (mx - mn) / mx < .16) V0.multiply(S); n.set([V0.r, V0.g, V0.b], i * 3); } G.setAttribute('color', new THREE.BufferAttribute(n, 3)); } });
    if (o.name.startsWith('kolo')) { o.position.sub(kolo.position); kolo.add(o); } else (o.name.startsWith('rower') || o.name === 'znak_rower' ? r : czl).add(o); }
  let zg = 0; const zywe = nogi ? ozywPelny(g, r, czl, kokpit) : null;
  return { g, rower: r, czlowiek: czl, krok: zywe?.krok, oko: zywe?.oko, zMna(t) { zywe ? zywe.zMna(t) : czl.visible = t; }, klatka(dt, b, pod) { zywe?.klatka(dt, b, pod); kolo.rotation.x -= b.v / .34 * dt; zg += (THREE.MathUtils.clamp(b.fi * 2.2, -1, 1) - zg) * Math.min(1, dt * 6); czl.position.x = zg * .018; czl.rotation.z = -zg * .045; } };
}

// --- lekki kolarz: jedna siatka, ruch liczy karta graficzna. Ten sam kod dla pojedynczego rywala i dla peletonu instancjami. ---
let lekkie = null, czekaLekki = null;
export const wczytajLekkiego = () => czekaLekki ??= new GLTFLoader().loadAsync('m/kolarz-lekki.glb').then(gl => { lekkie = {}; for (const m of gl.scene.children) lekkie[m.name] = kosci(m.geometry); return lekkie; });
export const siatkaLekka = n => lekkie[n];
const [CIALO, SKORA, KASK, SKARPETA, BUT, SPODENKI, RAMA, KOLO, KORBA, STROJ] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
// Staw jako (y, z). Prawa noga (x > 0) ma w modelu korbę z tyłu, lewa z przodu.
const BIODRO = [.97, .03], NOGA = { 1: { k: [.72, -.05], a: [.36, .225], o: [.27, .1435] }, [-1]: { k: [.795, -.235], a: [.395, -.075], o: [.27, -.2015] } }, UDO = .30, PODUDZIE = .442;
const gladko = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, jedn = (a, b) => { const y = b[0] - a[0], z = b[1] - a[1], l = Math.hypot(y, z); return [y / l, z / l, l]; };
// Wagi z położenia wierzchołka: udo, podudzie, stopa, tułów (jak mocno unosi się przy staniu w pedałach). aR: rodzaj części i połysk.
function waga(x, y, z, r, K, i) {
  if (r === RAMA || r === KOLO || r === KORBA) return; const glowa = r === KASK || y > 1.06 && z < -.36 && Math.abs(x) < .1 && r !== STROJ;
  K[i * 4 + 3] = glowa ? .34 : gladko(-.62, .02, z); if (glowa || z < -.42 || y > 1.0) return;
  const N = NOGA[x > 0 ? 1 : -1], u = jedn(BIODRO, N.k), s = jedn(N.k, N.a), t = ((y - BIODRO[0]) * u[0] + (z - BIODRO[1]) * u[1]) / u[2], ny = u[0] + s[0], nz = u[1] + s[1], nl = Math.hypot(ny, nz);
  K[i * 4] = gladko(.04, .62, t) * gladko(0, .04, Math.abs(x)); K[i * 4 + 1] = gladko(-.05, .05, ((y - N.k[0]) * ny + (z - N.k[1]) * nz) / nl); K[i * 4 + 2] = r === BUT || r === CIALO && y < .45 ? 1 : gladko(-.03, .03, (y - N.a[0]) * s[0] + (z - N.a[1]) * s[1]);
}
function kosci(G) {
  const p = G.attributes.position, c = G.attributes._czesc, n = p.count, K = new Float32Array(n * 4), R = new Float32Array(n * 2), C = new Float32Array(n * 3), k0 = G.attributes.color;
  for (let i = 0; i < n; i++) { const r = c.getX(i); R[i * 2] = r; R[i * 2 + 1] = c.getY(i) / 100; for (let q = 0; q < 3; q++) C[i * 3 + q] = k0.getComponent(i, q) ** 2; waga(p.getX(i), p.getY(i), p.getZ(i), r, K, i); }
  G.setAttribute('aK', new THREE.BufferAttribute(K, 4)); G.setAttribute('aR', new THREE.BufferAttribute(R, 2)); G.setAttribute('color', new THREE.BufferAttribute(C, 3)); G.deleteAttribute('_czesc'); return G;
}
// Pełny model nie ma opisanych części: korbę i tarcze poznaje po tym, że osobny kawałek siatki leży dokładnie na osi suportu.
function kosciPelne(G, nazwa) {
  const p = G.attributes.position, n = p.count, K = new Float32Array(n * 4), R = new Float32Array(n * 2), rower = nazwa.startsWith('rower'); let kor = null;
  if (rower) { // kawałki siatki: łączy wierzchołki z tego samego miejsca i z jednego trójkąta
    const o = new Int32Array(n).map((_, i) => i), f = i => { while (o[i] !== i) i = o[i] = o[o[i]]; return i; }, M = new Map(), I = G.index.array; for (let i = 0; i < n; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v * 5000)).join(); M.has(k) ? o[f(i)] = f(M.get(k)) : M.set(k, i); } for (let i = 0; i < I.length; i += 3) { o[f(I[i])] = f(I[i + 1]); o[f(I[i + 1])] = f(I[i + 2]); }
    const B = new Map(); for (let i = 0; i < n; i++) { const k = f(i), y = p.getY(i), z = p.getZ(i), b = B.get(k); if (!b) B.set(k, [y, y, z, z]); else { b[0] = Math.min(b[0], y); b[1] = Math.max(b[1], y); b[2] = Math.min(b[2], z); b[3] = Math.max(b[3], z); } } kor = i => { const b = B.get(f(i)); return Math.hypot((b[0] + b[1]) / 2 - .27, (b[2] + b[3]) / 2 + .029) < .012; };
  }
  for (let i = 0; i < n; i++) { const y = p.getY(i), r = rower ? kor(i) ? KORBA : RAMA : nazwa === 'kolarz_polysk' ? y > .6 ? KASK : BUT : nazwa === 'znak_plecy' ? STROJ : nazwa === 'kolarz_mat' ? CIALO : KASK; R[i * 2] = r; waga(p.getX(i), y, p.getZ(i), r, K, i); }
  G.setAttribute('aK', new THREE.BufferAttribute(K, 4)); G.setAttribute('aR', new THREE.BufferAttribute(R, 2)); return G;
}
// Z siodła rysuje się tylko nogi: reszta ciała jest za okiem, ale rzuca cień. Nogi są wtedy odrobinę bliżej kierownicy niż naprawdę, bo oko gry siedzi dalej niż prawdziwa głowa.
const OKO = { dy: .05, dz: -.15 };
const NAUDZIE = `
  { float ciemny = 1.-smoothstep(.05,.09,max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))), udo = ciemny*step(.35,vNog)*step(.5,vRp.y); // spodenki: granat z boku, różowa lamówka, napis wzdłuż uda
    float bok = smoothstep(.028,.032,vUd.y); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.0116,.0245,.075), udo*bok); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.72,.24,.40), udo*(1.-smoothstep(.0012,.0022,abs(vUd.y-.030))));
    vec2 q = vec2((vUd.x-.085)/.150, vUd.z*(vUd.y+.004)/.026+.5); if (q.x > 0. && q.x < 1. && q.y > 0. && q.y < 1.) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.80,.78,.74), udo*texture2D(tU, q).a*.92); }`;
function ozywPelny(g, r, czl, kokpit) {
  const U = { iR: { value: new THREE.Vector4() }, iA: { value: new THREE.Color() }, iB: { value: new THREE.Color() }, iN: { value: 31 }, iO: { value: new THREE.Vector3() }, tU: { value: znak(wzor.rower, '#f6f3ea') } }, kr = new Krok(0), tylkoZa = []; kr.f = 0; let za = true;
  g.traverse(o => { if (!o.isMesh) return; const n = wzor.gl.children.find(q => q.name === o.name || q.name === o.parent?.name)?.name || ''; if (/^(kolarz_metal|znak_(l|p|plecy))$/.test(n)) tylkoZa.push(o); if (!/^(kolarz_|rower_(polysk|metal)|znak_)/.test(n) || n === 'znak_rower') return;
    o.geometry = kosciPelne(o.geometry.clone(), n); ruszaMaterial(o.material, U, n === 'kolarz_mat' ? 'pelny-cialo' : 'pelny', s => { s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 iO; uniform sampler2D tU; varying float vNog; varying vec3 vUd, vRp;').replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (iO.x > .5 && vNog < .22) discard;').replace('#include <color_fragment>', `#include <color_fragment>${n === 'kolarz_mat' ? NAUDZIE : ''}`); }); o.material.defines = { ...o.material.defines, PELNY: 1 }; if (o.castShadow) o.customDepthMaterial = ruszaCien({ ...U, iO: { value: new THREE.Vector3() } }, true); });
  const oko = { p: 0, x: 0, y: 0, z: 0, pochyl: 0, fov: 80 };
  return { krok: kr, oko, zMna(t) { za = t; for (const o of tylkoZa) o.visible = t; }, klatka(dt, b, pod) {
    kr.klatka(dt, b.v, b.spadek, { pedal: b.moc > 20, fi: b.fi, korba: b.korba ?? null, stoi: b.stoi ?? 0, slaby: b.bomba > 0 }); const w = kr.w, st = kr.st; U.iR.value.set(kr.f, st, 0, 0); if (za) U.iO.value.set(0, 0, 0); else U.iO.value.set(1, OKO.dy * (1 - st), OKO.dz * (1 - .9 * st)); r.rotation.z = w; kokpit?.uloz?.(w, st);
    // na podjeździe oko siada wyżej i patrzy trochę w dół, żeby było widać kolana; w stójce idzie do przodu i kołysze się przeciwnie do ramy
    oko.p += ((pod ? 1 : 0) - oko.p) * (1 - Math.exp(-dt * 1.8)); const e = oko.p; oko.x = -w * .22; oko.y = .09 * e + .05 * st; oko.z = -.12 * e + .08 * st; oko.pochyl = -.19 * e;
  } };
}
const v2 = a => `vec2(${a.map(x => x.toFixed(4)).join(',')})`;
const RUCH = `attribute vec4 aK; attribute vec2 aR; varying vec3 vRp; varying vec4 vRk;
#ifdef USE_INSTANCING
attribute vec4 iR; attribute vec3 iA, iB; attribute float iN;
#else
uniform vec4 iR; uniform vec3 iA, iB; uniform float iN;
#endif
varying vec3 vA, vB; varying float vN;
#ifdef PELNY
uniform vec3 iO; varying float vNog; varying vec3 vUd;
#endif
vec2 zm(vec2 a, vec2 b){ return vec2(a.x*b.x-a.y*b.y, a.x*b.y+a.y*b.x); }
vec2 zd(vec2 a, vec2 b){ return vec2(a.x*b.x+a.y*b.y, a.y*b.x-a.x*b.y)/dot(b,b); }
vec2 zo(float f){ return vec2(cos(f), -sin(f)); }
// iR: kąt korby, stanie w pedałach 0..1, kąt koła, przechył ciała
void ruch(inout vec3 p, inout vec3 n){
  vRp = p; vA = iA; vB = iB; vN = iN; float r = aR.x; vRk = vec4(step(8.5,r), step(1.5,r)*step(r,3.5), aR.y, step(1.5,r)*step(r,2.5)); float f = iR.x, st = iR.y, boki = 1.;
  if (r > 5.5 && r < 8.5) { if (r > 6.5) { bool ko = r < 7.5; vec2 o = ko ? vec2(.34,-.629) : ${v2([.27, -.029])}, q = zo(ko ? iR.z : f); p.yz = o + zm(p.yz-o, q); n.yz = zm(n.yz, q); } }
  else {
    float s = p.x > 0. ? 1. : -1., a = f + (s > 0. ? 4.712389 : 1.570796); bool P = s > 0.; vec2 H0 = ${v2(BIODRO)}, K0 = P ? ${v2(NOGA[1].k)} : ${v2(NOGA[-1].k)}, A0 = P ? ${v2(NOGA[1].a)} : ${v2(NOGA[-1].a)}, O0 = P ? ${v2(NOGA[1].o)} : ${v2(NOGA[-1].o)};
    vec2 un = vec2(.105+.012*cos(2.*f), -.13)*st, H1 = H0 + un + vec2(.010*cos(a),0.), O1 = ${v2([.27, -.029])} + .1725*vec2(cos(a), -sin(a));
    float pa = .22*cos(a)*cos(a) - .10*cos(a) + .10*st; vec2 qF = zo(pa), A1 = O1 + zm(A0-O0, qF), d = A1-H1; float D = length(d), k = max(1., D/${((UDO + PODUDZIE) * .992).toFixed(4)}), lu = ${UDO.toFixed(3)}*k, lp = ${PODUDZIE.toFixed(3)}*k, e = (lu*lu-lp*lp+D*D)/(2.*D); d /= D; vec2 K1 = H1 + d*e + vec2(-d.y,d.x)*sqrt(max(0.,lu*lu-e*e));
    #ifdef PELNY
    { vec2 h = normalize(K0-H0), c = p.yz-H0; float przod = dot(c, vec2(h.y,-h.x)); vUd = vec3(dot(c,h), (abs(p.x)-.093)+(przod > 0. ? 0. : 9.), s); }
    #endif
    vec2 qU = zd(K1-H1, K0-H0), qP = zd(A1-K1, A0-K0), t = p.yz + un*aK.w, m = n.yz; float ko = sin(f+.6);
    t = mix(t, H1+zm(p.yz-H0,qU), aK.x); t = mix(t, K1+zm(p.yz-K0,qP), aK.y); t = mix(t, A1+zm(p.yz-A0,qF), aK.z);
    m = mix(m, zm(m,normalize(qU)), aK.x); m = mix(m, zm(n.yz,normalize(qP)), aK.y); m = mix(m, zm(n.yz,qF), aK.z); p.yz = t; n.yz = m; float nog = max(aK.x,max(aK.y,aK.z));
    p.x += (1.-nog)*aK.w*(iR.w*(.018+.05*(p.y-.9)) - ko*(.012+.03*st)); boki = mix(1.-smoothstep(0.,.5,aK.w), mix(.25,mix(.7,1.,aK.z),aK.y), nog);
  }
  #ifdef PELNY
  vNog = r > 5.5 && r < 8.5 ? 1. : max(aK.x, max(aK.y, aK.z)); if (r > 5.5 && r < 8.5) boki = 0.; else p.yz += iO.yz; // ramą kołysze grupa, bo koła nie mają tych atrybutów
  #endif
  float w = boki*(.015+.095*st)*sin(f+.6)*step(.05,st); p.xy = vec2(p.x*cos(w)-p.y*sin(w), p.x*sin(w)+p.y*cos(w));
}`;
let numery = null; // numery startowe w jednym obrazie: 8 kolumn, 4 rzędy
export const NUMERY = [11, 24, 37, 52, 68, 73, 81, 95, 102, 115, 126, 133, 141, 154, 162, 177, 183, 191, 204, 213, 12, 25, 38, 53, 69, 74, 82, 96, 103, 116, 127, 0];
function obrazNumerow() { if (numery) return numery; const c = document.createElement('canvas'); c.width = 1024; c.height = 384; const x = c.getContext('2d'); x.textAlign = 'center'; x.textBaseline = 'middle'; NUMERY.forEach((n, i) => { const u = i % 8 * 128, v = Math.floor(i / 8) * 96; x.fillStyle = n ? '#f6f3ea' : '#fff'; x.fillRect(u, v, 128, 96); x.fillStyle = '#12151c'; x.font = '700 92px "Barlow Condensed", sans-serif'; if (n) x.fillText(n, u + 64, v + 53, 112); }); numery = new THREE.CanvasTexture(c); numery.colorSpace = THREE.SRGBColorSpace; numery.anisotropy = 8; return numery; }
function ruszaMaterial(m, U, klucz, fragment) { m.onBeforeCompile = s => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + RUCH).replace('#include <beginnormal_vertex>', 'vec3 objectNormal = normal, pozR = position; ruch(pozR, objectNormal);').replace('#include <begin_vertex>', 'vec3 transformed = pozR;'); fragment?.(s); }; m.customProgramCacheKey = () => klucz; return m; }
function ruszaCien(U, pelny) { const g = new THREE.MeshDepthMaterial(); g.onBeforeCompile = s => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + RUCH).replace('#include <begin_vertex>', 'vec3 transformed = position, nieN = vec3(0.,1.,0.); ruch(transformed, nieN);'); }; g.customProgramCacheKey = () => pelny ? 'pelny-cien' : 'kolarz-cien'; if (pelny) g.defines = { ...g.defines, PELNY: 1 }; return g; }
export function materialLekki(uni = {}) {
  const U = { tN: { value: obrazNumerow() }, ...uni }, m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .7, metalness: .04, side: THREE.DoubleSide });
  ruszaMaterial(m, U, 'lekki', s => {
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vRp, vA, vB; varying vec4 vRk; varying float vN; uniform sampler2D tN;').replace('#include <color_fragment>', `
      vec3 kB = vColor.rgb; { // koszulka w kolorze, rękawy i pas w drugim; na dole pleców biały numer
        float rek = step(vRp.z,-.235)*step(-.605,vRp.z)*max(step(.145,abs(vRp.x)), step(vRp.y,1.10)), pas = step(abs(vRp.z+.235),.032), gl = step(abs(vRp.x),.018); vec3 str = mix(vA, vB, max(rek, pas)), ka = mix(vA, vB, gl);
        float spod = 1.11-.75*max(0.,-vRp.z-.01)-vRp.y; spod = smoothstep(-.0015,.0015,spod)*step(-.42,vRp.z); kB = mix(kB, kB*mix(str*1.12, vec3(.019,.019,.021), spod), step(.5,vRk.x)); kB = mix(kB, kB*mix(vA,ka,vRk.w)*1.1, step(.5,vRk.y));
        vec2 q = vec2(vRp.x/.150+.5, (-vRp.z-.015)/.115); if (vRk.x > .5 && vRp.y > 1.0 && vN < 30.5 && q.x > 0. && q.x < 1. && q.y > 0. && q.y < 1.) { float i = floor(vN+.5); kB = texture2D(tN, (vec2(mod(i,8.), 3.-floor(i/8.))+q)/vec2(8.,4.)).rgb*.92; }
      } diffuseColor.rgb *= kB;`).replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(vRk.z, .2, 1.);'); });
  return { m, g: ruszaCien(U) };
}
// Kadencja i postawa jednego kolarza. Pod górę kręci, w dół trzyma korby poziomo, przy ataku wstaje w pedały.
export class Krok {
  constructor(ziarno = Math.random()) { this.f = ziarno * 6.28; this.z = ziarno; this.st = 0; this.k = 0; this.zg = 0; this.t = ziarno * 40; }
  // korba: kąt z fizyki, gdy ktoś go liczy; stoi 0..1: ile stania w pedałach, gdy ktoś o tym decyduje
  klatka(dt, v, spadek, { atak = false, slaby = false, fi = 0, pedal = null, korba = null, stoi = null } = {}) {
    let kr = pedal ?? (v > .4 && (spadek > -.012 || v < 6 || atak && v < 13) && Math.abs(fi) < .3), dk = 0; if (korba !== null) { dk = korba - (this.kb ?? korba); this.kb = korba; kr = dk > 1e-5 && dk < 2; }
    const zryw = stoi === null && kr && spadek > .035 && !slaby && Math.sin((this.t += dt) * .34 + this.z * 20) > .72; // na stromym co jakiś czas każdy na chwilę wstaje
    if (kr) this.f += korba !== null ? dk : dt * 6.283 * Math.min(1.75, Math.max(.75, v / 3.5 * (slaby ? .8 : 1))); else if (dt) this.f += (Math.ceil(this.f / Math.PI - .02) * Math.PI - this.f) * Math.min(1, dt * 4);
    const cel = !kr && korba === null ? 0 : stoi !== null ? Math.max(stoi, kr ? .06 : 0) : !kr ? 0 : atak ? 1 : zryw ? .8 : slaby ? .22 : .1; this.st += (cel - this.st) * Math.min(1, dt * 3.5); this.k = (this.k + v / .34 * dt) % 6.2832; this.zg += (Math.min(1, Math.max(-1, fi * 2.2)) + (slaby && kr ? Math.sin(this.f) * .8 : 0) - this.zg) * Math.min(1, dt * 6); if (this.f > 628.3) this.f -= 628.3185; return this;
  }
  get w() { return this.st > .05 ? (.015 + .095 * this.st) * Math.sin(this.f + .6) : 0; } // przechył ramy, ten sam co w RUCH
}
let kolejny = 0;
function zrobLekkiego(rodzic, stroj, drugi, numer) {
  numer ||= NUMERY[kolejny++ % 10];
  const g = new THREE.Group(), A = new THREE.Color(stroj), kr = new Krok(), U = { iR: { value: new THREE.Vector4() }, iA: { value: A }, iB: { value: drugi === null ? A.clone().lerp(new THREE.Color(0xf6f3ea), .85) : new THREE.Color(drugi) }, iN: { value: Math.max(0, NUMERY.indexOf(numer) < 0 ? 31 : NUMERY.indexOf(numer)) } }, { m, g: cien } = materialLekki(U), o = new THREE.Mesh(new THREE.BufferGeometry(), m); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; o.customDepthMaterial = cien; g.add(o); rodzic.add(g);
  if (lekkie) o.geometry = lekkie.bliski; else { o.visible = false; wczytajLekkiego().then(l => { o.geometry = l.bliski; o.visible = true; }); }
  return { g, rower: o, czlowiek: o, krok: kr, zMna(t) { o.visible = t; }, klatka(dt, b) { kr.klatka(dt, b.v, Math.tan(g.rotation.x / .95), { atak: b.atak, slaby: b.slaby, fi: b.fi, korba: b.korba ?? null, stoi: b.stoi ?? null, pedal: b.moc === undefined ? null : b.moc > 20 }); U.iR.value.set(kr.f, kr.st, kr.k, kr.zg); } };
}
