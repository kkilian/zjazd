// Ucieczka: pięciu rywali, peleton z tyłu i radio dyrektora. Bez grafiki poza modelami z przekazanej funkcji `zrob`, więc działa w samym Node.
// Rywale mają tę samą fizykę nóg, wagi i oporu co gracz (mocNog, nogiPo). Różni ich tylko głowa: kto kiedy atakuje i jak odważnie hamuje.
import { G, KOLARZE, mocNog, nogiPo, PUSTO, kadencja, vBezp } from './fizyka.js';
export { KOLARZE };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, f) => a + (b - a) * f;
// dol: jak blisko granicy jedzie zakręty; wpadka: szansa, że raz na zjazd przestrzeli agrafkę; kogo: biernik do radia; ich: zaimek
export const RYWALE = [
  { id: 'kozica', nazwa: 'Kozica', kogo: 'Kozicę', ich: 'ją', typ: 'goral', kolor: 0xd8431f, dol: .785, wpadka: .12 },
  { id: 'swistak', nazwa: 'Świstak', kogo: 'Świstaka', ich: 'go', typ: 'goral', kolor: 0x2f7d4f, dol: .765, wpadka: .12 },
  { id: 'kamikadze', nazwa: 'Kamikadze', kogo: 'Kamikadze', ich: 'go', typ: 'zjazdowiec', kolor: 0xe0a80d, dol: .93, wpadka: .6 },
  { id: 'kula', nazwa: 'Kula', kogo: 'Kulę', ich: 'ją', typ: 'zjazdowiec', kolor: 0x1f5fb0, dol: .862, wpadka: .3 },
  { id: 'zegarek', nazwa: 'Zegarek', kogo: 'Zegarka', ich: 'go', typ: 'wszechstronny', kolor: 0x7a3f98, dol: .815, wpadka: .08 },
];
export const NAST = { grupa: 5.2, luz: .3, poscig: .035, peleton: 45, naSzczycie: 25, naMecie: 13 }; // W/kg spokojnej grupy, ile odpuszcza czołówka, ile dokłada pościg za prowadzącym graczem, ile sekund ma mieć peleton
const sekundy = n => { n = Math.max(1, Math.round(n)); const d = n % 10, s = n % 100; return n === 1 ? 'sekundę' : d > 1 && d < 5 && (s < 10 || s > 20) ? `${n} sekundy` : `${n} sekund`; };
const MIEJSCA = ['', 'pierwsze', 'drugie', 'trzecie', 'czwarte', 'piąte', 'szóste'];

