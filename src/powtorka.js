// Powtórki: zapis jazdy wszystkich kolarzy i odtwarzanie najlepszych chwil z kamer realizatora, w zwolnionym tempie.
// Kamera też jedzie w zwolnionym tempie, bo tak wygląda materiał nagrany przez operatora i puszczony wolniej.
const { min, max, abs, floor, ceil, hypot } = Math, clamp = (v, a, b) => min(b, max(a, v)), ID = r => r.gracz ? 'ty' : r.id;
const POLA = ['s', 'off', 'v', 'fi', 'korba', 'kadencja', 'stoi', 'tuck', 'moc', 'glebia', 'oslona', 'przod', 'tyl', 'ster', 'dth', 'lezyT', 'strona', 'flagi'], K = POLA.length, NR = Object.fromEntries(POLA.map((p, i) => [p, i])), CO_ILE = 1 / 15;

export class Zapis {
  constructor(dr) { this.dr = dr; this.nowy(); }
  nowy() { this.n = 0; this.czas = new Float32Array(1024); this.pel = new Float32Array(3072); this.sam = new Uint8Array(1024); this.k = new Map(); }
  // co klatkę, także chwilę za metą; `sam`: czy numer 73 prowadzi teraz gracz. Zegarem jest zegar wyścigu.
  probka(t, wys, bike, sam = true) {
    t = wys.czas ?? t; if (this.n && t < this.czas[this.n - 1] - .5) this.nowy(); if (this.n && t < this.czas[this.n - 1] + CO_ILE - .004) return; const n = this.n; if (n === this.czas.length) { const w = (a, N) => { const b = new a.constructor(N); b.set(a); return b; }; this.czas = w(this.czas, n * 2); this.pel = w(this.pel, n * 6); this.sam = w(this.sam, n * 2); }
    this.czas[n] = t; this.sam[n] = +sam; const P = wys.peloton; this.pel[n * 3] = P?.s ?? -999; this.pel[n * 3 + 1] = P?.v || 0; this.pel[n * 3 + 2] = P?.sek ?? 999;
    for (const r of wys.wsz) {
      let q = this.k.get(ID(r)); if (!q) this.k.set(ID(r), q = { id: ID(r), gracz: !!r.gracz, pomocnik: !!r.pomocnik, b: new Float32Array(1024 * K) }); if (q.b.length < (n + 1) * K) { const b = new Float32Array(max(q.b.length * 2, (n + 1) * K)); b.set(q.b); q.b = b; }
      const o = r.gracz && bike ? bike : r, b = q.b, i = n * K, u = r.gracz && bike?.upadek; for (let k = 0; k < 14; k++) b[i + k] = +o[POLA[k]] || 0; if (r.gracz && bike) { const d = bike.th - this.dr.wez(bike.s, this.q ||= {}).th; b[i + NR.dth] = Math.atan2(Math.sin(d), Math.cos(d)); } else b[i + NR.dth] = 0;
      b[i + NR.lezyT] = u ? u.t : -1; b[i + NR.strona] = u ? u.strona || 0 : 0; if (u) q.co = u.co; b[i + NR.flagi] = 1 * !!(r.atak) + 2 * !!(o.stojka) + 4 * !!(r.slaby || r.gracz && (bike?.pusto || bike?.bomba > 0)) + 8 * !(r.pomocnik && wys.pomocnik?.odpadl);
    }
    this.n++;
  }
  get od() { return this.czas[0]; } get do() { return this.n ? this.czas[this.n - 1] : 0; }
  gdzie(t) { let a = 0, b = max(0, this.n - 2); while (a < b) { const m = a + b + 1 >> 1; if (this.czas[m] <= t) a = m; else b = m - 1; } const h = this.czas[a + 1] - this.czas[a] || 1; return [a, clamp((t - this.czas[a]) / h, 0, 1), h]; }
  // stan jednego kolarza w chwili t: droga krzywą o właściwej prędkości na końcach, reszta gładko przez sąsiednie próbki
  stan(id, t, o = {}) {
    const q = this.k.get(id); if (!q || this.n < 2) return null; const [i, u, h] = this.gdzie(t), b = q.b, A = max(0, i - 1) * K, B = i * K, C = (i + 1) * K, D = min(this.n - 1, i + 2) * K, u2 = u * u, u3 = u2 * u, gl = k => { const a = b[A + k], c = b[B + k], d = b[C + k], e = b[D + k]; return .5 * (2 * c + (d - a) * u + (2 * a - 5 * c + 4 * d - e) * u2 + (3 * c - a - 3 * d + e) * u3); }, li = k => b[B + k] + (b[C + k] - b[B + k]) * u;
    const s0 = b[B], s1 = b[C]; o.s = abs(s1 - s0) > 4 ? s1 : (2 * u3 - 3 * u2 + 1) * s0 + (u3 - 2 * u2 + u) * h * b[B + 2] + (3 * u2 - 2 * u3) * s1 + (u3 - u2) * h * b[C + 2]; if (s1 >= s0) o.s = clamp(o.s, s0, s1); o.off = abs(s1 - s0) > 4 ? b[C + 1] : gl(1); o.fi = gl(3); o.dth = gl(NR.dth); for (const p of ['v', 'kadencja', 'stoi', 'tuck', 'moc', 'glebia', 'oslona', 'przod', 'tyl', 'ster']) o[p] = li(NR[p]); o.korba = b[C + 4] >= b[B + 4] ? li(4) : b[C + 4];
    const f = b[B + NR.flagi]; o.id = id; o.gracz = q.gracz; o.pomocnik = q.pomocnik; o.atak = !!(f & 1); o.stojka = !!(f & 2); o.slaby = !!(f & 4); o.jest = !!(f & 8); o.t = null; o.tSzczyt = null; o.lezyT = b[B + NR.lezyT] >= 0 ? b[B + NR.lezyT] + u * h : -1; o.strona = b[B + NR.strona]; return o;
  }
  // kiedy ktoś minął metr s (null, gdy nie w tym zapisie)
  kiedy(id, s) { const b = this.k.get(id)?.b; if (!b) return null; for (let i = 1; i < this.n; i++) { const a = b[(i - 1) * K], c = b[i * K]; if (a < s && c >= s) return this.czas[i - 1] + (this.czas[i] - this.czas[i - 1]) * (s - a) / (c - a || 1); } return null; }
  // trzy, cztery chwile, dla których warto było stać przy drodze: bez dwóch takich samych obok siebie, zawsze z finiszem na końcu
  najlepsze(dziennik = [], { ile = 4, meta = this.dr.meta } = {}) {
    const W = { gleba: 7.5, atak: 6.5, premia: 6, wyprzedzenie: 5.5, szeroko: 5, styk: 4.6, kontra: 4, doskok: 3, odpada: 2 }, L = [], ma = t => t > this.od + 1.2 && t < this.do - .6;
    for (const z of dziennik.length ? dziennik : this.zeStanow()) { let w = W[z.co]; if (!w || !ma(z.t)) continue; const ty = z.kto === 'ty', sam = this.sam[this.gdzie(z.t)[0]]; w += ty ? 3.2 : z.komu === 'ty' ? .8 : 0; if (sam) w += 1.6; if (z.co === 'premia') w += z.ile === 1 ? 2 : ty ? 0 : -4; if (z.co === 'wyprzedzenie' && z.s > meta - 600) w += 1.5; L.push({ co: z.co, kto: z.kto, komu: z.komu || null, t: z.t, w }); }
    const tM = this.kiedy('ty', meta) ?? this.do - .5, wyn = [{ co: 'finisz', kto: 'ty', komu: null, t: tM, w: 99 }]; L.sort((a, b) => b.w - a.w || a.t - b.t); for (const z of L) { if (wyn.length >= ile) break; if (wyn.some(x => abs(x.t - z.t) < 9) || wyn.filter(x => x.co === z.co).length > (z.co === 'gleba' || z.co === 'premia' ? 0 : 1)) continue; wyn.push(z); } wyn.sort((a, b) => a.t - b.t);
    const okno = { finisz: [3.1, .45], premia: [2.6, .8], gleba: [1.5, 1.4], atak: [.5, 3], wyprzedzenie: [1.9, 1.2], szeroko: [1.6, 1.2], styk: [1.5, 1.3] }; for (const z of wyn) { const [a, b] = okno[z.co] || [1.4, 1.5]; z.t0 = max(this.od, z.t - a); z.t1 = min(this.do, z.t + b); }
    const suma = wyn.reduce((a, z) => a + z.t1 - z.t0, 0), tempo = clamp(suma / 23, .42, .6); wyn.forEach((z, i) => { z.nr = i; z.tempo = tempo; }); return wyn; // razem ok. 20-25 s
  }
  zeStanow() { const L = [], a = {}, b = {}; for (let i = 0; i < this.n; i++) for (const id of this.k.keys()) { const q = this.k.get(id).b, f = q[i * K + NR.flagi], s = q[i * K], ty = this.k.get('ty')?.b[i * K]; if (i) { const g = q[(i - 1) * K + NR.flagi]; if (f & 1 && !(g & 1)) L.push({ co: 'atak', kto: id, t: this.czas[i], s }); if (q[i * K + NR.lezyT] >= 0 && q[(i - 1) * K + NR.lezyT] < 0) L.push({ co: 'gleba', kto: id, t: this.czas[i], s }); if (id !== 'ty') { const d = s - ty; if (b[id] * d < 0 && abs(d) < 3 && !(a[id] > this.czas[i] - 4)) { a[id] = this.czas[i]; L.push({ co: 'wyprzedzenie', kto: d > 0 ? id : 'ty', komu: d > 0 ? 'ty' : id, t: this.czas[i], s }); } b[id] = d; } } } return L; }
}

