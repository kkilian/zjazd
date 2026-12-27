// Pamięć przejazdów: rekord, ostatnia jazda i krótka historia. Wszystko zostaje w tej przeglądarce.
const CO = 2; // jedna próbka na 2 m drogi
export class Pamiec {
  constructor(id, meta, zapis) {
    this.k = `zjazd.${id}.jazdy`; this.zapis = zapis; this.n = Math.ceil(meta / CO) + 1; this.d = { w: 1, rek: null, ost: null, hist: [] };
    try { const j = JSON.parse(localStorage.getItem(this.k)); if (j?.w === 1) this.d = j; const st = +localStorage.getItem(`zjazd.${id}.rekord`); if (!this.d.rek && st) this.d.rek = { c: st, t: null, p: null }; } catch { /* prywatne okno: gramy bez pamięci */ } this.nowa();
  }
  nowa() { this.b = { i: -1, t: [], o: [], h: [] }; this.p = []; this.vmax = 0; }
  probka(s, t, off, ham, v) { const b = this.b, i = Math.min(this.n - 1, Math.floor(s / CO)); this.vmax = Math.max(this.vmax, v); if (i === b.i) return; if (i < b.i) b.i = i - 1; for (let q = b.i + 1; q <= i; q++) { b.t[q] = Math.round(t * 100); b.o[q] = Math.round(off * 100); b.h[q] = ham ? 1 : 0; } b.i = i; }
  // ile sekund przed (-) lub za (+) rekordem w tym samym miejscu drogi
  roznica(s, t) { const r = this.d.rek?.t; if (!r) return null; const i = Math.min(r.length - 2, Math.floor(s / CO)), f = Math.min(1, s / CO - i); return i < 0 ? null : t - (r[i] + (r[i + 1] - r[i]) * f) / 100; }
  slad() { const b = this.b; return { o: b.o.slice(0, b.i + 1), h: b.h.slice(0, b.i + 1) }; }
  porzuc() { if (this.b.i * CO > 150) { this.d.ost = this.slad(); this.zapisz(); } }
  koniec(c, u) { const rek0 = this.d.rek, poprz = this.d.hist[0] || null, nowy = !rek0 || c < rek0.c, j = { d: new Date().toISOString(), c, u, v: Math.round(this.vmax * 3.6), p: this.p.slice() }; this.d.ost = this.slad(); if (nowy) this.d.rek = { c, t: this.b.t.slice(0, this.b.i + 1), p: j.p }; this.d.hist = [j, ...this.d.hist].slice(0, 8); this.zapisz(); return { j, nowy, rek0, poprz }; }
  zapisz() { if (this.zapis) try { localStorage.setItem(this.k, JSON.stringify(this.d)); } catch { /* pełna albo zablokowana pamięć */ } }
}