export class Wyscig {
  // modele powstają tylko tutaj; typ gracza to zwykłe pole, można je zmienić przed nowy()
  constructor(dr, scena, { id, szczyt, typ, zrob, ziarno } = {}) {
    this.dr = dr; this.id = id; this.szczyt = szczyt; this.typ = (typeof typ === 'string' ? KOLARZE[typ] : typ) || KOLARZE.wszechstronny; this.ziarno = ziarno; this.p = {}; this.q = {};
    this.poz = 0; try { this.poz = clamp(+localStorage.getItem(`zjazd.${id}.poziom`) || 0, -4, 10); } catch { /* bez pamięci zaczyna od zera */ }
    const n = dr.n, d = dr.d; this.vb = new Float32Array(n); this.sr = new Float32Array(n); // prędkość graniczna i wygładzony spadek, policzone raz
    for (let i = 0; i < n; i++) { this.vb[i] = vBezp(dr, i + 2, 6.4, 4); const a = Math.max(0, i - 12), b = Math.min(n - 1, i + 12); this.sr[i] = (d[b * 7 + 1] - d[a * 7 + 1]) / (b - a); }
    this.wz = this.wzorzec();
    this.ja = { id: 'gracz', nazwa: 'Ty', typ: this.typ.id, kolor: 0xf6f3ea, gracz: true, cz: new Float32Array(n) };
    this.ry = RYWALE.map(r => { const k = scena && zrob ? zrob(scena, r.kolor, r.typ === 'goral') : null; if (k) k.g.rotation.order = 'YXZ'; return { ...r, k, T: KOLARZE[r.typ], gracz: false, cz: new Float32Array(n) }; });
    this.jada = [this.ja, ...this.ry]; this.kolej = [...this.jada]; this.nowy(4, null);
  }
  // jak szybko zjeżdża przeciętny z rywali: miara, po której widać, czy graczowi trzeba trochę poczekać
  wzorzec() {
    const w = new Float32Array(this.dr.n), T = KOLARZE.wszechstronny, h = .04; let s = this.szczyt, v = 6; for (let t = 0; s < this.dr.n - 2 && t < 1500; t += h) { const i = Math.floor(s), sl = this.dr.d[i * 7 + 8] - this.dr.d[i * 7 + 1], c = this.vb[i] * .84, P = v < c - 1.5 && v < 14 ? T.tempo : 0; v = Math.max(3, Math.min(c < v ? Math.max(c, v - 6.5 * h) : c, v + (-G * Math.sin(Math.atan(sl)) - .049 + P / v / T.waga - .5 * (T.cda - T.tuck * .6) * v * v / T.waga) * h)); s += v * h; for (let k = i; k <= s && k < w.length; k++) w[k] = v; }
    return w;
  }
  los() { return (this.z = this.z * 16807 % 2147483647) / 2147483647; }
  ok(a, b) { return a + (b - a) * this.los(); }
  nowy(s, bike, ziarno = this.ziarno) {
    this.z = ziarno ? 1 + (ziarno * 7919) % 2147483645 : 1 + Math.floor(Math.random() * 2147483645); for (let i = 0; i < 5; i++) this.los();
    this.start = s; this.czas = 0; this.premia = null; this.kom = []; this.ostR = -9; this.wyn = null; this.zryw = null; this.mocno = 0; this.slad = { pust: null, kolo: 0, pod: 0, upadki: [], nogiSz: 1 }; this.ja.typ = this.typ.id; this.byl = {};
    const typ = this.typ, L = this.szczyt - s; let st = -1; this.stromo = s + L * .55; for (let i = Math.round(s + L * .42); i < s + L * .72; i++) { let k = 0; for (let q = 0; q < 80; q += 8) k += this.sr[Math.min(this.dr.n - 1, i + q)]; if (k > st) { st = k; this.stromo = i; } }
    // gracz zamyka grupę: z siodła widać całą piątkę, a na wprost do 7 m nikogo
    const szyk = { swistak: [4.4, -1.7], kozica: [7.4, .1], kamikadze: [9.4, -1.4], kula: [11.8, .05], zegarek: [14, -1.1] };
    for (const r of this.jada) { const [ds, bok] = szyk[r.id] || [0, 0];
      Object.assign(r, { s: s + ds, v: bike ? bike.v : 0, off: 1.4 + bok + (r.gracz ? 0 : this.ok(-.1, .1)), fi: 0, vf: 0, atak: false, slaby: false, nogi: 1, t: null, tSzczyt: null, korba: this.los() * 6, moc: 0, tuck: 0, oslona: 0, spadek: 0, miejsce: 1, strata: 0 });
      r.do = Math.floor(r.s); for (let m = 0; m <= r.do; m++) r.cz[m] = (m - r.s) / 5.3; }
    if (bike) { this.ja.s = bike.s; this.ja.off = bike.off; }
    const dzien = this.ok(-.07, .045); // raz ucieczka jest mocniejsza, raz słabsza
    for (const r of this.ry) Object.assign(r, { tryb: 'grupa', ile: this.ok(0, 5), zmianaPo: this.ok(11, 16), strona: 0, tS: 0, cel: null, dno: this.los() < .2 ? 0 : this.ok(.08, .2), zegarR: 0, widzi: 0, forma: r.dol + dzien + this.ok(-.025, .025) + .014 * this.poz, dl: 0, falaT: 0, fala: 1, blad: this.los() < .55 ? this.ok(.12, .9) : 9, luz: r.typ === 'goral' ? this.ok(0, 4) : this.ok(0, 7), kryzys: 9, przestrzal: this.los() < r.wpadka ? this.ok(.08, .9) : 9, stoi: 0, sprint: this.ok(.1, .35), ustap: 0, plan: this.plan(r, L) });
    if (this.los() < .75) this.ry[[0, 0, 1, 1, 4][Math.floor(this.los() * 5)]].kryzys = this.ok(.2, .55); // ktoś zwykle płaci za podjazd
    this.peloton = { s: s - NAST.peleton * 5.3, v: 5.3, sek: NAST.peleton, zlapal: false }; this.progi = [30, 20, 10]; this.klasa = 1; // 1 = gracz zjeżdża jak rywale this.klatka(0, bike, 0, false);
  }
  // gdzie kto atakuje: zależy od charakteru, a dokładne miejsce co przejazd trochę inne
  plan(r, L) {
    const s = this.start, sz = this.szczyt;
    if (r.id === 'kozica') return [{ s: this.stromo + this.ok(-35, 35), dl: this.ok(20, 27) }, { s: sz - this.ok(70, 120), dl: 15 }];
    if (r.id === 'swistak') return [...(this.los() < .3 ? [{ s: s + L * this.ok(.24, .34), dl: 9 }] : []), { s: sz - this.ok(130, 200), dl: 30 }];
    if (r.id === 'kamikadze') return [{ s: sz + this.ok(5, 40), dl: this.ok(9, 14) }];
    if (r.id === 'kula') return [{ s: sz + this.ok(60, 260), dl: this.ok(8, 12) }];
    return [];
  }

