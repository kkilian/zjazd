// Atrapa peletonu do prób kamer: 150 kolarzy z tablicami jak `wys.tlum`, grupy, pozycja, wpisy dziennika i (na próbę) las przy drodze.
// Nie jest częścią gry. Używa jej tools/test_tv.mjs, dopóki teren albo src/peletonik.js nie są gotowe.
import * as THREE from 'three';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), los0 = i => { const x = Math.sin(i * 127.1 + 31.7) * 43758.5453; return x - Math.floor(x); };
export class Atrapa {
  constructor(dr, wys, bike, { n = 150, ziarno = 5, wasko = 760, srodek = 45 } = {}) {
    Object.assign(this, { dr, wys, bike, n, wasko, srodek, q: {}, t: 0, z: ziarno * 7919 + 1 }); const F = () => new Float32Array(n), B = () => new Uint8Array(n); wys.tlum = this.tl = { n, s: F(), off: F(), v: F(), fi: F(), korba: F(), kad: F(), stoi: F(), moc: F(), druz: B(), nr: new Uint16Array(n), stan: B(), gr: B() };
    this.ds = F(); this.tor = F(); this.od = F(); this.f = bike.s + srodek; this.v = bike.v || 5; this.rank = Array.from({ length: n }, (_, i) => i); this.ucT = this.puT = 0; this.uc = -1e9;
    for (let i = 0; i < n; i++) { this.ds[i] = this.cel(i, i); this.tor[i] = i < 4 ? -.3 : los0(i * 3 + ziarno) * 2 - 1; const T = this.tl; T.druz[i] = i < 4 ? 3 : Math.floor(los0(i + 9) * 22); T.nr[i] = 1 + i; T.korba[i] = los0(i) * 6; T.s[i] = this.f - this.ds[i]; T.v[i] = this.v; }
    this.krok(0);
  }
  los() { return (this.z = this.z * 16807 % 2147483647) / 2147483647; }
  obok(s) { return s < this.wasko ? 4.2 : 2.1; }
  cel(i, r) { return r < 4 ? r * 1.9 : 7.6 + (r - 4) * 2.3 / this.obok((this.f || 0) - (this.ds[i] || r * .6)) + los0(i + 40) * .9; }
  krok(dt) {
    const { tl: T, dr, q, bike, wys } = this, zd = (co, kto = null, ile = null, s = bike.s) => wys.dziennik?.push({ t: wys.czas, s, co, kto, komu: null, ile }); this.t += dt; const cF = bike.s + this.srodek + 26 * Math.sin(this.t / 21); this.v += (clamp(bike.v + (cF - this.f) * .05, 3.2, 7) - this.v) * Math.min(1, dt * .8); this.f += this.v * dt;
    if (!this.zw && this.f > this.wasko) { this.zw = 1; zd('zwezenie', null, null, this.wasko); } if ((this.pcT = (this.pcT ?? 9) + dt) > 34) { this.pcT = 0; zd('pociag', 3); }
    if (this.t > 38 && !this.ucT) { this.ucT = this.t; this.uc = 8; zd('ucieczka', ['uciek1', 'uciek2', 'uciek3']); } if (this.ucT && this.uc < 190) this.uc += (this.uc < 60 ? 1.3 : .5) * dt;
    if (this.t - this.puT > 13) { this.puT = this.t; const i = 40 + Math.floor(this.los() * (this.n - 44)); if (!T.stan[i]) { T.stan[i] = 1; (this.slab ||= {})[i] = this.t + 2.5; } }
    let poz = 1; for (let i = 0; i < this.n; i++) {
      if (T.stan[i] === 1 && this.t > (this.slab?.[i] ?? 1e9)) { T.stan[i] = 2; zd('puscil', i, null, T.s[i]); }
      const s0 = T.s[i]; if (this.ucT && i >= 4 && i < 7) { this.ds[i] += (-this.uc + (i - 4) * 2.2 - this.ds[i]) * Math.min(1, dt * .4); } else if (T.stan[i] === 2) this.ds[i] += this.v * .3 * dt; else { const c = this.cel(i, i); this.ds[i] += clamp((c - this.ds[i]) * .3, -.7, .7) * dt; }
      const s = Math.max(.6, this.f - this.ds[i] + .25 * Math.sin(this.t * .5 + i * 1.7)); dr.wez(s, q); const hw = q.hw, sz = Math.min(hw - .5, s < this.wasko ? 2.5 : 1.15); let off = i < 4 ? -.3 + .12 * Math.sin(this.t * .4 + i) : T.stan[i] === 2 ? hw - .55 : (this.tor[i] + .12 * Math.sin(this.t * .23 + i * 3)) * sz;
      for (const r of wys.wsz) { const d = r.s - s, o = off - r.off; if (Math.abs(d) < 1.9 && Math.abs(o) < .62) off = r.off + (o >= 0 ? .62 : -.62); } off = clamp(off, -hw + .35, hw - .35);
      T.off[i] = dt ? T.off[i] + clamp(off - T.off[i], -1.1 * dt, 1.1 * dt) : off; T.s[i] = s; const v = dt ? clamp((s - s0) / dt, 0, 12) : this.v; T.v[i] += (v - T.v[i]) * Math.min(1, dt * 3); T.fi[i] = Math.atan(v * v * q.k / 9.81); T.kad[i] = 68 + los0(i) * 18; T.korba[i] += dt * T.kad[i] / 60 * 6.283; T.stoi[i] += ((q.spadek > .09 && Math.sin(this.t * .3 + i * 2.3) > .62 ? 1 : 0) - T.stoi[i]) * Math.min(1, dt * 3); T.moc[i] = 380; if (s > bike.s) poz++; }
    for (const r of wys.wsz) if (!r.gracz && r.s > bike.s) poz++; wys.pozycja = poz; const G = wys.grupy = []; if (this.ucT) G.push({ id: 'ucieczka', nazwa: 'Ucieczka', s: T.s[4], ile: 3, strata: 0, kto: ['uciek1', 'uciek2', 'uciek3'], prowadzi: T.druz[4] }); G.push({ id: 'peleton', nazwa: 'Peleton', s: this.f, ile: this.n - 3, strata: this.ucT ? this.uc / Math.max(3, this.v) : 0, kto: wys.wsz.map(r => r.id), prowadzi: 3 }); for (let i = 0; i < this.n; i++) T.gr[i] = this.ucT && i >= 4 && i < 7 ? 0 : G.length - 1; wys.wGrupieGracza = 'peleton';
  }
}