// tor kolarza znany z zapisu, w tej samej postaci co przewidywany: kamera wie, dokąd pojadą
class TorZapisu {
  constructor(zap, id, t) { this.z = zap; this.id = id; this.t = t; this.o = {}; }
  daj(t, F) { const o = this.z.stan(this.id, min(this.t + t, this.z.do), this.o); F.s = o.s; F.off = o.off; F.v = o.v; return F; }
  kiedy(s) { if (this.daj(0, {}).s >= s) return 0; for (let t = .1; t < 15; t += .1) if (this.daj(t, {}).s >= s) return t; return 99; }
}

// czym pokazać którą chwilę
const UJECIA = { finisz: [['metaCzolo', 1]], premia: [['premia', 1]], atak: [['motoPrzod', 3], ['motoBok', 2], ['statyw', 1.6], ['przejazd', 1.4], ['motoTyl', 1.2], ['heliBlisko', .3]], wyprzedzenie: [['statyw', 3], ['przejazd', 2.4], ['motoPrzod', 1.6], ['motoTyl', 1.4], ['motoBok', 1]], szeroko: [['statyw', 3], ['motoTyl', 1.4], ['heliBlisko', 1]], styk: [['motoTyl', 2], ['motoPrzod', 2], ['heliBlisko', .6]], gleba: [['statyw', 2], ['motoTyl', 2], ['heliBlisko', 1]] };