  klatka(dt, bike, czas, jedzie) {
    const ja = this.ja;
    if (bike) { ja.s = bike.s; ja.v = bike.v; ja.off = bike.off; ja.nogi = bike.nogi; ja.fi = bike.fi; ja.moc = bike.moc; ja.slaby = !!bike.pusto; }
    if (jedzie && dt > 0 && bike) { const n = Math.ceil(dt / .021), h = dt / n; for (let i = 1; i <= n; i++) this.krok(h, bike, czas - dt + h * i); this.sledz(dt, bike, czas); }
    else if (bike && this.czas === 0) for (const r of this.ry) r.v = bike.v;
    for (const r of this.ry) { if (!r.k) continue; const q = this.dr.punkt(r.s, r.off, this.p), g = r.k.g; g.visible = Math.abs(r.s - ja.s) < 420; g.position.set(q.px, q.py, q.pz); g.rotation.set(Math.atan(q.spadek) * .95, -q.th - Math.PI / 2, -r.fi); r.k.klatka(dt, r); }
  }

  krok(h, bike, t) {
    const K = this.kolej, ja = this.ja, dr = this.dr; this.czas = t; for (let i = 1; i < K.length; i++) { const r = K[i]; let j = i; for (; j > 0 && K[j - 1].s < r.s; j--) K[j] = K[j - 1]; K[j] = r; }
    // gracz: czyje koło
    let kolo = null, os = 0; for (const o of this.ry) { const d = o.s - ja.s, bok = Math.abs(o.off - ja.off); if (d > 1.2 && bok < 1.05) os = Math.max(os, clamp((5 + ja.v * .7 - d) / 3, 0, 1)); if (d > .5 && d < 9 && (bok < .85 || o.tryb === 'zmiana' && bok < 1.9 && d < 5) && (!kolo || d < kolo.m)) kolo = { v: o.v, m: d }; }
    bike.oslona = clamp(bike.oslona + (os - bike.oslona) * h * 3, 0, 1); bike.kolo = kolo;
    const T = this.typ, mocny = bike.moc > mix(T.tempo, T.moc, .5) && ja.s < this.szczyt; this.mocno = mocny ? this.mocno + h : 0; ja.atak = this.mocno > .4;
    if (this.mocno > 1 && !(this.zryw?.kto === ja && t - this.zryw.t < 9)) this.zryw = { kto: ja, t };
    for (const r of this.ry) this.jedz(r, h, t, bike);
    // Zderzenie nikogo nie przewraca: z tyłu zwalnia do prędkości rywala, bok w bok delikatnie rozpycha.
    for (const r of this.ry) { const d = r.s - ja.s; if (d > 0 && d < 1.75 && Math.abs(r.off - ja.off) < .5 && bike.v > r.v) { if (bike.v > r.v + 1.2) bike.otarcie = Math.max(bike.otarcie, .5); bike.v = Math.max(r.v, bike.v - 14 * h); }
      const bok = ja.off - r.off, e = .5 - Math.abs(bok); if (Math.abs(d) < 1.5 && e > 0 && Math.abs(ja.off) < dr.wez(ja.s, this.q).hw) { const m = Math.sign(bok || 1) * Math.min(e, 1.6 * h); bike.x -= Math.sin(this.q.th) * m; bike.z += Math.cos(this.q.th) * m; ja.off += m; bike.otarcie = Math.max(bike.otarcie, .3); } }
    for (const r of this.jada) { const m = Math.min(dr.n - 1, Math.floor(r.s)); while (r.do < m) r.cz[++r.do] = t; if (r.tSzczyt === null && r.s >= this.szczyt) { r.tSzczyt = t; (this.premia ||= []).push({ nazwa: r.nazwa, kolor: r.kolor, gracz: r.gracz }); if (r.gracz) this.naSzczycie(); } if (r.t === null && r.s >= dr.meta) r.t = t; }
    this.gon(h, t);
  }

