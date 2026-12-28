// Goniący peleton: 22 kolarzy w trzech rysowaniach (z bliska dokładniejsi, dalej uproszczeni, pod nimi miękki cień). Tylko obraz: gdzie jedzie, decyduje wyscig.js.
import * as THREE from 'three';
import { Krok, materialLekki, siatkaLekka, wczytajLekkiego } from './kolarz.js';
import { obraz } from './obraz.js';
const G = 9.81, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), los = i => { const x = Math.sin(i * 127.1 + 31.7) * 43758.5453; return x - Math.floor(x); };
const RZEDY = [1, 2, 2, 3, 3, 3, 3, 2, 2, 1], KOLORY = [[0x18a0c8, 0x0d2a4a], [0xe8482c, 0xf4f0e4], [0x1f9a5a, 0xf2d13a], [0xf07818, 0x2a2f3a], [0x3a49c4, 0xe9ecf4], [0xf2c21a, 0x1c1f26], [0xb81f52, 0x8fd0e8]];
const BLISKO = 8, ZASIEG = 26; // ilu najwyżej w dokładnej siatce i do ilu metrów
export class PelotonWidok {
  constructor(dr, scena, { telefon = false } = {}) {
    this.dr = dr; this.scena = scena; this.k = []; let ds = 0, n = 0; const rz = telefon ? RZEDY.slice(0, 7) : RZEDY;
    for (const ile of rz) { for (let i = 0; i < ile; i++, n++) this.k.push({ ds: ds + los(n) * .9, bok: (ile === 1 ? 0 : (i / (ile - 1) - .5) * 2) * (ile === 3 ? 1 : .62), z: los(n + 50), od: 0, kr: new Krok(los(n + 90)), kol: KOLORY[Math.floor(n * 3.7) % KOLORY.length].map(c => new THREE.Color(c)), nr: n % 30, fi: 0, odl: n }); ds += 2.5; }
    this.kol = [...this.k]; this.dl = ds; this.p = {}; this.q = {}; this.M = new THREE.Matrix4(); this.e = new THREE.Euler(0, 0, 0, 'YXZ'); this.Q = new THREE.Quaternion(); this.P = new THREE.Vector3(); this.S = new THREE.Vector3(); this.sl = new THREE.Vector3(.4, 1, .3);
    wczytajLekkiego().then(() => this.buduj());
  }
  buduj() {
    const n = this.k.length, zrob = (nazwa, ile, cien) => {
      const w = siatkaLekka(nazwa) || siatkaLekka('bliski'), g = new THREE.BufferGeometry(); g.setIndex(w.index); for (const a in w.attributes) g.setAttribute(a, w.attributes[a]); const A = { iR: 4, iA: 3, iB: 3, iN: 1 }, t = {}; for (const a in A) { t[a] = new THREE.InstancedBufferAttribute(new Float32Array(ile * A[a]), A[a]); t[a].setUsage(THREE.DynamicDrawUsage); g.setAttribute(a, t[a]); }
      const { m, g: gl } = materialLekki(), o = new THREE.InstancedMesh(g, m, ile); o.customDepthMaterial = gl; o.castShadow = cien; o.receiveShadow = cien; o.frustumCulled = false; o.count = 0; o.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.scena.add(o); return { o, t, n: 0 };
    };
    this.bl = zrob('bliski', BLISKO, true); this.da = zrob('daleki', n, false);
    const c = document.createElement('canvas'); c.width = 64; c.height = 128; const x = c.getContext('2d'), r = x.createRadialGradient(0, 0, 0, 0, 0, 1); r.addColorStop(0, 'rgba(14,20,34,.62)'); r.addColorStop(.45, 'rgba(14,20,34,.42)'); r.addColorStop(1, 'rgba(14,20,34,0)'); x.setTransform(30, 0, 0, 62, 32, 64); x.fillStyle = r; x.fillRect(-2, -2, 4, 4);
    this.ci = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.15, 2.3).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), n); this.ci.frustumCulled = false; this.ci.count = 0; this.scena.add(this.ci);
    const s = this.scena.children.find(o => o.isDirectionalLight); if (s) this.sl.copy(s.position).sub(s.target.position).normalize();
  }
  // s: czoło peletonu
  klatka(dt, s, v, kam) {
    if (!this.bl) return; const { bl, da, ci, dr, p, P, S, M, Q, e, sl } = this, L = dr.wez(s - this.dl / 2, p), daleko = Math.hypot(L.x - kam.position.x, L.z - kam.position.z) > 900 * Math.min(2.5, obraz.lupa); bl.n = da.n = 0; let nc = 0;
    if (!daleko && s > 1) { this.kol.sort((a, b) => a.odl - b.odl); for (const k of this.kol) { // najbliżsi pierwsi: oni dostają dokładną siatkę
      const si = s - k.ds - Math.sin(k.kr.t * .13 + k.z * 9) * .5; if (si < .5) continue; dr.wez(si + 4, this.q); const tor = clamp(this.q.k * 13, -1, 1), hw = this.q.hw, sz = Math.min(hw - .8, 1.9);
      const off = clamp(tor * (hw - sz * .7 - .8) + k.bok * sz * (1 - .3 * Math.abs(tor)) + Math.sin(k.kr.t * .21 + k.z * 30) * .12, -(hw - .6), hw - .6), q = dr.punkt(si, off + k.od, p), dx = kam.position.x - q.px, dz = kam.position.z - q.pz, wz = dx * Math.cos(q.th) + dz * Math.sin(q.th), bo = -dx * Math.sin(q.th) + dz * Math.cos(q.th) + k.od, od = k.odl = Math.hypot(dx, dz, kam.position.y - q.py);
      // nikt nie przejeżdża przez gracza: mijają go bokiem
      const cel = wz > -3 && wz < 7 && Math.abs(bo) < 1.05 && od < 9 ? (bo > 0 ? bo - 1.05 : bo + 1.05) : 0; k.od += (cel - k.od) * Math.min(1, dt * 2.6);
      const fi = Math.atan(v * v * q.k / G) * .9; k.fi += (clamp(fi, -.75, .75) - k.fi) * Math.min(1, dt * 6); k.kr.klatka(dt, v, q.spadek, k);
      const w = od < ZASIEG * obraz.lupa && bl.n < BLISKO ? bl : da, j = w.n++, sk = 1 + .3 * clamp((od / obraz.lupa - 60) / 120, 0, 1); // z daleka trochę więksi, żeby grupę było widać z góry
      e.set(Math.atan(q.spadek) * .95, -q.th - Math.PI / 2, -k.fi); Q.setFromEuler(e); w.o.setMatrixAt(j, M.compose(P.set(q.px, q.py, q.pz), Q, S.setScalar(sk))); const t = w.t; t.iR.setXYZW(j, k.kr.f, k.kr.st, k.kr.k, k.kr.zg); t.iA.setXYZ(j, k.kol[0].r, k.kol[0].g, k.kol[0].b); t.iB.setXYZ(j, k.kol[1].r, k.kol[1].g, k.kol[1].b); t.iN.setX(j, k.nr);
      if (w === da) { P.x -= sl.x * .55 / Math.max(.4, sl.y); P.z -= sl.z * .55 / Math.max(.4, sl.y); P.y += .05; e.z = -q.bank; Q.setFromEuler(e); ci.setMatrixAt(nc++, M.compose(P, Q, S)); }
    } }
    for (const w of [bl, da]) { w.o.count = w.n; w.o.visible = w.n > 0; if (w.n) { w.o.instanceMatrix.needsUpdate = true; for (const a in w.t) w.t[a].needsUpdate = true; } } ci.count = nc; ci.visible = nc > 0; ci.instanceMatrix.needsUpdate = true;
  }
}
