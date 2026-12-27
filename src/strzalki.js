// Czerwone strzałki na asfalcie: tu jedziesz za szybko na to, co jest dalej. Znikają, gdy zwolnisz.
import * as THREE from 'three';
import { vBezp } from './fizyka.js';
const CO = 5, ILE = 22;
export class Strzalki {
  constructor(dr, scena) {
    this.dr = dr; this.vb = new Float32Array(Math.ceil(dr.n / CO) + 1); for (let i = 0; i < this.vb.length; i++) this.vb[i] = vBezp(dr, i * CO, 8.2, 5.2);
    const w = .95, d = .55, g = .42, G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute([-w, 0, d, 0, 0, -d, w, 0, d, w, 0, d + g, 0, 0, -d + g, -w, 0, d + g], 3)); G.setIndex([0, 4, 1, 0, 5, 4, 1, 4, 2, 2, 4, 3]);
    this.m = new THREE.InstancedMesh(G, new THREE.MeshBasicMaterial({ transparent: true, opacity: .86, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), ILE); this.m.frustumCulled = false; this.m.renderOrder = 2; scena.add(this.m); this.M = new THREE.Matrix4(); this.e = new THREE.Euler(0, 0, 0, 'YXZ'); this.q = new THREE.Quaternion(); this.P = new THREE.Vector3(); this.S = new THREE.Vector3(); this.a = new THREE.Color(0xffb02e); this.b = new THREE.Color(0xff1f12); this.c = new THREE.Color(); this.p = {}; this.sila = new Float32Array(ILE); this.i0 = 0;
  }
  klatka(dt, b, jedzie) {
    const i0 = Math.ceil((b.s + 7) / CO); if (i0 !== this.i0) { const d = i0 - this.i0, s = this.sila.slice(); for (let i = 0; i < ILE; i++) this.sila[i] = s[i + d] || 0; this.i0 = i0; }
    for (let n = 0; n < ILE; n++) { const i = i0 + n, s = i * CO, r = b.v / (this.vb[i] || 99), cel = jedzie && s < this.dr.meta && b.v > 6 ? Math.min(1, Math.max(0, (r - .94) / .07)) : 0; this.sila[n] += (cel - this.sila[n]) * Math.min(1, dt * 9); const w = this.sila[n]; if (w < .03) { this.M.makeScale(0, 0, 0); } else { const q = this.dr.punkt(s, 1.1, this.p); this.e.set(Math.atan(q.spadek), -q.th - Math.PI / 2, -q.bank); this.q.setFromEuler(this.e); this.M.compose(this.P.set(q.px, q.py + .045, q.pz), this.q, this.S.set(w, 1, w)); this.m.setColorAt(n, this.c.copy(this.a).lerp(this.b, Math.min(1, Math.max(0, (r - 1) / .14)))); } this.m.setMatrixAt(n, this.M); }
    this.m.instanceMatrix.needsUpdate = true; if (this.m.instanceColor) this.m.instanceColor.needsUpdate = true;
  }
}