  jedz(r, h, t, bike) {
    const dr = this.dr, p = dr.wez(r.s, this.p), i = Math.min(dr.n - 1, Math.floor(r.s)), T = r.T, ja = this.ja, sl = p.spadek; r.spadek = sl;
    // najbliższy z przodu w zasięgu i reszta sąsiadów
    let prz = null, dp = 1e9, tylny = 1e9; for (const o of this.jada) { if (o === r) continue; const d = o.s - r.s; if (d > 0 && d < dp) { dp = d; prz = o; } else if (d <= 0 && !o.gracz && -d < tylny) tylny = -d; } const zaMna = r.s - ja.s;
    const wdol = r.s > this.szczyt || sl < -.02, przewaga = ja.t === null && r.s > ja.s ? t - this.kiedy(r, ja.s) : 0;
    r.slaby = r.nogi < PUSTO[r.slaby ? 1 : 0]; r.falaT -= h; if (r.falaT <= 0) { r.falaT = this.ok(4, 8); r.fala = this.ok(.975, 1.02); }
    // komuś, kto wyraźnie odpadł i zjeżdża wolniej od rywali, czołówka trochę odpuszcza; za prowadzącym graczem pościg ryzykuje więcej, ale tylko dopóki ma go w zasięgu (do 16 s)
    const luz = bike.akt > 0 ? clamp((przewaga - r.luz) / 12, 0, 1) * (r.s > this.szczyt ? clamp((1.07 - this.klasa) / .1, 0, 1) : 1) : 0, goni = ja.t === null && r.s < ja.s && this.miejsce === 1 ? clamp(4 - (t - this.kiedy(ja, r.s)) / 4, 0, 1) : 0;
    let nac = 0, vMax = 60, linia, wyprz = false, P;
    if (r.t !== null) { vMax = Math.max(4.5, this.vb[i] * .8 - (r.s - dr.meta) * .06); linia = 1.2; }
    else if (wdol) {
      const post = (r.s - this.szczyt) / (dr.meta - this.szczyt); let tem = (r.forma + NAST.poscig * goni - (post > r.kryzys ? .18 : 0)) * r.fala * (1 - NAST.luz * luz); if (post > r.blad) { r.blad = 9; r.dl = this.ok(2.2, 3.6); r.zle = true; } if (r.dl > 0) { r.dl -= h; tem *= .72; } else r.zle = false;
      // przestrzelona agrafka: szeroko do krawędzi, prawie stop, i od nowa
      if (post > r.przestrzal && this.vb[i] < 8.5) { r.przestrzal = 9; r.stoi = this.ok(2.6, 4.4); r.szer = -Math.sign(p.k || 1); if (Math.abs(zaMna) < 160) this.mow('zjazd', zaMna > 0 ? `${r.nazwa} szeroko w agrafce. Teraz!` : `${r.nazwa} za szeroko w agrafce, masz chwilę spokoju.`, 2); }
      this.atakuj(r, h, t); if (r.atak) tem *= 1.03; vMax = this.vb[i] * tem; const zapas = r.atak ? 0 : r.sprint + .25 * luz;
      if (r.stoi > 0) { r.stoi -= h; vMax = Math.min(vMax, 2.2); }
      nac = r.v < vMax - 1.5 && r.v < T.obroty + 2 && r.nogi > zapas ? 1 : 0; wyprz = true; linia = clamp(dr.wez(r.s + 6 + r.v * .5, this.q).k * 16, -1, 1) * (p.hw - 1.1); if (r.stoi > 0) linia = r.szer * (p.hw - .6);
    } else {
      this.atakuj(r, h, t); this.reaguj(r, t); vMax = this.vb[i] * .97; const u = (r.s - this.start) / (this.szczyt - this.start), sam = dp > 9 || prz.tryb === 'zmiana'; linia = clamp(1.1 - this.dr.wez(r.s + 7, this.q).k * 5, -(p.hw - .9), p.hw - .9);
      if (r.tryb === 'atak') { nac = 1; wyprz = true; }
      else if (r.tryb === 'goni') { const d = r.cel.s - r.s; if (r.nogi < r.dno || d > 42 || t - r.odK > 40) { r.tryb = 'tempo'; } else { nac = d > 2.4 ? clamp((d - 2.4) * .35 + (r.cel.v - r.v) * .8, 0, 1) : 0; wyprz = prz !== r.cel || d > 5; if (d < 4 && !r.cel.atak && t - r.odK > 5) r.tryb = 'tempo'; } }
      else if (r.tryb === 'zmiana') { r.ile += h; if (tylny > 7 && dp > 2.3 && (zaMna > 3 || zaMna < 0) && Math.abs(r.off - prz?.off) < .6 || r.ile > 14) { r.tryb = 'grupa'; r.ile = 0; } if (tylny < 7) linia -= 1.6; else if (zaMna > 0 && zaMna < 3.4) linia = r.off; else if (prz) linia = prz.off; }
      else if (r.tryb === 'grupa') { if (sam) { r.ile += h; if (r.ile > r.zmianaPo && tylny < 5) { r.tryb = 'zmiana'; r.ile = 0; r.zmianaPo = this.ok(11, 16); } } else r.ile = 0; if (r.id === 'zegarek' && u > .3 || dp > 14 && dp < 160) r.tryb = 'tempo'; }
      else if (r.tryb === 'tempo') wyprz = true;
      if (nac === 0 && !sam && r.tryb !== 'zmiana') { const g = prz.v - r.v + (dp - 2.4) * .5; if (g > 0 && r.nogi > .3 && dp < 9) nac = clamp(g * .5, 0, .4); if (prz.v < r.v - .1 && dp < 4) r.zegarR += h; else r.zegarR = Math.max(0, r.zegarR - h * .5); if (prz.gracz && prz.v < this.wGrupie(T, r.s) - .3 && dp < 5) wyprz = true; }
      else r.zegarR = 0;
    }
    P = mocNog(T, r.nogi, nac, r.v, sl, r.slaby) * (wdol ? 1 : 1 + .006 * this.poz - .05 * luz);
    if (!wdol && nac === 0) { if (r.tryb === 'grupa' && r.v > 4) P = Math.min(P, T.waga * NAST.grupa); if (r.tryb === 'zmiana') P = Math.min(P, T.waga * NAST.grupa * .86); }
    this.poprzek(r, h, linia, p, wdol, wyprz, prz, dp, bike); if (r.ustap) vMax = Math.min(vMax, Math.max(3, r.v - r.ustap)); // brak miejsca obok: odpuszcza i chowa się za
    // koło przed nosem: nie wjeżdża się w nie, tylko odpuszcza
    let os = 0; for (const o of this.jada) { const d = o.s - r.s; if (o === r || d <= 0 || d > 16) continue; const bok = Math.abs(o.off - r.off); if (bok < 1.05) os = Math.max(os, clamp((5 + r.v * .7 - d) / 3, 0, 1)); if (bok < .78) vMax = Math.min(vMax, Math.max(0, o.v + (d - 2.1 - (wdol ? o.v * .06 : 0)) * (d < 2.1 ? 2.5 : .9))); }
    r.oslona += (os - r.oslona) * Math.min(1, h * 3); r.tuck += ((wdol && r.v > 11 && r.v < vMax - .5 && !nac ? 1 : 0) - r.tuck) * Math.min(1, h * 3);
    if (r.v > vMax) P *= clamp(1 - (r.v - vMax) * 3, 0, 1);
    const n = Math.atan(sl), a = -G * Math.sin(n) + Math.min(P / Math.max(r.v, 2.5) / T.waga, 3.2) - .5 * (T.cda - T.tuck * r.tuck) * (1 - .32 * r.oslona) * r.v * r.v / T.waga - .049 * Math.cos(n), luzem = r.v + a * h;
    r.v = Math.max(0, luzem > vMax ? Math.max(vMax, r.v - 6.5 * h) : luzem); r.nogi = nogiPo(T, r.nogi, P, r.oslona, h); r.moc = P; if (P > 20) r.korba += h * kadencja(r.v) * Math.PI * 2;
    r.s = Math.min(dr.n - 3, r.s + r.v * h);
    const fi = Math.atan(r.v * r.v * p.k / G) * .9 + r.vf * .07; r.fi += (clamp(fi, -.8, .8) - r.fi) * Math.min(1, h * 7);
  }
  // z jaką prędkością jedzie w tym miejscu spokojna grupa
  wGrupie(T, s) { return NAST.grupa / (G * Math.max(.01, this.sr[Math.floor(s)]) + .1); }

