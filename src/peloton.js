// Tłum kolarzy: z tablic wyścigu (wys.tlum) robi 150 ludzi, każdego trochę innego. Tylko obraz: gdzie kto jedzie, decyduje wyścig.
// Tu powstaje ruch, którego wyścig nie liczy (postawa, głowa, kołysanie), oraz wybór dokładności; samo rysowanie jest w tlum.js.
import * as THREE from 'three';
import { FAZ, ILE_POZ, ILE_SYLWETEK, POZA, SZEROKO, Tlum } from './tlum.js';
import { wczytajSzose } from './kolarz.js';
import { KROK_KOLA, MIGAWKA } from './szosa.js';
import { obraz } from './obraz.js';
const { sin, cos, abs, min, max, floor, hypot, PI, exp } = Math, G = 9.81, clamp = (v, a, b) => min(b, max(a, v)), gladko = t => t * t * (3 - 2 * t), los = i => { const x = sin(i * 127.1 + 31.7) * 43758.5453; return x - floor(x); };
// Jaką część wysokości kadru zajmuje kolarz na granicy poziomu i ilu najwyżej może być na poziomie: pełny, bliski, średni, daleki; reszta to plamka
const PROGI = [.72, .26, .080, .018], PROGI_TEL = [.50, .20, .070, .018], ILU = [2, 12, 40, 200], ILU_TEL = [2, 5, 18, 90], ZAPAS = 1.14, LUZ = [1, 3, 8, 0]; // LUZ: o ilu więcej, jeśli już tam są; bez tego kolarze na granicy limitu zamieniają się co chwilę i mrugają
// karnacje względem tej, którą namalowany jest strój
const KARNACJE = ['#d6a88c', '#c69675', '#b98a6a', '#b08264', '#bd8d6e', '#a5785a', '#cfa083', '#8a5f45', '#5d3f2d', '#c8987a'].map(h => { const a = new THREE.Color(h), b = new THREE.Color('#b08264'); return [a.r / b.r, a.g / b.g, a.b / b.b]; });
// Peleton goniący ucieczkę (akt 3), gdy wyścig nie podaje tablic: rzędy od czoła, na przodzie pociąg jednej drużyny
const RZEDY = [1, 1, 1, 2, 2, 3, 3, 4, 4, 3, 4, 3, 2, 1], ODSTEP = 1.95, DRUZ_AKT3 = [12, 12, 12, 12, 12, 0, 17, 9, 16, 13, 4, 11, 0, 21, 14, 19, 6, 18, 10, 17, 3, 15, 9, 20, 5, 2, 13, 16, 1, 8, 11, 4, 21, 14];

// Obrys gracza: ile miejsca w bok (oś od osi) potrzebuje ktoś, kto jest o d metrów przed nim albo za nim. Ramię w ramię liczą się barki
// i kierownice, dalej noga przy kierownicy, na końcu samo koło przy kierownicy. Wyścig pozwala czasem na mniej, bo liczy ludzi jak punkty.
const MIEJSCE = [[0, .52], [.5, .52], [1.2, .46], [1.35, .33], [1.60, .33], [1.78, 0]];
const miejsce = d => { d = abs(d); if (d >= 1.78) return 0; let i = 1; while (MIEJSCE[i][0] < d) i++; const [a, x] = MIEJSCE[i - 1], [b, y] = MIEJSCE[i]; return x + (y - x) * (d - a) / (b - a); };
// Kto wchodzi w obrys gracza, tego obraz odsuwa w bok. Kto jest obok, zostaje po swojej stronie, nawet gdy wyścig przepuści go przez gracza:
// na drugą przechodzi dopiero przed nim albo za nim. d, b: ile jest przed graczem i ile w prawo od niego, licząc od jego roweru, który bywa skręcony względem drogi
function odsun(o, d, b, dt, off, hw) {
  const m = miejsce(d), x = o.ods || 0, r = b + x; if (!m) o.str = 0; else if (!o.str && (abs(b) < m || abs(r) < m)) { o.str = r < 0 ? -1 : 1; if (abs(r) < .1 && abs(off + o.str * m) > hw - .15) o.str = -o.str; }
  const cel = o.str ? o.str * max(m, o.str * b) - b : 0, lim = (abs(cel) < abs(x) ? 1.3 : 3) * dt; if (!cel && abs(x) < .02) o.str = 0;
  return o.ods = x + clamp((cel - x) * (1 - exp(-dt * 20)), -lim, lim);
}

