// Rywal: drugi kolarz Traguardo na tej samej drodze. Ucieka i trudno go złapać. Za jego plecami jest mniejszy opór.
import { G, vBezp } from './fizyka.js';
import { zrobKolarza } from './kolarz.js';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export class Rywal {
  constructor(dr, scena, id) { this.dr = dr; this.id = id; this.poz = 0; try { this.poz = clamp(+localStorage.getItem(`zjazd.${id}.rywal`) || 0, -4, 10); } catch { /* bez pamięci zaczyna od zera */ } if (scena) { this.k = zrobKolarza(scena, 0x9c1236); this.k.g.rotation.order = 'YXZ'; } this.p = {}; this.q = {}; this.nowa(4); }
  nowa(s) { this.s = Math.min(this.dr.meta - 1, s + 16); this.off = -.6; this.v = 0; this.fi = 0; this.vf = 0; this.t = null; this.sily = 1; this.atak = this.slaby = false; this.klatka(0, null, 0, false); }
  // po wygranej z nim jest następnym razem trochę mocniejszy, po przegranej słabszy
  wynik(wygrana) { this.poz = clamp(this.poz + (wygrana ? 1 : -1), -4, 10); try { localStorage.setItem(`zjazd.${this.id}.rywal`, this.poz); } catch { /* trudno */ } }
  klatka(dt, b, czas, jedzie) {
    const dr = this.dr;
    if (jedzie && dt > 0) {
      dr.wez(this.s, this.p); const odst = this.s - b.s, a = -G * Math.sin(Math.atan(this.p.spadek)) - .5 * .27 * this.v * this.v / 80 - .05;
      // Trudny do złapania: gdy ktoś siada mu na kole, atakuje i odjeżdża. Siły ma na kilka ataków, potem przez chwilę słabnie i wtedy da się go wziąć.
      const n = this.poz, lek = clamp(1 + n / 4, 0, 1), blisko = odst > -5 && odst < 15 && b.v > 4; if (this.sily <= 0) this.slaby = true; else if (this.sily > .45) this.slaby = false;
      this.atak = blisko && !this.slaby; this.sily = clamp(this.sily + dt * (this.atak ? -1 / (10.6 + n * .8) : this.slaby ? 1 / 22 : odst > 18 ? 1 / 45 : 1 / 90), 0, 1);
      const goni = odst < -5 ? clamp(-odst / 40, .3, 1) : 0, tempo = (.94 + .02 * n) * (this.atak ? 1.1 : this.slaby ? .9 : 1) * (1 + .17 * goni), cel = vBezp(dr, this.s + 2, 6.4, 4) * tempo, moc = ((this.slaby ? 110 : 282 + 6 * n - (115 - 5 * n) * clamp(this.s / dr.meta * 1.25 - .25, 0, 1)) + (this.atak ? 60 : 0) * lek + goni * 70 * lek - 45 * (1 - lek)) * clamp(1 - (this.v - 16) / 6, 0, 1), luzem = this.v + (a + moc / 80 / Math.max(this.v, 2.4)) * dt; // nogi jak u gracza: do 330 W, pod koniec zmęczone
      this.v = Math.max(0, luzem > cel ? Math.max(cel, this.v - 6.5 * dt) : luzem);
      // nie znika z oczu komuś, kto kieruje: powyżej MAX metrów trochę odpuszcza
      { const MAX = 36 + 3 * n; if (odst > MAX) this.v = Math.min(this.v, Math.max(3.5, Math.min(cel, 17) * (b.akt > 0 ? .4 : .78), b.v * (1 - clamp((odst - MAX) / 110, 0, .35)) + .9)); }
      this.s += this.v * dt;
      dr.wez(this.s + 6 + this.v * .5, this.q); let c = clamp(this.q.k * 16, -1, 1) * (this.p.hw - 1.1); if (Math.abs(odst) < 9 && Math.abs(c - b.off) < 1.25) { const st = b.off > 0 ? -1 : 1; c = b.off + st * 1.5; } c = clamp(c, -(this.p.hw - .6), this.p.hw - .6);
      const vb = clamp((c - this.off) * 1.3, -1.7, 1.7); this.off += vb * dt * Math.min(1, this.v / 5); const fi = Math.atan(this.v * this.v * this.p.k / G) * .9 + vb * .07; this.fi += (clamp(fi, -.8, .8) - this.fi) * Math.min(1, dt * 7);
      if (this.t === null && this.s >= dr.meta) this.t = czas;
      b.oslona = clamp(b.oslona + ((odst > 1.5 && odst < 16 && Math.abs(this.off - b.off) < 1 ? 1 : 0) - b.oslona) * dt * 3, 0, 1);
    }
    const q = dr.punkt(this.s, this.off, this.p); if (!this.k) return; const g = this.k.g; g.visible = !b || Math.abs(this.s - b.s) < 260; g.position.set(q.px, q.py, q.pz); g.rotation.set(Math.atan(q.spadek) * .95, -q.th - Math.PI / 2, -this.fi); this.k.klatka(dt, this);
  }
}