  atakuj(r, h, t) {
    if (r.atak) { r.zostalo -= h; if (r.zostalo <= 0 || r.nogi < r.dno || (r.typ === 'goral' && r.s > this.szczyt + 15)) { r.atak = false; r.tryb = 'tempo'; } return; }
    const a = r.plan[0]; if (!a || r.s < a.s) return; r.plan.shift(); if (r.nogi < .35) return;
    r.atak = true; r.tryb = 'atak'; r.zostalo = a.dl; if (r.s < this.szczyt) { this.zryw = { kto: r, t }; } this.mowAtak(r);
  }
  // cudzy atak: goni, komu pasuje i kto ma z czego; reszta puszcza
  reaguj(r, t) {
    const z = this.zryw; if (!z || z.kto === r || z === r.zr) return; if (r.tz !== z) { r.tz = z; r.zegarT = t + this.ok(.5, 1.3); return; } if (t < r.zegarT) return; r.zr = z; if (r.atak) return;
    const d = z.kto.s - r.s, u = (r.s - this.start) / (this.szczyt - this.start); if (d < -6 || d > 40) return;
    const szansa = r.typ === 'goral' ? (r.nogi > .5 ? .7 : .15) : r.typ === 'zjazdowiec' ? (r.nogi > .6 && u > .72 ? .25 : .08) : .1;
    if (this.los() < szansa) { r.tryb = 'goni'; r.cel = z.kto; r.odK = t; r.dno = this.ok(.15, .4); } else if (r.tryb !== 'zmiana') r.tryb = 'tempo';
  }

