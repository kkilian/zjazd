// Próbny peleton do podglądów i pomiarów widoku: wypełnia te same tablice co wyścig (wys.tlum), ale bez fizyki. Układy: szeroki, waski, rozciagniety, pociag.
const los = z => () => { z = (z * 16807) % 2147483647; return z / 2147483647; }, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export class ProbnyTlum {
  constructor(dr, { n = 150, uklad = 'szeroki', ziarno = 7, v = 4.6, miejsce = .4 } = {}) {
    const R = los(ziarno * 7919 + 3), F = () => new Float32Array(n); Object.assign(this, { dr, n, uklad, v0: v, s: F(), off: F(), v: F(), fi: F(), korba: F(), kad: F(), stoi: F(), moc: F(), druz: new Uint8Array(n), nr: new Uint16Array(n), stan: new Uint8Array(n), gr: new Uint8Array(n), ds: F(), b: F(), st: F(), z: Array.from({ length: n }, () => R()), t: 0, R, q: {} });
    const lista = []; for (let k = 0; k < 8; k++) for (let d = 0; d < 22; d++) if (!(d === 7 && (k === 2 || k === 7)) && !(d === 12 && k < 5)) lista.push([d, d * 10 + 1 + k]); for (let i = lista.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); if (R() < .75) [lista[i], lista[j]] = [lista[j], lista[i]]; }
    if (uklad === 'pociag') lista.unshift(...[0, 1, 2, 3, 4].map(k => [12, 121 + k])); let ds = 0, i = 0, rz = 0; const uk = r => uklad === 'waski' ? 2 + (R() < .35 ? 1 : 0) : uklad === 'rozciagniety' ? (r < 12 ? 2 : R() < .3 ? 2 : 1) : uklad === 'pociag' && r < 5 ? 1 : 4 + Math.floor(R() * 2.4);
    while (i < n) { const ile = uk(rz), w = uklad === 'waski' ? .8 : uklad === 'rozciagniety' ? .55 : 2.05; for (let j = 0; j < ile && i < n; j++, i++) { this.ds[i] = -ds - R() * (ile > 1 ? 1 : .2); this.b[i] = ile === 1 ? .15 * (R() - .5) : ((j + .5) / ile - .5) * 2 * w + (R() - .5) * .28; [this.druz[i], this.nr[i]] = lista[i]; this.korba[i] = R() * 6; this.st[i] = R() * 8; this.stan[i] = uklad === 'rozciagniety' && i > n * .7 && R() < .5 ? 1 + (R() < .4) : 0; } ds += uklad === 'rozciagniety' ? 1.95 + (rz > 25 ? R() * 3.4 : R() * .4) : 1.72 + R() * .3; rz++; }
    this.dl = ds; this.przod = ds * miejsce; // gracz siedzi w tej części peletonu, licząc od czoła
  }
  krok(dt, bike) {
    this.t += dt; const { n, s, off, v, ds, b, z, dr, q, t } = this, v0 = bike.v || this.v0; for (let i = 0; i < n; i++) {
      const cs = bike.s + this.przod + ds[i] + Math.sin(t * .31 + z[i] * 40) * .28, p = dr.wez(cs + 4, q), hw = p.hw - .55, tor = clamp(p.k * 9, -.5, .5); let co = clamp(b[i] + tor * hw + Math.sin(t * .4 + z[i] * 60) * .14, -hw, hw);
      { const a = cs - bike.s, c = co - bike.off; if (Math.abs(a) < 1.75 && Math.abs(c) < .72) co = clamp(bike.off + (c < 0 ? -.74 : .74), -hw - .3, hw + .3); } // obok gracza ciasno, ale nie w nim
      const u = this.t < .2 ? 1 : 1 - Math.exp(-dt * 2.2), vo = (co - off[i]) * u / Math.max(dt, .001); s[i] = this.t < .2 ? cs : s[i] + v0 * dt + (cs - s[i] - v0 * dt) * u; off[i] += (co - off[i]) * u; v[i] = v0; this.fi[i] = clamp(Math.atan(v0 * v0 * p.k / 9.81) * .9 + clamp(vo, -.6, .6) * .05, -.7, .7);
      this.st[i] -= dt; if (this.st[i] < 0) { this.stoi[i] = this.stoi[i] || z[i] < .15 || this.stan[i] || p.spadek < .04 ? 0 : this.R() < .32 ? 1 : 0; this.st[i] = 3 + this.R() * 8; } const ped = p.spadek > -.02; this.kad[i] += ((ped ? (this.stoi[i] ? 62 : 74 + 20 * z[i]) : 0) - this.kad[i]) * Math.min(1, dt * 3); this.korba[i] = (this.korba[i] + this.kad[i] / 60 * 6.2832 * dt) % 62831.853; this.moc[i] = ped ? 300 : 0; }
  }
}