// Las przy podjeździe z prześwitami: [x, z, wysokość, gatunek] we współrzędnych świata
export function posadz(T, { od = 380, do: d0 = 1400, ziarno = 3, gestosc = .03 } = {}) {
  let z = ziarno * 7919; const r = () => (z = z * 16807 % 2147483647) / 2147483647, dr = T.droga, L = [], os = []; for (let s = 0; s < dr.n; s += 6) { const p = dr.wez(s, {}); os.push([p.x, p.z, p.hw]); }
  for (let s = od; s < d0; s += 4) for (const st of [-1, 1]) { const przerwa = Math.sin(s * .021 + st) > .72; for (let k = 0; k < 4 * 45 * gestosc; k++) { const q = dr.punkt(s + r() * 4, 0, {}), o = st * (q.hw + (przerwa ? 24 : 2.2) + r() * 45), x = q.x - Math.sin(q.th) * o, y = q.z + Math.cos(q.th) * o; if (os.some(([a, b, h]) => (a - x) ** 2 + (b - y) ** 2 < (h + 3) ** 2)) continue; const g = r() < .5 ? 0 : r() < .5 ? 1 : 2; L.push(x, y, 11 + r() * 13, g); } } return T.d.drzewa = new Float32Array(L);
}
// zwykłe stożki i kule, żeby na próbnych klatkach było widać, co zasłania
export function drzewaWidok(T, scena) {
  const D = T.d.drzewa, n = D.length / 4, M = new THREE.Matrix4(), Q = new THREE.Quaternion(), st = new THREE.InstancedMesh(new THREE.ConeGeometry(1, 1, 7).translate(0, .5, 0), new THREE.MeshLambertMaterial({ color: 0x2f4a26 }), n), ku = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshLambertMaterial({ color: 0x5d7a35 }), n); let a = 0, b = 0;
  for (let i = 0; i < n; i++) { const [x, z, H, g] = D.subarray(i * 4, i * 4 + 4), y = T.wys(x, z); if (g < 1.5) st.setMatrixAt(a++, M.compose(new THREE.Vector3(x, y + H * (g ? .35 : .12), z), Q, new THREE.Vector3(g ? H * .15 : Math.min(3.4, H * .14), H * (g ? .65 : .88), g ? H * .15 : Math.min(3.4, H * .14)))); else { const R = Math.min(5, H * .26); ku.setMatrixAt(b++, M.compose(new THREE.Vector3(x, y + H * .67, z), Q, new THREE.Vector3(R, H * .33, R))); } } st.count = a; ku.count = b; for (const o of [st, ku]) { o.frustumCulled = false; scena.add(o); }
}
// tłum rysowany z tablic, bez dopieszczania: na próbę, dopóki P nie odda swojego