  // w poprzek drogi: własna linia, omijanie, odstęp od sąsiadów
  poprzek(r, h, c, p, wdol, wyprz, prz, dp, bike) {
    const ja = this.ja, kr = p.hw - .55; let lo = -kr, hi = kr; r.tS -= h;
    if (!wdol && prz && dp < 9 && !wyprz && prz.tryb !== 'zmiana') c = prz.off; // rząd na kole
    // ktoś wolniejszy na drodze: wybór strony, potem chwila konsekwencji
    if (prz && dp < 3.5 + Math.max(0, r.v - prz.v) * 1.6 + (wyprz ? 1.5 : 0) && (wyprz || prz.tryb === 'zmiana') && Math.abs(c - prz.off) < 1.15) {
      if (r.tS <= 0 || !r.strona) { const L = prz.off + kr, P = kr - prz.off; let st = r.off < prz.off ? -1 : 1; if ((st < 0 ? L : P) < 1.1) st = -st; for (const o of this.jada) if (o !== r && o !== prz && Math.abs(o.s - r.s - 1) < 3.5 && Math.abs(o.off - prz.off - st * 1.15) < .8) { st = -st; break; } if ((st < 0 ? L : P) >= 1.0) { r.strona = st; r.tS = 1.6; } else r.strona = 0; }
      c = r.strona ? prz.off + r.strona * 1.2 : prz.off;
    } else if (r.tS <= 0) r.strona = 0;
    // gracz z tyłu, szybszy: rywal nie blokuje
    const zt = r.s - ja.s; if (zt > 0 && zt < (wdol ? 9 : 4.5) && bike.v > r.v + (wdol ? -.5 : .5) && Math.abs(c - ja.off) < 1.2) { const st = ja.off > 0 ? -1 : 1; c = ja.off + (Math.abs(r.off - ja.off) > .5 ? Math.sign(r.off - ja.off) : st) * 1.3; }
    // sąsiedzi: kto jest obok, zostaje po swojej stronie; przed graczem nikt nie zajeżdża bliżej niż 3 m
    let ciasno = 0; for (const o of this.jada) { if (o === r) continue; const d = o.s - r.s, bok = r.off - o.off; if (d > 2.1 || d < (o.gracz ? -3.1 : -2.1) || Math.abs(bok) < .5 && Math.abs(d) > 1.75) continue;
      const st = Math.abs(bok) > .05 ? Math.sign(bok) : o.off > 0 ? -1 : 1, g = o.off + st * (o.gracz ? .95 : .82); if (st < 0) hi = Math.min(hi, g); else lo = Math.max(lo, g); if ((g * st > kr || lo > hi) && d > -.6) ciasno = Math.max(ciasno, .5, r.v - o.v + .7); }
    if (lo > hi) c = clamp((lo + hi) / 2, -kr, kr); else c = clamp(clamp(c, lo, hi), -kr, kr); r.ustap = ciasno;
    const pilne = r.off < lo - .02 || r.off > hi + .02, m = pilne ? 2.6 : wdol ? 1.7 : .9; r.vf = clamp((c - r.off) * (pilne ? 5 : 1.3), -m, m) * Math.min(1, r.v / 4); r.off = clamp(r.off + r.vf * h, -kr, kr);
  }

  gon(h, t) {
    const P = this.peloton, ja = this.ja, sz = this.szczyt, i = clamp(Math.floor(P.s), 0, this.dr.n - 1); if (ja.t !== null && P.zlapal) return;
    const cel = P.s < sz ? mix(NAST.peleton, NAST.naSzczycie, clamp((P.s - this.start) / (sz - this.start), 0, 1)) : mix(NAST.naSzczycie, NAST.naMecie, clamp((P.s - sz) / (this.dr.meta - sz), 0, 1));
    const pod = P.s < sz, v0 = P.s < 0 ? 5.5 : this.sr[i] > -.02 ? clamp(5.5 / (G * Math.max(0, this.sr[i]) + .08), 4, 11) : this.vb[i] * .9, v = Math.min(v0 * clamp(1 + (P.sek - cel) * (pod ? .011 : .024), pod ? .95 : .74, pod ? 1.05 : 1.06), 17);
    P.v += clamp(v - P.v, -6 * h, 1.2 * h); P.s += P.v * h; if (P.s > ja.s - 5) { P.s = ja.s - 5; P.v = ja.v; if (!P.zlapal && t > 5) { P.zlapal = true; this.mow('peleton', 'Peleton Cię ma. Trzymaj się przodu, to jeszcze nie koniec.', 3); } }
    P.sek = Math.max(0, t - (P.s <= this.start ? (P.s - this.start) / 5.3 : this.kiedy(ja, P.s))); if (P.zlapal && P.sek > 4) P.zlapal = false;
    for (const r of this.ry) if (r.t === null && r.s < P.s + 2) { if (!r.wP) { r.wP = true; if (P.sek > 2) this.mow('peleton', `Peleton łapie ${r.kogo}.`, 1); } r.s = P.s + 2; r.v = Math.max(r.v, P.v); } else if (r.s > P.s + 12) r.wP = false;
  }
  // kiedy kolarz mijał metr s
  kiedy(r, s) { const i = Math.floor(s); if (i < 0) return (s - r.cz[0]) / 5.3; return i + 1 > r.do ? (r.t !== null && s >= this.dr.meta ? r.t : this.czas) : mix(r.cz[i], r.cz[i + 1], s - i); }