export class Powtorka {
  // zapis, realizator, dziennik wyścigu. Co klatkę scena(dt, G) albo osobno: krok(dt), wys.pokaz(stany, dt * tempo), model gracza z `bike`, kamera(kam). Skończone, gdy `koniec`.
  constructor(zapis, dr, rez, dziennik = [], o = {}) { Object.assign(this, { zap: zapis, dr, rez }); this.chwile = zapis.najlepsze(dziennik, o); this.nr = -1; this.koniec = !this.chwile.length || zapis.n < 20; this.stany = []; this.bike = { p: {}, trzesie: 0, otarcie: 0, uniesienie: 0, granP: 1, granT: 1, nogi: 1 }; this.wys = { powtorka: true, wsz: this.stany, ja: null, peloton: { s: -999, v: 0, sek: 999 }, pomocnik: { odpadl: false }, vb: rez.vb, dziennik: [] }; this.dtk = 0; if (!this.koniec) this.graj(0); }
  get chwila() { return this.chwile[this.nr]; } get tempo() { return this.koniec ? 1 : this.chwila.tempo; } get ile() { return this.chwile.length; }
  graj(nr) { if (typeof nr === 'object') nr = this.chwile.indexOf(nr); if (nr >= this.chwile.length) return this.stop(); this.nr = nr; this.t = this.chwila.t0; this.nowa = true; this.wczytaj(); }
  dalej() { this.graj(this.nr + 1); } // pominięcie jednej chwili
  stop() { this.koniec = true; const r = this.rez; r.torDla = null; r.limit = Infinity; r.wcz = 1.9; r.oddaj(); }
  wczytaj() {
    const Z = this.zap, L = this.stany; let n = 0; for (const id of Z.k.keys()) { const o = Z.stan(id, this.t, L[n]); if (o && o.jest) L[n++] = o; } L.length = n; const [i, u] = Z.gdzie(this.t), p = this.wys.peloton; p.s = Z.pel[i * 3] + (Z.pel[i * 3 + 3] - Z.pel[i * 3]) * u; p.v = Z.pel[i * 3 + 1]; p.sek = Z.pel[i * 3 + 2]; const ty = this.wys.ja = L.find(o => o.gracz), b = this.bike; if (!ty) return;
    const { dth, lezyT, strona } = ty; for (const k of ['s', 'off', 'v', 'fi', 'korba', 'kadencja', 'stoi', 'tuck', 'moc', 'glebia', 'oslona', 'przod', 'tyl', 'ster', 'stojka']) b[k] = ty[k]; const q = this.dr.punkt(b.s, b.off, b.p); b.x = q.px; b.y = q.py; b.z = q.pz; b.th = q.th + dth; b.spadek = q.spadek; b.pusto = ty.slaby; b.bomba = 0; b.upadek = lezyT >= 0 ? { t: lezyT, strona, v: b.v, co: Z.k.get('ty').co, zgl: true } : null;
  }
  krok(dt) { if (this.koniec) return this; const d = dt * this.tempo; this.dtk = d; if (!this.nowa) { this.t += d; if (this.t >= this.chwila.t1) this.graj(this.nr + 1); else this.wczytaj(); } return this; }
  kamera(kam) {
    if (this.koniec) return this.ujecie; const r = this.rez, z = this.chwila; if (this.nowa) { this.nowa = false; r.nowy(1 + floor(z.t * 7)); r.kam = kam; r.torDla = k => new TorZapisu(this.zap, k.id, this.t); r.limit = z.t1 - z.t0 + .1; r.wcz = .7; r.stany(this.wys, null); r.powod = z.co; r.tnij(r.znajdz(z.kto) || r.znajdz('ty'), (UJECIA[z.co] || UJECIA.styk).filter(x => x[0] !== 'heliBlisko' || !this.zGory)); r.u.dl = 99; this.zGory ||= r.u.heli; /* z powietrza najwyżej raz */ }
    this.ujecie = r.klatka(this.dtk, this.wys, null, kam); return this.ujecie;
  }
  // wszystko naraz, zamiast kamera(), wys.klatka, kib.klatka i pel.klatka gry: G = { wys, rw, kolarz, kib, pel, kam }
  scena(dt, { wys, rw, kolarz, kib, pel, kam }) {
    this.krok(dt); if (this.koniec) return this; const d = this.dtk, b = this.bike, g = rw.g, u = b.upadek, e = u ? 1 - (1 - min(1, u.t / .55)) ** 2 : 0; wys.pokaz(this.stany, d);
    g.position.set(b.x, b.y, b.z); g.rotation.set(Math.atan(b.spadek) * .95, -b.th - Math.PI / 2, -b.fi - e * (u?.strona || Math.sign(b.fi) || 1) * 1.35); rw.kolo.rotation.x -= b.v / .34 * d; b.relaks = b.wiwat = 0; kolarz.klatka(d, b, false);
    this.kamera(kam); (this.oko ||= kam.position.clone()).set(b.x, b.y + 1.4, b.z); kolarz.widok(kam, this.oko, kam.quaternion, u); kib?.klatka(d, b, kam, this.wys); pel?.klatka(d, this.wys.peloton.s, this.wys.peloton.v, kam); return this;
  }
  klatka(dt, kam) { this.krok(dt); const u = this.kamera(kam); return { stany: this.stany, bike: this.bike, wys: this.wys, chwila: this.chwila, nr: this.nr, ile: this.ile, tempo: this.tempo, ujecie: u, ciecie: !!u?.ciecie, koniec: this.koniec }; }
}