class Ktos { // to, co widok pamięta o jednym kolarzu
  constructor(i, druz, nr) {
    const l = q => los(i * 13 + q); this.i = i; this.syl = floor(l(1) * ILE_SYLWETEK) % ILE_SYLWETEK; this.skala = .955 + .085 * l(2); this.skora = KARNACJE[floor(l(3) * KARNACJE.length) % KARNACJE.length]; this.but = l(4) < .55 ? 0 : 1 + floor(l(4) * 97) % 3; this.z = l(5); this.druz = druz; this.nr = nr;
    this.f = l(6) * 2 * PI; this.kb = null; this.kr = 1; this.kk = l(7) * 6; this.t = l(8) * 60; this.pa = this.pb = POZA.klamki; this.mix = 1; this.pDo = 0; this.lubi = l(9); this.dal = 0; this.poz = 9; this.gy = this.gp = this.gyC = this.gpC = 0; this.gDo = l(10) * 5; this.zm = 0; this.wz = null; this.zerkC = 0; this.odk = -9; this.w = 0; this.nowy = true;
  }
}
export class PelotonWidok {
  constructor(dr, scena, { telefon = false } = {}) {
    this.dr = dr; this.scena = scena; this.tel = telefon; this.k = []; this.kol = []; this.q = {}; this.q2 = {}; this.im = new WeakMap(); this.sl = new THREE.Vector3(.4, 1, .3); this.odw = new THREE.Quaternion(); this.v = new THREE.Vector3(); this.licz = [0, 0, 0, 0, 0, 0]; this.ilu = telefon ? ILU_TEL : ILU; this.progi = telefon ? PROGI_TEL : PROGI; this.zeg = 0;
    this.gotowe = Promise.all([wczytajSzose(), document.fonts.load('700 20px "Barlow Condensed"', 'AŁ0').catch(() => {})]).then(() => { if (!this.koniec) this.buduj(); });
  }
  buduj() {
    this.T = new Tlum(this.scena, { telefon: this.tel }); this.cienie(); this.slonce = this.scena.children.find(o => o.isDirectionalLight); if (this.slonce) this.sl.copy(this.slonce.position).sub(this.slonce.target.position).normalize();
  }
  // miękkie plamy: pod każdym rowerem ciemniej, a dla tych poza zasięgiem prawdziwego cienia także cień od słońca
  cienie() {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), r = x.createRadialGradient(32, 32, 0, 32, 32, 32); for (let i = 0; i <= 8; i++) r.addColorStop(i / 8, `rgba(255,255,255,${(1 - gladko(i / 8)).toFixed(3)})`); x.fillStyle = r; x.fillRect(0, 0, 64, 64);
    const n = this.ilePlam = this.T.ile * 3, g = new THREE.InstancedBufferGeometry(), p = new THREE.PlaneGeometry(1, 1).rotateX(-PI / 2); g.setIndex(p.index); g.setAttribute('position', p.attributes.position); g.setAttribute('uv', p.attributes.uv); this.cA = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); this.cB = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); for (const [k, a] of [['cA', this.cA], ['cB', this.cB]]) { a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); } g.instanceCount = 0;
    const m = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), color: 0x0b1120, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
    // cB.x: część całkowita to pochylenie w bok w promilach, ułamek to siła
    m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 cA, cB; varying float vC;').replace('#include <begin_vertex>', 'vec3 q = position*vec3(cB.z, 1., cB.w); float cc = cos(cA.w), cs = sin(cA.w); vC = fract(cB.x); vec3 transformed = vec3(cc*q.x - cs*q.z, floor(cB.x)*.001*q.x + cB.y*q.z, cs*q.x + cc*q.z) + cA.xyz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vC;').replace('#include <map_fragment>', 'diffuseColor.a = texture2D(map, vMapUv).a*vC;'); }; m.customProgramCacheKey = () => 'tlum-plama';
    this.ci = new THREE.Mesh(g, m); this.ci.frustumCulled = false; this.ci.visible = false; this.ci.renderOrder = 1; this.T.g.add(this.ci); this.nc = 0;
  }
  // x, y, z względem kamery; th kierunek jazdy; bok i wzdluz: pochylenie podłoża; sila 0..1
  plama(x, y, z, th, bok, wzdluz, sila, szer, dl) { const j = this.nc * 4; if (this.nc >= this.ilePlam) return; this.nc++; const A = this.cA.array, B = this.cB.array; A[j] = x; A[j + 1] = y; A[j + 2] = z; A[j + 3] = th + PI / 2; B[j] = Math.round(bok * 1000) + clamp(sila, 0, .99); B[j + 1] = wzdluz; B[j + 2] = szer; B[j + 3] = dl; }
  // Dwa wywołania: klatka(dt, wys.tlum, wys, kam) z tablic wyścigu albo klatka(dt, s, v, kam): peleton goniący z czołem w s (akt 3)
  klatka(dt, a, b, kam) { if (!this.T) return; if (typeof a === 'number') return this.goni(dt, a, b, kam); this.rysuj(dt, a, kam, b?.ja); if (b?.ja && b.wsz) this.miejsceDla(b, min(dt, .1)); }
  zRoweru(o, x, z, s, ja, dt) { const u = this.scena.userData.gracz; if (!u || abs(s - ja.s) > 4) { o.str = 0; return o.ods = 0; } const dx = x - u.x, dz = z - u.z; return odsun(o, dx * u.c + dz * u.s, dz * u.c - dx * u.s, dt, ja.off, this.dr.wez(ja.s, this.q2).hw); }
  // nazwani rywale mają własne ciała, ustawione już przez wyścig: tu dostają to samo odsunięcie co tłum
  miejsceDla(w, dt) {
    const ja = w.ja; for (const r of w.wsz) { const g = r.k?.g; if (!g || r === ja || r.gracz || !g.visible) continue; const o = this.im.get(r) || {}, P = g.position; if (o.x === P.x && o.z === P.z) { P.x = o.x0; P.z = o.z0; }
      const x = this.zRoweru(o, P.x, P.z, r.s, ja, dt), u = this.scena.userData.gracz; o.x0 = P.x; o.z0 = P.z; if (u) { P.x -= u.s * x; P.z += u.c * x; } o.x = P.x; o.z = P.z; this.im.set(r, o); }
  }
  goni(dt, s, v, kam) {
    const { dr, q } = this; let t = this.wlasny; if (!t) { const n = this.tel ? 22 : RZEDY.reduce((x, y) => x + y, 0); t = this.wlasny = { n, s: new Float32Array(n), off: new Float32Array(n), v: new Float32Array(n), fi: new Float32Array(n), druz: DRUZ_AKT3, nr: Array.from({ length: n }, (_, i) => DRUZ_AKT3[i] * 10 + 1 + i % 8), bok: [], ds: [], od: new Float32Array(n) }; let i = 0, ds = 0; RZEDY.forEach((ile, r) => { for (let j = 0; j < ile && i < n; j++, i++) { t.ds[i] = ds + los(i) * (r < 4 ? .25 : 1.1); t.bok[i] = (ile === 1 ? .1 * (los(i + 9) - .5) : (j / (ile - 1) - .5) * 2 * min(1, .34 * ile)) + (los(i + 70) - .5) * .22; } ds += ODSTEP; }); t.dl = ds; }
    const L = dr.wez(s - t.dl / 2, q), daleko = s < 1 || hypot(L.x - kam.position.x, L.z - kam.position.z) > 900 * min(2.5, obraz.lupa); if (daleko) return this.pusto(); this.zeg += dt; const cx = kam.position.x, cy = kam.position.y, cz = kam.position.z;
    for (let i = 0; i < t.n; i++) { const si = s - t.ds[i] - sin(this.zeg * .13 + i * 2.7) * .4; t.s[i] = si; t.v[i] = si < .5 ? 0 : v; if (si < .5) continue; dr.wez(si + 4, q); const tor = clamp(q.k * 13, -1, 1), hw = q.hw, sz = min(hw - .8, 2.1), off = clamp(tor * (hw - sz * .7 - .8) + t.bok[i] * sz * (1 - .3 * abs(tor)) + sin(this.zeg * .21 + i * 4.1) * .10, -(hw - .6), hw - .6), p = dr.punkt(si, off + t.od[i], q);
      const dx = cx - p.px, dz = cz - p.pz, wz = dx * cos(p.th) + dz * sin(p.th), bo = -dx * sin(p.th) + dz * cos(p.th) + t.od[i], cel = wz > -3 && wz < 7 && abs(bo) < 1.05 && hypot(dx, dz, cy - p.py) < 9 ? (bo > 0 ? bo - 1.05 : bo + 1.05) : 0; t.od[i] += (cel - t.od[i]) * min(1, dt * 2.6); t.off[i] = off + t.od[i]; // nikt nie przejeżdża przez gracza: mijają go bokiem
      t.fi[i] += (clamp(Math.atan(v * v * p.k / G) * .9, -.75, .75) - t.fi[i]) * min(1, dt * 6); }
    this.rysuj(dt, t, kam);
  }
  pusto() { this.T.g.visible = false; }
  rysuj(dt, t, kam, ja = null) {
    const { T, dr, q, k, kol, licz } = this, I = T.I, C = kam.position, cx = C.x, cy = C.y, cz = C.z, n = min(t.n, T.ile); T.g.visible = true; T.g.position.copy(C); T.nowa(); this.nc = 0; while (k.length < n) { const i = k.length, o = new Ktos(i, t.druz[i], t.nr[i]); k.push(o); }
    if (kol.length !== n) { kol.length = 0; for (let i = 0; i < n; i++) kol.push(k[i]); } dt = min(dt, .1); const tg = Math.tan(kam.fov * PI / 360), as = kam.aspect || 1, zoom = 1 / tg, rx = Math.sqrt(1 + tg * tg * as * as) * 1.35, ry = Math.sqrt(1 + tg * tg) * 1.35, near = kam.near; this.odw.copy(kam.quaternion).invert(); const D = this.v, u0 = this.scena.userData.gracz, zSiodla = u0 && hypot(cx - u0.x, cz - u0.z) < 1.2, a5 = 1 - exp(-dt * 6);
    // zasięg prawdziwego cienia: tam, gdzie światło ma swoją mapę
    const L = this.slonce, zc = L?.castShadow ? L.shadow.camera.right : 0, sx = L ? L.target.position.x : 0, sy = L ? L.target.position.y : 0, sz_ = L ? L.target.position.z : 0;
    for (const o of kol) { const i = o.i, s = t.s[i]; o.w = 0; if (!(s >= .5) || !(t.v[i] >= 0)) { o.dal = 1e9; continue; }
      if (o.druz !== t.druz[i] || o.nr !== t.nr[i]) { o.druz = t.druz[i]; o.nr = t.nr[i]; }
      const p = dr.punkt(s, t.off[i], q), bl = ja ? this.zRoweru(o, p.px, p.pz, s, ja, dt) : 0, v = t.v[i], stan = t.stan ? t.stan[i] : 0, slaby = stan === 1 || stan === 2, fi0 = t.fi[i]; if (bl) { const u = this.scena.userData.gracz; p.px -= u.s * bl; p.pz += u.c * bl; } o.t += dt; o.zm += ((slaby ? 1 : 0) - o.zm) * min(1, dt * 1.5);
      // korba: kąt z wyścigu prowadzi przyrostami; bez pedałowania korby poziomo, w zakręcie zewnętrzna noga w dół
      let dk = 0, kr; if (t.korba) { dk = t.korba[i] - (o.kb ?? t.korba[i]); o.kb = t.korba[i]; if (dk < 0 || dk > 2) dk = 0; kr = dk > dt * 2.5; } else { kr = v > .4 && (p.spadek > -.012 || v < 6) && abs(fi0) < .3; if (kr) dk = dt * 2 * PI * clamp(v / 3.5 * (.92 + .16 * o.z), .75, 1.75); }
      o.kr += ((kr ? 1 : 0) - o.kr) * min(1, dt * 7); if (kr) o.f += dk; else if (dt) { const cel = abs(fi0) > .22 && v > 3 ? (fi0 > 0 ? PI / 2 : -PI / 2) : 0, okr = cel ? 2 * PI : PI, r = o.f - cel; o.f -= (r - Math.round(r / okr) * okr) * (1 - exp(-dt * 4.5)); } if (abs(o.f) > 628.3185) o.f -= 628.3185 * Math.sign(o.f); o.kk = (o.kk + min(v / .34 * dt, KROK_KOLA)) % (2 * PI);
      const x = p.px - cx, y = p.py - cy, z = p.pz - cz; o.x = x; o.y = y; o.z_ = z; const dal = hypot(x, y + .8, z); o.wid = .9 * zoom / max(dal, .1); D.set(x, y + .8, z).applyQuaternion(this.odw); const gl = -D.z, widac = gl > -1.35 && abs(D.x) < max(gl, 0) * tg * as + rx && abs(D.y) < max(gl, 0) * tg + ry;
      // długi obiektyw ma daleką bliską płaszczyznę: kto by na niej stanął, znika cały, a nie przecięty na pół
      const tuz = near > .3 && gl < near + .9 || !zSiodla && dal < .8; const cien = zc > 0 && hypot(p.px - sx, p.py - sy, p.pz - sz_) < zc * 1.05 + 1; if (tuz || !widac && !cien) { o.dal = 1e9; o.wz = null; continue; }
      o.dal = dal; o.w = widac ? 1 : 2; o.cien = cien; { // kto mija kamerę albo jest mijany, rzuca w tę stronę krótkie spojrzenie
        const wz = -x * cos(p.th) - z * sin(p.th), bo = x * sin(p.th) - z * cos(p.th), dw = o.wz === null || !dt ? 0 : (wz - o.wz) / dt; o.wz = wz; if (o.t > o.zerkC && abs(bo) > .3 && abs(bo) < 3 && abs(dw) > .5 && abs(dw) < 14 && abs(fi0) < .3 && (dw < 0 ? wz > -1.2 && wz < .8 : wz > -1.2 && wz < 1)) { o.zerkC = o.t + 6 + 9 * o.z; if (o.z < .7 && !slaby) { o.gyC = bo > 0 ? -.9 : .9; o.gpC = .05; o.gDo = .4 + .4 * o.z; } } }
      this.postawa(o, dt, t, i, v, p.spadek, slaby, fi0); this.glowa(o, dt, fi0, v);
      // zmęczony i słaby pływa po drodze, stojący kołysze rowerem (to jest już w pozie)
      const zm = o.zm * clamp(1.3 - v / 12, 0, 1), chw = sin(o.t * 1.9 + o.z * 9) * .6 + sin(o.t * 1.13 + o.z * 5) * .4, bok = zm * chw * .07, le = -(fi0 + zm * cos(o.t * 1.9 + o.z * 9) * .035 + sin(o.t * .8 + o.z * 20) * .006), po = Math.atan(p.spadek) * .95, al = -p.th - PI / 2 + zm * cos(o.t * 1.9 + o.z * 9) * .03, m = o.skala;
      // macierz jak Euler YXZ (al, po, le), w skali kolarza; wiersze 3x4 względem kamery
      const c1 = cos(al), s1 = sin(al), c2 = cos(po), s2 = sin(po), c3 = cos(le), s3 = sin(le); let j = i * SZEROKO * 4;
      I[j] = (c1 * c3 + s1 * s2 * s3) * m; I[j + 1] = (s1 * s2 * c3 - c1 * s3) * m; I[j + 2] = s1 * c2 * m; I[j + 3] = x - sin(p.th) * bok; I[j + 4] = c2 * s3 * m; I[j + 5] = c2 * c3 * m; I[j + 6] = -s2 * m; I[j + 7] = y; I[j + 8] = (c1 * s2 * s3 - s1 * c3) * m; I[j + 9] = (c1 * s2 * c3 + s1 * s3) * m; I[j + 10] = c1 * c2 * m; I[j + 11] = z + cos(p.th) * bok; j += 12;
      const wa = o.syl * ILE_POZ; I[j] = wa + o.pa; I[j + 1] = wa + o.pb; I[j + 2] = gladko(o.mix); let fz = o.f / (2 * PI); fz = (fz - floor(fz)) * FAZ; I[j + 3] = fz; I[j + 4] = o.kk; I[j + 5] = o.gy - fi0 * .95; I[j + 6] = o.gp; I[j + 7] = fi0 * .55 + zm * chw * .10;
      I[j + 8] = o.druz % 22; I[j + 9] = o.nr; I[j + 10] = o.but; I[j + 11] = o.z; I[j + 12] = o.skora[0]; I[j + 13] = o.skora[1]; I[j + 14] = o.skora[2]; I[j + 15] = v / .34 * MIGAWKA;
      // plamy na asfalcie
      if (widac) { const d = o.wid; if (d > .012) this.plama(x, y + .034, z, p.th, p.bank, -p.spadek, .52, .62, 2.05); if (d > .09) for (const w of [.629, -.37]) this.plama(x + cos(p.th) * w * m, y + .036 + p.spadek * w * m, z + sin(p.th) * w * m, p.th, p.bank, -p.spadek, .62, .15, .46); if (!cien) { const h = .75 / max(.35, this.sl.y), px = x - this.sl.x * h, pz = z - this.sl.z * h; this.plama(px, y + .036 + (-this.sl.x * h * cos(p.th) - this.sl.z * h * sin(p.th)) * p.spadek, pz, p.th, p.bank, -p.spadek, .62, .95, 1.9); } } }
    // dokładność: najbliżsi pierwsi, z zapasem na granicy, żeby nikt nie skakał tam i z powrotem
    for (const o of kol) o.kolej = o.dal * (o.poz < 9 ? 1 + .05 * min(o.poz, 4) : 1.2); kol.sort((a, b) => a.kolej - b.kolej); licz.fill(0); let nCien = 0; const { progi } = this, ilu = zoom > 5 && !this.tel ? [max(this.ilu[0], 4), ...this.ilu.slice(1)] : this.ilu, /* mocne zbliżenie: w kadrze mało ludzi, za to z bliska */ maksC = this.tel ? 34 : 90;
    for (const o of kol) { if (o.dal > 1e8) { o.poz = 9; break; } if (o.w === 1) { let l = 0; while (l < 4 && (o.wid < progi[l] * (o.poz <= l ? 1 / ZAPAS : 1) || licz[l] >= ilu[l] + (o.poz <= l ? LUZ[l] : 0))) l++; if (l !== o.poz) { if (abs(l - o.poz) === 1 && o.t - o.odk < 1.1 && licz[o.poz] < ilu[o.poz] + LUZ[o.poz]) l = o.poz; /* świeża zmiana: bez powrotu, bo to widać jako mrugnięcie */ else o.odk = o.t; } licz[l]++; o.poz = l; T.dodaj(l, o.i); if (l < 3 && I[o.i * SZEROKO * 4 + 27] > .02) T.dodajMgle(o.i); } else o.poz = 9; if (o.cien && nCien < maksC) { T.dodajCien(nCien < (this.tel ? 8 : 26) ? 0 : 1, o.i); nCien++; } }
    T.U.uT.value = this.czas = ((this.czas || 0) + dt) % 150.79645; T.wyslij(); const ci = this.ci; ci.geometry.instanceCount = this.nc; ci.visible = this.nc > 0; if (this.nc) for (const a of [this.cA, this.cB]) { a.clearUpdateRanges(); a.addUpdateRange(0, this.nc * 4); a.needsUpdate = true; }
  }
  // która postawa: stoi, kto ma stać; pod górę część trzyma dłonie na środku kierownicy, w dół dolny chwyt i schowani
  postawa(o, dt, t, i, v, spadek, slaby, fi) {
    if (o.mix < 1) { o.mix = min(1, o.mix + dt * 2.3); if (o.mix < 1) return; o.pa = o.pb; } o.pDo -= dt; let c; const st = t.stoi ? t.stoi[i] > .5 : 0;
    const zakret = v > 7 && abs(fi) > (o.pb >= POZA.zakretP ? .16 : .26); if (st) c = POZA.stojka; else if (zakret) { c = fi > 0 ? POZA.zakretP : POZA.zakretL; o.pDo = .4; } else if (o.pDo > 0 && o.pb !== POZA.stojka && (o.pb === POZA.zmeczony) === slaby) return; else { o.pDo = 5 + 16 * los(o.i + floor(o.t)); const u = los(o.i * 3 + floor(o.t * 7)); c = slaby ? POZA.zmeczony : spadek < -.03 && v > 10 ? (v > 14.5 && u < .55 ? POZA.schowany : POZA.dolny) : spadek > .025 || v < 8 ? (u * .7 + o.lubi * .3 < .36 ? POZA.gora : POZA.klamki) : u * .7 + o.lubi * .3 < .30 ? POZA.dolny : POZA.klamki; }
    if (o.nowy) { o.nowy = false; o.pa = o.pb = c; o.mix = 1; return; } if (c !== o.pb) { o.pa = o.pb; o.pb = c; o.mix = 0; }
  }
  // głowa: przeważnie przed siebie, czasem przez ramię, na sąsiada albo w dół na licznik
  glowa(o, dt, fi, v) {
    o.gDo -= dt; if (o.gDo < 0) { const u = los(o.i * 7 + floor(o.t * 11)), z = los(o.i * 5 + floor(o.t * 17)), s = z < .5 ? -1 : 1; if (u < .62 || abs(fi) > .2 || v > 13) { o.gyC = (z - .5) * .16; o.gpC = (z - .4) * .08; o.gDo = 1.2 + 4.5 * z; } else if (u < .74) { o.gyC = s * (.85 + .3 * z); o.gpC = .06; o.gDo = .6 + .5 * z; } else if (u < .88) { o.gyC = s * (.30 + .25 * z); o.gpC = .02; o.gDo = .7 + z; } else { o.gyC = 0; o.gpC = .20 + .14 * z; o.gDo = .9 + 1.2 * z; } if (o.zm > .5) { o.gyC *= .4; o.gpC = .10 + .16 * z; } }
    const a = 1 - exp(-dt * 5.5); o.gy += (o.gyC - o.gy) * a; o.gp += (o.gpC + o.zm * .05 * sin(o.t * 2.1) - o.gp) * a;
  }
  // dla pomiarów i podglądów
  stan() { return { poziomy: this.T?.p.map(o => o.n), cienie: this.T?.c.map(o => o.n), plamy: this.nc }; }
  zwolnij() { this.koniec = true; if (!this.T) return; this.ci.material.map.dispose(); this.ci.material.dispose(); this.ci.geometry.dispose(); this.T.zwolnij(); this.T = null; }
}