  // --- dla ekranu ---
  tabela() {
    const t = [...this.jada].sort((a, b) => (a.t ?? 1e9) - (b.t ?? 1e9) || b.s - a.s), p = t[0];
    t.forEach((r, i) => { r.miejsce = i + 1; r.strata = i === 0 ? 0 : r.t !== null ? r.t - p.t : Math.max(0, this.czas - this.kiedy(p, Math.min(r.s, this.dr.meta))); }); return t;
  }
  get miejsce() { const a = this.ja; let m = 1; for (const r of this.ry) if (a.t !== null ? r.t !== null && r.t < a.t : r.t !== null || r.s > a.s) m++; return m; }
  obok(kier) { const a = this.ja; let n = null, d0 = 1e9; for (const r of this.ry) { const d = (r.s - a.s) * kier; if (d > 0 && d < d0) { d0 = d; n = r; } } return n && { nazwa: n.nazwa, kolor: n.kolor, m: d0, sek: Math.max(0, this.czas - (kier > 0 ? this.kiedy(n, a.s) : this.kiedy(a, n.s))) }; }
  get przod() { return this.obok(1); }
  get tyl() { return this.obok(-1); }

  // --- radio ---
  mow(t, tekst, waga = 1) { if (this.ja.t !== null) return; this.kom = this.kom.filter(k => k.t !== t || k.waga > waga); this.kom.push({ t, tekst, waga, o: this.czas }); }
  radio() {
    if (this.czas - this.ostR < 6) return null; this.kom = this.kom.filter(k => this.czas - k.o < 3 + k.waga * 2); if (!this.kom.length) return null;
    const k = this.kom.shift(); this.ostR = this.czas; return { t: k.t, tekst: k.tekst };
  }
  mowAtak(r) {
    const d = r.s - this.ja.s; if (Math.abs(d) > 90) return; const n = this.ja.nogi;
    if (r.s > this.szczyt) { if (d > -12) this.mow('atak', `${r.nazwa} rusza w dół. ${d > 0 ? 'Trzymaj koło, ile się da.' : 'Nie oddaj wewnętrznej.'}`, 2); return; }
    this.mow('atak', `${r.nazwa} atakuje. ` + (this.typ.id === 'zjazdowiec' ? 'Puść, swoje odrobisz w dół.' : n > .45 && d < 30 ? 'Trzymaj koło.' : 'Nie goń, jedź swoje.'), 2);
  }
  naSzczycie() {
    const m = this.premia.length, p = this.przod, t = this.tyl; this.slad.nogiSz = this.ja.nogi;
    this.mow('premia', m === 1 ? `Premia górska jest Twoja.${t ? ` ${t.nazwa} ${sekundy(t.sek)} za Tobą.` : ''}` : `Premię bierze ${this.premia[0].nazwa}. Masz ${MIEJSCA[m]} miejsce, ${sekundy(this.czas - this.kiedyT(this.premia[0].nazwa))} straty.`, 3);
    const z = this.ry.filter(r => r.typ === 'zjazdowiec' && r.s < this.ja.s).sort((a, b) => b.s - a.s)[0]; this.poSzczycie = { t: this.czas + 7, tekst: z ? `Teraz w dół. ${z.nazwa} ${sekundy(this.czas - this.kiedy(this.ja, z.s))} za Tobą, a w dół jedzie szybciej.` : p ? `Teraz w dół. Do ${p.nazwa === 'Kozica' ? 'Kozicy' : 'czołówki'} ${sekundy(p.sek)}, odrabiaj na hamowaniach.` : 'Teraz w dół.' };
  }
  kiedyT(nazwa) { return this.jada.find(r => r.nazwa === nazwa).tSzczyt; }

  // rzeczy, które warto zauważyć raz na klatkę: komunikaty i materiał na radę po mecie
  sledz(dt, bike, czas) {
    const ja = this.ja, S = this.slad, b = this.byl, sz = this.szczyt; if (ja.t !== null) return; const m = this.miejsce;
    if (bike.upadek && !b.lezy) S.upadki.push(ja.s); b.lezy = !!bike.upadek;
    if (ja.s < sz) { S.pod += dt; if (bike.oslona > .5) S.kolo += dt;
      if (S.pust === null && ja.slaby) { S.pust = { s: ja.s, t: czas }; this.mow('odpada', 'Nogi puste. Puść i siądź na kole.', 2); }
      if (!b.trzysta && ja.s > sz - 300) { b.trzysta = 1; this.mow('atak', ja.nogi > .6 ? '300 metrów do premii. Nogi są, teraz albo wcale.' : '300 metrów do premii. Zostaw coś na zjazd.', 1); }
      for (const r of this.ry) if (!r.odp && r.s < ja.s - 9 && r.s > ja.s - 60 && czas > 25) { r.odp = 1; this.mow('odpada', r.typ === 'zjazdowiec' ? `${r.nazwa} odpada. Zgub ${r.ich} przed szczytem, bo w dół odjedzie.` : `${r.nazwa} odpada.`, 1); } }
    else { if (this.poSzczycie && czas > this.poSzczycie.t) { this.mow('zjazd', this.poSzczycie.tekst, 2); this.poSzczycie = null; }
      const t = this.tyl; if (t && t.sek < 1 && ja.s > sz + 150 && czas - (b.plecy || 0) > 40) { b.plecy = czas; this.mow('zjazd', `${t.nazwa} na plecach.`, 1); }
      if (!b.km && ja.s > this.dr.meta - 1000) { b.km = 1; const p = this.przod; this.mow('meta', p ? `Kilometr do mety. ${p.nazwa} ${sekundy(p.sek)} przed Tobą.` : 'Kilometr do mety i prowadzenie. Bez nerwów na hamowaniach.', 2); }
      if (m === 1) b.pr = (b.pr || 0) + dt; else b.pr = 0; if (b.pr > 2.5 && czas - (b.prow || 0) > 60 && t) { b.prow = czas; this.mow('zjazd', `Prowadzisz. ${t.nazwa} ${sekundy(t.sek)} za Tobą.`, 2); } }
    if (ja.s > sz + 30) this.klasa += (clamp(bike.v / this.wz[Math.floor(ja.s)], 0, 1.4) - this.klasa) * Math.min(1, dt / 25);
    while (this.progi.length && this.peloton.sek < this.progi[0]) this.mow('peleton', `Peleton ${sekundy(this.progi.shift())} za Tobą.`, 1); b.m = m;
  }

