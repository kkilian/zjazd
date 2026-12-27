// Rywal: drugi kolarz Traguardo na tej samej drodze. Ucieka, daje się dogonić i wyprzedzić. Za jego plecami jest mniejszy opór.
import { G, vBezp } from './fizyka.js';
import { zrobKolarza } from './kolarz.js';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export class Rywal {
  constructor(dr, scena, id) { this.dr = dr; this.id = id; this.poz = 0; try { this.poz = clamp(+localStorage.getItem(`zjazd.${id}.rywal`) || 0, 0, 10); } catch { /* bez pamięci zaczyna od zera */ } if (scena) { this.k = zrobKolarza(scena, 0x9c1236); this.k.g.rotation.order = 'YXZ'; } this.p = {}; this.q = {}; this.nowa(4); }
  nowa(s) { this.s = Math.min(this.dr.meta - 1, s + 16); this.off = -.6; this.v = 0; this.fi = 0; this.vf = 0; this.t = null; this.klatka(0, null, 0, false); }
  // po wygranej z nim jest następnym razem trochę mocniejszy, po przegranej słabszy
  wynik(wygrana) { this.poz = clamp(this.poz + (wygrana ? 1 : -1), 0, 10); try { localStorage.setItem(`zjazd.${this.id}.rywal`, this.poz); } catch { /* trudno */ } }
  klatka(dt, b, czas, jedzie) {
    const dr = this.dr;
    if (jedzie && dt > 0) {
      dr.wez(this.s, this.p); const odst = this.s - b.s, a = -G * Math.sin(Math.atan(this.p.spadek)) - .5 * .27 * this.v * this.v / 80 - .05 + (this.v < 13 ? 1.5 * (1 - this.v / 14) : 0);
      const finisz = clamp((this.s - dr.meta * .7) / (dr.meta * .12), 0, 1); // końcówka: rywal słabnie, da się go wziąć
      // guma: gdy odjedzie, czeka; gdy zostanie z tyłu, dociska
      const guma = odst > 0 ? 1 - clamp((odst - 14) / 110, 0, .34) : 1 + (this.s < dr.meta * .72 ? clamp((-odst - 6) / 160, 0, .13) : -.05), cel = vBezp(dr, this.s + 2, 6, 3.6) * guma * (.95 + .012 * this.poz) * (1 - (.12 - .011 * this.poz) * finisz), luzem = this.v + a * dt * (odst < -8 && this.s < dr.meta * .72 ? 1.25 : 1);
      this.v = Math.max(0, luzem > cel ? Math.max(cel, this.v - 6.5 * dt) : luzem); { const max = 26 - (28 - .8 * this.poz) * clamp((this.s - dr.meta * .72) / (dr.meta * .25), 0, 1); if (odst > max) this.v = Math.min(this.v, Math.max(3.5, Math.min(cel / guma, 17) * (b.akt > 0 ? .40 : .78), b.v * (1 - clamp((odst - max) / 90, 0, .4)) + .8 - finisz * .9)); } this.s += this.v * dt;
      dr.wez(this.s + 6 + this.v * .5, this.q); let c = clamp(this.q.k * 16, -1, 1) * (this.p.hw - 1.1); if (Math.abs(odst) < 9 && Math.abs(c - b.off) < 1.25) { const st = b.off > 0 ? -1 : 1; c = b.off + st * 1.5; } c = clamp(c, -(this.p.hw - .6), this.p.hw - .6);
      const vb = clamp((c - this.off) * 1.3, -1.7, 1.7); this.off += vb * dt * Math.min(1, this.v / 5); const fi = Math.atan(this.v * this.v * this.p.k / G) * .9 + vb * .07; this.fi += (clamp(fi, -.8, .8) - this.fi) * Math.min(1, dt * 7);
      if (this.t === null && this.s >= dr.meta) this.t = czas;
      b.oslona = clamp(b.oslona + ((odst > 1.5 && odst < 16 && Math.abs(this.off - b.off) < 1 ? 1 : 0) - b.oslona) * dt * 3, 0, 1);
    }
    const q = dr.punkt(this.s, this.off, this.p); if (!this.k) return; const g = this.k.g; g.visible = !b || Math.abs(this.s - b.s) < 260; g.position.set(q.px, q.py, q.pz); g.rotation.set(Math.atan(q.spadek) * .95, -q.th - Math.PI / 2, -this.fi); this.k.klatka(dt, this);
  }
}
