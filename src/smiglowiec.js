// Śmigłowiec telewizji nad ucieczką. Tor liczony jest od cienia: co pół minuty przecina on drogę przed kolarzami, a maszyna wisi tam, skąd świeci słońce.
import * as THREE from 'three';
import { kolor, pret, mergeGeometries } from './bryla.js';
const NOC = [.022, .040, .10], BIEL = [.80, .80, .78], ROZ = [.90, .24, .44], SZKLO = [.012, .018, .028], CZARNY = [.03, .03, .035], METAL = [.30, .31, .33];
function kadlub() { // dziób w stronę +x, wymiary jak lekka maszyna obserwacyjna: 11 m, wirnik 10,7 m
  const kab = new THREE.SphereGeometry(1, 40, 28); { const P = kab.attributes.position; for (let i = 0; i < P.count; i++) { let x = P.getX(i), y = P.getY(i), z = P.getZ(i); const t = x < 0 ? 1 - .42 * x * x : 1; P.setXYZ(i, x > 0 ? x * 2.15 : x * 2.5, (y > 0 ? y * 1.0 : y * .86) * t + (x < 0 ? .30 * x * x : -.16 * x * x), z * 1.02 * t); } kab.computeVertexNormals(); }
  const barwa = (x, y, z) => { const szyba = y > -.30 + .10 * x && x > -.75 && y < .86 && (x > 1.0 || Math.abs(z) > .55); if (szyba && !(Math.abs(x - .55) < .05 || Math.abs(x + .30) < .05 || (x > 1 && Math.abs(z) < .035))) return SZKLO; return y < -.52 ? NOC : y < -.40 ? ROZ : BIEL; };
  const cz = [kolor(kab, barwa)]; { const g = new THREE.SphereGeometry(1, 20, 14); g.scale(1.75, .46, .56).translate(-.75, 1.05, 0); cz.push(kolor(g, (x, y) => x < -2 ? CZARNY : y < .92 ? BIEL : NOC)); }
  cz.push(kolor(pret([-1.7, .28, 0], [-7.3, .72, 0], .46, .17, 16), (x, y, z) => x < -6.3 ? NOC : BIEL), kolor(pret([-.4, 1.35, 0], [-.4, 2.02, 0], .10, .08), METAL), kolor(new THREE.CylinderGeometry(.24, .24, .16, 10).translate(-.4, 2.02, 0), METAL));
  { const s = new THREE.Shape([[-6.7, .7], [-7.25, .85], [-8.1, 2.15], [-7.6, 2.15], [-6.75, .95]].map(p => new THREE.Vector2(...p))), d = new THREE.Shape([[-6.9, .62], [-7.35, .6], [-7.7, -.15], [-7.4, -.15]].map(p => new THREE.Vector2(...p))); for (const q of [s, d]) cz.push(kolor(new THREE.ExtrudeGeometry(q, { depth: .09, bevelEnabled: false }).translate(0, 0, -.045), ROZ)); cz.push(kolor(new THREE.BoxGeometry(.5, .05, 2.5).translate(-5.4, .62, 0), NOC)); }
  for (const st of [-1, 1]) { cz.push(kolor(pret([-1.7, -1.42, st * 1.08], [1.75, -1.42, st * 1.08], .045), CZARNY), kolor(pret([1.75, -1.42, st * 1.08], [2.15, -1.22, st * 1.08], .045), CZARNY)); for (const x of [-1.0, .95]) cz.push(kolor(pret([x, -.70, st * .45], [x, -1.42, st * 1.08], .04), CZARNY)); }
  cz.push(kolor(new THREE.SphereGeometry(.27, 16, 12).translate(1.75, -1.02, .30), CZARNY), kolor(new THREE.CylinderGeometry(.13, .13, .1, 12).rotateZ(Math.PI / 2).translate(2.0, -1.05, .30), SZKLO)); // głowica z kamerą pod dziobem
  return mergeGeometries(cz);
}
export class Smiglowiec {
  constructor(T, scena) {
    this.T = T; this.p = new THREE.Vector3(); this.v = new THREE.Vector3(); this.g = new THREE.Group(); this.g.rotation.order = 'YXZ'; this.sl = T.sun.clone().divideScalar(T.sun.y); this.t = 0; this.jest = false; this.c = new THREE.Vector3(); this.a = new THREE.Vector3(); this.kurs = 0; this.f = new THREE.Vector3(1, 0, 0);
    const k = new THREE.Mesh(kadlub(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .28, metalness: .1 })); k.castShadow = true; this.g.add(k);
    const c = document.createElement('canvas'); c.width = 1024; c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#16233f'; x.font = '700 118px "Barlow Condensed", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('TRAGUARDO', 400, 70); x.fillStyle = '#e8528a'; x.fillText('TV', 760, 70); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    for (const st of [-1, 1]) { const n = new THREE.Mesh(new THREE.PlaneGeometry(4.2, .52), new THREE.MeshStandardMaterial({ map: t, alphaTest: .4, roughness: .4 })); n.position.set(-3.95, .47, st * .40); if (st < 0) n.rotation.y = Math.PI; n.rotation.z = -st * .075; n.rotation.x = 0; n.rotateY(-.052 * 1); this.g.add(n); }
    const d = document.createElement('canvas'); d.width = d.height = 256; const y = d.getContext('2d'), r = y.createRadialGradient(128, 128, 8, 128, 128, 127); r.addColorStop(0, 'rgba(20,22,26,.10)'); r.addColorStop(.86, 'rgba(20,22,26,.20)'); r.addColorStop(.93, 'rgba(230,230,225,.30)'); r.addColorStop(1, 'rgba(230,230,225,0)'); y.fillStyle = r; y.fillRect(0, 0, 256, 256); const dt = new THREE.CanvasTexture(d); dt.colorSpace = THREE.SRGBColorSpace;
    const tarcza = (R, ...o) => { const m = new THREE.Mesh(new THREE.CircleGeometry(R, 40), new THREE.MeshBasicMaterial({ map: dt, transparent: true, depthWrite: false, side: THREE.DoubleSide })); m.position.set(...o); this.g.add(m); return m; }; tarcza(5.35, -.4, 2.1, 0).rotation.x = -Math.PI / 2; tarcza(.92, -7.45, .95, .16);
    const lop = mergeGeometries([0, 1, 2].map(i => new THREE.BoxGeometry(5.1, .03, .30).translate(2.75, 0, 0).rotateY(i * 2.0944))); this.w = new THREE.Mesh(lop, new THREE.MeshStandardMaterial({ color: 0x24262b, roughness: .7, transparent: true, opacity: .42 })); this.w.castShadow = true; this.w.position.set(-.4, 2.1, 0); this.g.add(this.w);
    this.g.visible = false; scena.add(this.g);
  }
  // cel: gdzie jest wyścig, przod: kierunek jazdy; blisko obiektywu znika, bo to zwykle z niego jest ujęcie
  klatka(t, cel, przod, kam) {
    const dt = Math.min(.1, Math.max(0, t - this.t)), { p, v, c, sl, T, a } = this; this.t = t; if (przod && Math.hypot(przod.x, przod.z) > .3) this.f.lerp(a.set(przod.x, 0, przod.z).normalize(), Math.min(1, dt * .6)).normalize(); const { x: fx, z: fz } = this.f;
    const wz = 26 + 20 * Math.sin(t * .13 + 2), bo = 44 * Math.sin(t * .092 + 4.4), H = 50 + 7 * Math.sin(t * .071); c.set(cel.x + fx * wz - fz * bo, 0, cel.z + fz * wz + fx * bo); c.y = T.wys(c.x, c.z); c.addScaledVector(sl, H); let min = -1e9; for (const [u, w] of [[0, 0], [14, 0], [-14, 0], [0, 14], [0, -14]]) min = Math.max(min, T.wys(c.x + u, c.z + w)); c.y = Math.max(c.y, min + 30);
    if (!this.jest || p.distanceToSquared(c) > 62500) { p.copy(c); v.set(0, 0, 0); this.jest = true; this.kurs = Math.atan2(fz, fx); } else { a.copy(c).sub(p).multiplyScalar(.55).addScaledVector(v, -1.35); v.addScaledVector(a, dt); p.addScaledVector(v, dt); p.y = Math.max(p.y, min + 22); }
    const ck = Math.atan2(fz * 6 + v.z, fx * 6 + v.x), dk = Math.atan2(Math.sin(ck - this.kurs), Math.cos(ck - this.kurs)); this.kurs += dk * Math.min(1, dt * .7); const s = Math.sin(this.kurs), k = Math.cos(this.kurs), g = this.g; // przechył wynika z tego, dokąd ciągnie
    g.position.copy(p); g.rotation.set(Math.max(-.3, Math.min(.3, (-a.x * s + a.z * k) * .05)) + .015 * Math.sin(t * 1.3), -this.kurs, Math.max(-.2, Math.min(.2, -(v.x * k + v.z * s) * .012 - .05)) + .012 * Math.sin(t * .9)); this.w.rotation.y = t * 41; g.visible = p.distanceToSquared(kam.position) > 2300;
  }
}