  // --- po mecie ---
  // po wygranej rywale są następnym razem trochę mocniejsi, po słabym miejscu słabsi; main.js woła raz, gdy wynik ma się liczyć
  zapisz() { const m = this.miejsce; this.poz = clamp(this.poz + (m === 1 ? 1 : m > 3 ? -1 : 0), -4, 10); try { localStorage.setItem(`zjazd.${this.id}.poziom`, this.poz); } catch { /* trudno */ } }
  wynik() {
    if (this.wyn) return this.wyn; const tab = this.tabela(), ja = this.ja; for (const r of tab) if (r.t === null) r.strata = Math.max(0, ja.t + (this.czas - this.kiedy(ja, r.s)) - tab[0].t);
    const w = { miejsce: this.miejsce, strata: ja.strata, premiaMiejsce: (this.premia || []).findIndex(p => p.gracz) + 1 || null, peleton: this.peloton.zlapal, tabela: tab.map(({ id, nazwa, typ, kolor, gracz, t, tSzczyt, miejsce, strata }) => ({ id, nazwa, typ, kolor, gracz, t, tSzczyt, miejsce, strata })), zdanie: this.rada() }; if (ja.t !== null) this.wyn = w; return w;
  }
  // strata do najszybszego w danym miejscu trasy
  luka(s) { let n = 1e9; for (const r of this.ry) n = Math.min(n, this.kiedy(r, s)); return this.kiedy(this.ja, s) - n; }
  agrafka(s) { const a = this.dr.agrafki.filter(x => x > this.szczyt); let n = 0; a.forEach((x, i) => { if (Math.abs(x - s) < Math.abs(a[n] - s)) n = i; }); return n + 1; }
  rada() {
    const S = this.slad, sz = this.szczyt, me = this.dr.meta, lSz = this.luka(sz), lMe = this.luka(me - 1), K = [];
    if (this.miejsce === 1) return lSz < -2 ? `Wygrana z podjazdu: ${sekundy(-lSz)} zapasu na szczycie.` : lSz > 1.5 ? `Wygrana na zjeździe: ${sekundy(lSz - lMe)} odrobione od szczytu.` : `Wygrana na hamowaniach: na szczycie wszyscy razem, na mecie ${sekundy(-lMe)} przewagi.`;
    if (S.pust && sz - S.pust.s > 50) K.push([lSz - this.luka(S.pust.s) + 1.5, `Nogi skończyły się ${Math.round((sz - S.pust.s) / 10) * 10} m przed szczytem i tam uciekło ${sekundy(Math.max(1, lSz - this.luka(S.pust.s)))}. Atakuj później.`]);
    if (S.nogiSz > .7 && lSz > 2) K.push([lSz, `Na szczycie nogi prawie pełne, a czołówka ${sekundy(lSz)} z przodu. Mocniej na ostatnich 200 m podjazdu.`]);
    if (S.kolo < S.pod * .25 && lSz > 1) K.push([lSz * .8, `Prawie cały podjazd bez osłony. Na kole nogi wracają trzy razy szybciej.`]);
    for (const u of S.upadki) K.push([this.luka(Math.min(me - 1, u + 60)) - this.luka(u), `Upadek ${u > sz ? `przy agrafce ${this.agrafka(u)}` : 'na podjeździe'} kosztował ${sekundy(this.luka(Math.min(me - 1, u + 60)) - this.luka(u))}.`]);
    let gdzie = 0, ile = 0; for (let s = sz + 20; s < me - 260; s += 40) { const d = this.luka(s + 250) - this.luka(s); if (d > ile) { ile = d; gdzie = s + 125; } } if (ile > 1) K.push([ile, `Najwięcej uciekło przy agrafce ${this.agrafka(gdzie)}: ${sekundy(ile)}. Hamuj tam mocniej, ale krócej.`]);
    K.sort((a, b) => b[0] - a[0]); return K.length ? K[0][1] : `Do wygranej: ${sekundy(Math.max(1, lMe))}. Jeden dobry atak.`;
  }
}
