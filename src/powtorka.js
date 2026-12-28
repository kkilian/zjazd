// Powtórki: zapis jazdy wszystkich kolarzy i odtwarzanie najlepszych chwil z kamer realizatora, w zwolnionym tempie.
// W aktach z peletonem tłum zapisuje się osobno i oszczędnie: 5 razy na sekundę po 4 bajty na kolarza, czyli ok. 1 MB na cały podjazd.
// Kamera też jedzie w zwolnionym tempie, bo tak wygląda materiał nagrany przez operatora i puszczony wolniej.
const { min, max, abs, floor, ceil, hypot, sin, cos, tan, atan, atan2 } = Math, clamp = (v, a, b) => min(b, max(a, v)), ID = r => r.gracz ? 'ty' : r.id;
const POLA = ['s', 'off', 'v', 'fi', 'korba', 'kadencja', 'stoi', 'tuck', 'moc', 'glebia', 'oslona', 'przod', 'tyl', 'ster', 'dth', 'lezyT', 'strona', 'flagi'], K = POLA.length, NR = Object.fromEntries(POLA.map((p, i) => [p, i])), CO_ILE = 1 / 15, CO_TLUM = 1 / 5, DS = 1 / 32, DO = .03;

export class Zapis {
  constructor(dr) { this.dr = dr; this.nowy(); }
  nowy() { this.tl = null; this.n = 0; this.czas = new Float32Array(1024); this.pel = new Float32Array(3072); this.sam = new Uint8Array(1024); this.k = new Map(); }
  // co klatkę, także chwilę za metą; `sam`: czy numer 73 prowadzi teraz gracz. Zegarem jest zegar wyścigu.
  probka(t, wys, bike, sam = true) {
    t = wys.czas ?? t; if (this.n && t < this.czas[this.n - 1] - .5) this.nowy(); if (this.n && t < this.czas[this.n - 1] + (wys.tlum ? 2 : 1) * CO_ILE - .004) return; if (wys.tlum) this.probkaTlumu(t, wys); const n = this.n; if (n === this.czas.length) { const w = (a, N) => { const b = new a.constructor(N); b.set(a); return b; }; this.czas = w(this.czas, n * 2); this.pel = w(this.pel, n * 6); this.sam = w(this.sam, n * 2); }
    this.czas[n] = t; this.sam[n] = +sam; const P = wys.peloton; this.pel[n * 3] = P?.s ?? -999; this.pel[n * 3 + 1] = P?.v || 0; this.pel[n * 3 + 2] = P?.sek ?? 999;
    for (const r of wys.wsz) {
      let q = this.k.get(ID(r)); if (!q) this.k.set(ID(r), q = { id: ID(r), gracz: !!r.gracz, pomocnik: !!r.pomocnik, b: new Float32Array(1024 * K) }); if (q.b.length < (n + 1) * K) { const b = new Float32Array(max(q.b.length * 2, (n + 1) * K)); b.set(q.b); q.b = b; }
      const o = r.gracz && bike ? bike : r, b = q.b, i = n * K, u = r.gracz && bike?.upadek; for (let k = 0; k < 14; k++) b[i + k] = +o[POLA[k]] || 0; if (r.gracz && bike) { const d = bike.th - this.dr.wez(bike.s, this.q ||= {}).th; b[i + NR.dth] = Math.atan2(Math.sin(d), Math.cos(d)); } else b[i + NR.dth] = 0;
      b[i + NR.lezyT] = u ? u.t : -1; b[i + NR.strona] = u ? u.strona || 0 : 0; if (u) q.co = u.co; b[i + NR.flagi] = 1 * !!(r.atak) + 2 * !!(o.stojka) + 4 * !!(r.slaby || r.gracz && (bike?.pusto || bike?.bomba > 0)) + 8 * !(r.pomocnik && wys.pomocnik?.odpadl);
    }
    this.n++;
  }
  // metr trasy co 3 cm (Uint16, do 2 km), miejsce w poprzek co 3 cm, kto wstał z siodła i w jakim jest stanie; koło i korby odtwarzają się z drogi
  probkaTlumu(t, wys) {
    const q = wys.tlum, m = q.n; let Z = this.tl; if (!Z || Z.m !== m) Z = this.tl = { m, n: 0, czas: new Float32Array(512), s: new Uint16Array(512 * m), o: new Int8Array(512 * m), f: new Uint8Array(512 * m), druz: q.druz?.slice(), nr: q.nr?.slice(), gr: q.gr?.slice() }; if (Z.n && t < Z.czas[Z.n - 1] + CO_TLUM - .004) return; if (Z.n === Z.czas.length) for (const [k, w] of [['czas', 1], ['s', m], ['o', m], ['f', m]]) { const b = new Z[k].constructor(Z.n * 2 * w); b.set(Z[k]); Z[k] = b; }
    const a = Z.n * m; Z.czas[Z.n++] = t; for (let i = 0; i < m; i++) { Z.s[a + i] = clamp(Math.round(q.s[i] / DS), 0, 65535); Z.o[a + i] = clamp(Math.round(q.off[i] / DO), -127, 127); Z.f[a + i] = (q.stoi[i] > .5) + 2 * ((q.stan?.[i] || 0) & 3); }
  }
  // tablice tłumu w chwili t, w tej samej postaci co `wys.tlum`
  tlum(t, o = null) {
    const Z = this.tl; if (!Z || Z.n < 2) return null; const m = Z.m; if (o?.n !== m) { o = { n: m, druz: Z.druz, nr: Z.nr, gr: Z.gr }; for (const k of ['s', 'off', 'v', 'fi', 'korba', 'kad', 'stoi', 'moc']) o[k] = new Float32Array(m); o.stan = new Int16Array(m); }
    let a = 0, b = Z.n - 2; while (a < b) { const c = a + b + 1 >> 1; if (Z.czas[c] <= t) a = c; else b = c - 1; } const h = Z.czas[a + 1] - Z.czas[a] || 1, u = clamp((t - Z.czas[a]) / h, 0, 1), A = max(0, a - 1) * m, B = a * m, C = B + m, D = min(Z.n - 1, a + 2) * m, u2 = u * u, u3 = u2 * u, q = this.q ||= {};
    for (let i = 0; i < m; i++) { const p0 = Z.s[A + i], p1 = Z.s[B + i], p2 = Z.s[C + i], p3 = Z.s[D + i], s = (p1 + .5 * ((p2 - p0) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u2 + (3 * p1 - p0 - 3 * p2 + p3) * u3)) * DS, v = max(0, p2 - p1) * DS / h, st = Z.f[B + i] & 1, st2 = Z.f[C + i] & 1; o.s[i] = s; o.off[i] = (Z.o[B + i] + (Z.o[C + i] - Z.o[B + i]) * u) * DO; o.v[i] = v; const k = this.dr.wez(clamp(s, 1, this.dr.n - 3), q).k; o.fi[i] = Math.atan(v * v * k / 9.81) * .9; o.stoi[i] = st + (st2 - st) * u; o.korba[i] = s * 1.7 + i * 2.4; o.kad[i] = v * 16; o.moc[i] = 330 + 60 * o.stoi[i]; o.stan[i] = Z.f[B + i] >> 1; } return o;
  }
  get pamiec() { let b = this.czas.byteLength + this.pel.byteLength; for (const q of this.k.values()) b += q.b.byteLength; const Z = this.tl; return b + (Z ? Z.czas.byteLength + Z.s.byteLength + Z.o.byteLength + Z.f.byteLength : 0); }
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
    const T = !!this.tl, W = T ? { gleba: 7.5, atak: 6.5, doskok: 5, miejsce: 4.6, kontra: 4, zwezenie: 4, odcieci: 5, zlapani: 5, wyprzedzenie: 3, odpada: 2, puscil: 2.4 } : { gleba: 7.5, atak: 6.5, premia: 6, wyprzedzenie: 5.5, szeroko: 5, styk: 4.6, kontra: 4, doskok: 3, odpada: 2 }, L = [], ma = t => t > this.od + 1.2 && t < this.do - .6;
    for (const z of dziennik.length ? dziennik : this.zeStanow()) { let w = W[z.co]; if (!w || !ma(z.t)) continue; const ty = z.kto === 'ty', sam = this.sam[this.gdzie(z.t)[0]]; w += ty ? 3.2 : z.komu === 'ty' ? .8 : 0; if (T && z.co === 'miejsce' && z.komu === 'dol') w -= 3; if (sam) w += 1.6; if (z.co === 'premia') w += z.ile === 1 ? 2 : ty ? 0 : -4; if (z.co === 'wyprzedzenie' && z.s > meta - 600) w += 1.5; L.push({ co: z.co, kto: z.kto, komu: z.komu || null, t: z.t, w }); }
    const tM = this.kiedy('ty', meta) ?? this.do - .5, wyn = T ? [] : [{ co: 'finisz', kto: 'ty', komu: null, t: tM, w: 99 }]; L.sort((a, b) => b.w - a.w || a.t - b.t); for (const z of L) { if (wyn.length >= ile) break; if (wyn.some(x => abs(x.t - z.t) < 9) || wyn.filter(x => x.co === z.co).length > (z.co === 'gleba' || z.co === 'premia' ? 0 : 1)) continue; wyn.push(z); } wyn.sort((a, b) => a.t - b.t);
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

const UJECIA_T = { atak: [['tyTele', 3], ['tyStatyw', 3], ['heliTlumu', 1.4]], gleba: [['heliTlumu', 3], ['tyTele', 1]], odcieci: [['dziuraHeli', 3], ['heliTlumu', 2]], puscil: [['puszcza', 3], ['heliTlumu', 1]], odpada: [['puszcza', 3], ['heliTlumu', 1]], zwezenie: [['pociag', 3], ['przelot', 2]], zlapani: [['pociag', 3], ['waz', 2]], inne: [['tyStatyw', 3], ['tyTele', 2.4], ['heliTlumu', 1.6]] };

export class Powtorka {
  // zapis, realizator, dziennik wyścigu. Co klatkę scena(dt, G) albo osobno: krok(dt), wys.pokaz(stany, dt * tempo), model gracza z `bike`, kamera(kam). Skończone, gdy `koniec`.
  constructor(zapis, dr, rez, dziennik = [], o = {}) { Object.assign(this, { zap: zapis, dr, rez }); this.chwile = zapis.najlepsze(dziennik, o); this.nr = -1; this.koniec = !this.chwile.length || zapis.n < 20; this.stany = []; this.bike = { p: {}, trzesie: 0, otarcie: 0, uniesienie: 0, granP: 1, granT: 1, nogi: 1 }; this.wys = { powtorka: true, wsz: this.stany, ja: null, peloton: { s: -999, v: 0, sek: 999 }, pomocnik: { odpadl: false }, vb: rez.vb, dziennik: [] }; this.dtk = 0; if (!this.koniec) this.graj(0); }
  get chwila() { return this.chwile[this.nr]; } get tempo() { return this.koniec ? 1 : this.chwila.tempo; } get ile() { return this.chwile.length; }
  graj(nr) { if (typeof nr === 'object') nr = this.chwile.indexOf(nr); if (nr >= this.chwile.length) return this.stop(); this.nr = nr; this.t = this.chwila.t0; this.nowa = true; this.wczytaj(); }
  dalej() { this.graj(this.nr + 1); } // pominięcie jednej chwili
  stop() { this.koniec = true; const r = this.rez; r.torDla = r.skad = null; r.limit = Infinity; r.wcz = 1.9; r.oddaj(); }
  wczytaj() {
    const Z = this.zap, L = this.stany; let n = 0; for (const id of Z.k.keys()) { const o = Z.stan(id, this.t, L[n]); if (o && o.jest) L[n++] = o; } L.length = n; if (Z.tl) { this.wys.tlum = Z.tlum(this.t, this.wys.tlum); this.wys.grupy = []; } const [i, u] = Z.gdzie(this.t), p = this.wys.peloton; p.s = Z.pel[i * 3] + (Z.pel[i * 3 + 3] - Z.pel[i * 3]) * u; p.v = Z.pel[i * 3 + 1]; p.sek = Z.pel[i * 3 + 2]; const ty = this.wys.ja = L.find(o => o.gracz), b = this.bike; if (!ty) return;
    const { dth, lezyT, strona } = ty; for (const k of ['s', 'off', 'v', 'fi', 'korba', 'kadencja', 'stoi', 'tuck', 'moc', 'glebia', 'oslona', 'przod', 'tyl', 'ster', 'stojka']) b[k] = ty[k]; const q = this.dr.punkt(b.s, b.off, b.p); b.x = q.px; b.y = q.py; b.z = q.pz; b.th = q.th + dth; b.spadek = q.spadek; b.pusto = ty.slaby; b.bomba = 0; b.upadek = lezyT >= 0 ? { t: lezyT, strona, v: b.v, co: Z.k.get('ty').co, zgl: true } : null;
  }
  krok(dt) { if (this.koniec) return this; const d = dt * this.tempo; this.dtk = d; if (!this.nowa) { this.t += d; if (this.t >= this.chwila.t1) this.graj(this.nr + 1); else this.wczytaj(); } return this; }
  kamera(kam) {
    if (this.koniec) return this.ujecie; const r = this.rez, z = this.chwila; if (this.nowa) { this.nowa = false; r.nowy(1 + floor(z.t * 7)); r.kam = kam; r.torDla = k => this.zap.k.has(k.id) ? new TorZapisu(this.zap, k.id, this.t) : null; r.limit = z.t1 - z.t0 + .1; r.wcz = .7; r.skad = this.wys.tlum ? this.skad() : null; r.stany(this.wys, null); r.powod = z.co; if (this.wys.tlum) r.tnij((z.co === 'zlapani' || z.co === 'zwezenie' ? r.gro.gdzie(r.znajdz('ty').s) : typeof z.kto === 'string' && r.znajdz(z.kto)) || r.znajdz('ty'), UJECIA_T[z.co] || UJECIA_T.inne); else r.tnij(r.znajdz(z.kto) || r.znajdz('ty'), (UJECIA[z.co] || UJECIA.styk).filter(x => x[0] !== 'heliBlisko' || !this.zGory)); r.u.dl = 99; this.zGory ||= r.u.heli; /* z powietrza najwyżej raz */ }
    this.ujecie = r.klatka(this.dtk, this.wys, null, kam); return this.ujecie;
  }
  // wszystko naraz, zamiast kamera(), wys.klatka, kib.klatka i pel.klatka gry: G = { wys, rw, kolarz, kib, pel, kam }
  scena(dt, { wys, rw, kolarz, kib, pel, kam }) {
    this.krok(dt); if (this.koniec) return this; const d = this.dtk, b = this.bike, g = rw.g, u = b.upadek, e = u ? 1 - (1 - min(1, u.t / .55)) ** 2 : 0; wys.pokaz(this.stany, d);
    g.position.set(b.x, b.y, b.z); g.rotation.set(Math.atan(b.spadek) * .95, -b.th - Math.PI / 2, -b.fi - e * (u?.strona || Math.sign(b.fi) || 1) * 1.35); rw.kolo.rotation.x -= b.v / .34 * d; b.relaks = b.wiwat = 0; kolarz.klatka(d, b, false);
    this.kamera(kam); (this.oko ||= kam.position.clone()).set(b.x, b.y + 1.4, b.z); kolarz.widok(kam, this.oko, kam.quaternion, u); kib?.klatka(d, b, kam, this.wys); if (this.wys.tlum) pel?.klatka(d, this.wys.tlum, this.wys, kam); else pel?.klatka(d, this.wys.peloton.s, this.wys.peloton.v, kam); return this;
  }
  // gdzie naprawdę będzie każdy z tłumu za t sekund: kamera nie wjedzie w nikogo, kogo zna z zapisu
  skad() { const Z = this.zap, P = [], m = Z.tl.m, o = {}; for (let t = 0; t < 16; t++) { const q = Z.tlum(min(this.t + t, Z.do)); P.push(q); } return (i, t) => i < m ? { s: P[t].s[i], off: P[t].off[i] } : Z.stan(this.stany[i - m]?.id, min(this.t + t, Z.do), o); }
  klatka(dt, kam) { this.krok(dt); const u = this.kamera(kam); return { stany: this.stany, bike: this.bike, wys: this.wys, chwila: this.chwila, nr: this.nr, ile: this.ile, tempo: this.tempo, ujecie: u, ciecie: !!u?.ciecie, koniec: this.koniec }; }
}

// ---------- zdjęcie z aktu, który się właśnie kończy ----------
// Akty 1 i 2 znikają z pamięci razem ze swoją górą, więc zamiast powtórki zostaje po nich jedno zdjęcie i jedno zdanie na końcowej tablicy.
// Wołać raz, zanim ruszy pożegnanie, w jednej klatce: G jak w Powtorka.scena plus { R, scena, swiatlo(kam) }. Kosztuje jedną dodatkową klatkę obrazu. Zwraca { obraz: canvas, co, s, t, zdanie } albo null.
// Kadr nie pochodzi z transmisji: fotograf próbuje na sucho ok. 80 miejsc na chwilę i zatrzymuje się na pierwszej chwili, w której widać całego kolarza z rowerem, a podpis się zgadza.
export function zdjecie(zap, dr, rez, dziennik, G, { szer = 960, wys = 540 } = {}) {
  if (!zap || zap.n < 20) return null; const L = dziennik || [], P = new Powtorka(zap, dr, rez, L), { R, scena, kam } = G, stare = [kam.position.clone(), kam.quaternion.clone(), kam.fov, kam.near]; let wyn = null, naj = null; const t0 = performance.now(); let tP = t0;
  if (!P.koniec) for (const c of [...P.chwile].sort((a, b) => b.w - a.w).slice(0, 3)) {
    const z = L.find(x => abs(x.t - c.t) < .01 && x.co === c.co) || {}; let k = null; for (const d of c.co === 'atak' ? [1.1, 1.9, .5] : [.3, 1, -.5]) { P.graj(c); P.t = clamp(c.t + d, c.t0, c.t1); P.wczytaj(); const x = fotograf(P, c, rez), y = x?.pasuje || c.kto === 'ty' ? x : fotograf(P, { ...c, kto: 'ty' }, rez, true) || x; /* podpis nie pasuje: lepsza 73 ze zwykłym zdaniem niż ktoś obcy */ if (y && (!k || y.j > k.j)) k = y; if (k?.caly && k.pasuje) break; }
    if (k) { k.c = c; k.wpis = z; if (!naj || (k.caly && k.pasuje) || (!naj.caly && (k.caly || k.j > naj.j))) naj = k; if (naj.caly && naj.pasuje) break; }
  }
  tP = performance.now(); if (naj) {
    const { c, wpis: z } = naj; P.graj(c); P.t = naj.t; P.wczytaj(); P.kamera = K => { const e = R.domElement, wyc = min(1, e.width * wys / szer / e.height); K.position.set(naj.x, naj.y, naj.z); K.up.set(0, 1, 0); K.lookAt(naj.cx, naj.cy, naj.cz); K.fov = 2 * atan(tan(naj.f / 2) / wyc) * 180 / Math.PI; K.near = .15; K.updateProjectionMatrix(); K.updateMatrixWorld(); rez.cel?.set(naj.cx, naj.cy, naj.cz); };
    P.scena(0, G); G.swiatlo?.(kam); if (G.post) { const sila = G.post.sila; G.post.sila = 0; G.post.rysuj(R, scena, kam, P.bike, false); G.post.sila = sila; } else R.render(scena, kam); // przez tę samą obróbkę co zwykła klatka, inaczej zdjęcie wychodzi ciemne
    const e = R.domElement, k = document.createElement('canvas'), r = max(szer / e.width, wys / e.height), a = szer / r, b = wys / r; k.width = szer; k.height = wys; k.getContext('2d').drawImage(e, (e.width - a) / 2, (e.height - b) / 2, a, b, 0, 0, szer, wys); const gd = gdzie_(dr.meta - (z.s ?? naj.s));
    wyn = { obraz: k, co: c.co, s: naj.s, t: c.t, kadr: naj, ms: [tP - t0, performance.now() - t0], zdanie: naj.pasuje && ZDANIE[c.co]?.(z, dr.meta - (z.s ?? naj.s)) || (naj.obok ? naj.ile ? `W grupie ${gd}.` : `${gd[0].toUpperCase() + gd.slice(1)}.` : `Samotnie ${gd}.`) };
  }
  P.stop(); kam.position.copy(stare[0]); kam.quaternion.copy(stare[1]); kam.fov = stare[2]; kam.near = stare[3]; kam.updateProjectionMatrix(); kam.updateMatrixWorld(); return wyn;
}
// co musi być widać, żeby podpis nie kłamał: `ile` innych w kadrze, `przed` ktoś odjeżdża bohaterowi
const WYMAGA = { puscil: k => k.przed, doskok: k => k.ile > 1, odpada: k => k.ile > 1, odcieci: k => k.ile > 1, zlapani: k => k.ile > 2, zwezenie: k => k.ile > 1, wyprzedzenie: k => k.ile > 0, kontra: k => k.ile > 0 };
// Bohater zajmuje 45% wysokości zdjęcia, a tablica przycina je do środkowego pasa (od 20 do 86% wysokości), więc głowa i koła zostają w nim z zapasem.
const WZROST = 1.66, KADR = WZROST / .45;
function fotograf(P, c, rez, zwykle = false) {
  const { dr } = P, Z = rez.Z, T = P.wys.tlum, nr = typeof c.kto === 'string' && /^k\d+$/.test(c.kto) ? +c.kto.slice(1) : -1, ty = P.stany.find(o => o.gracz), ja = nr >= 0 && T && nr < T.n ? { s: T.s[nr], off: T.off[nr] } : P.stany.find(o => o.id === c.kto) || ty; if (!ja) return null;
  const s0 = ja.s, B = dr.punkt(clamp(s0, 1, dr.n - 3), ja.off, {}), hw = dr.wez(clamp(s0, 1, dr.n - 3), {}).hw, ux = cos(B.th), uz = sin(B.th), lezy = ja.lezyT >= 0, IN = [], q = {};
  const dodaj = (s, off) => { if (abs(s - s0) > 55) return; dr.punkt(clamp(s, 1, dr.n - 3), off, q); IN.push({ x: q.px, y: q.py, z: q.pz, c: cos(q.th), s: sin(q.th), ds: s - s0 }); }; if (T) for (let i = 0; i < T.n; i++) if (i !== nr) dodaj(T.s[i], T.off[i]); for (const o of P.stany) if (o !== ja) dodaj(o.s, o.off); const obok = IN.filter(o => abs(o.ds) < 25).length, zderzak = IN.some(o => o.ds > .6 && o.ds < 5); /* ktoś tuż przed nim, więc żadnej dziury nie widać */
  // głowa, biodra, dłonie, przednie i tylne koło
  const pkt = (lezy ? [[.6, .35], [0, .35], [.3, .4], [.5, .3], [-.5, .3]] : [[.12, 1.56], [-.22, .98], [.4, .98], [.52, .3], [-.5, .3]]).map(([l, h]) => ({ x: B.px + ux * l, y: B.py + l * (B.spadek || 0) + h, z: B.pz + uz * l })), cy = B.py + (lezy ? .5 : .84), KI = (rez.kib?.L || []).filter(p => (p.x - B.px) ** 2 + (p.z - B.pz) ** 2 < 900), murki = [...(rez.T?.j.mury || []).map(([st, a, b, d0 = 0, d1 = d0]) => [st, a, b, .82 + (d0 + d1) / 2, 1]), ...Z.plotki.map(([st, a, b, d]) => [st, a, b, d, 1.12])].filter(m => m[1] < s0 + 25 && m[2] > s0 - 12);
  const zaMurkiem = (sc, oc, y, p) => { for (const [st, a, b, d, h] of murki) { const o = st * (hw + d); if ((oc - o) * st <= 0) continue; const w = (oc - o) / (oc - ja.off), s = sc + (s0 - sc) * w; if (s < a - 1 || s > b + 1) continue; dr.wez(clamp(s, 1, dr.n - 3), q); if (y + (p.y - y) * w < q.y + h + .06) return true; } return false; };
  const zaKims = (x, y, z, p) => { const dx = p.x - x, dz = p.z - z, l2 = dx * dx + dz * dz; for (const o of IN) { const w = ((o.x - x) * dx + (o.z - z) * dz) / l2; if (w <= .02 || w >= 1) continue; const ex = x + dx * w - o.x, ez = z + dz * w - o.z, l = abs(ex * o.c + ez * o.s), b = abs(ez * o.c - ex * o.s), h = y + (p.y - y) * w - o.y; if (h < 1.75 && b < .36 && l < (h < 1.05 ? .95 : .5)) return true; } return false; };
  // widz przy samej krawędzi zasłania kolarza metr przed nim (`ludzie` realizatora ostatnie 80 cm pomija), a krzaki poniżej pasa mapa koron ledwie zna
  const zaLudzmi = (x, y, z, p) => { const dx = p.x - x, dz = p.z - z, l2 = dx * dx + dz * dz, l = Math.sqrt(l2); for (const o of KI) { const w = ((o.x - x) * dx + (o.z - z) * dz) / l2; if (w > 0 && w * l < l - .15 && abs((o.x - x) * dz - (o.z - z) * dx) / l < .42 && y + (p.y - y) * w < o.y + 1.85 * (o.skala || 1)) return true; } return false; };
  const KR = [], DR = rez.T?.d?.drzewa; if (DR instanceof Float32Array) for (let i = 0; i < DR.length; i += 4) { const x = DR[i], z = DR[i + 1], h = DR[i + 2]; if (abs(x - B.px) < 26 && abs(z - B.pz) < 26 && (h < 4 && DR[i + 3] === 2 || DR[i + 3] > 2)) KR.push({ x, z, y: rez.T.wys(x, z) + h * .95, r: h * .52 }); }
  const zaKrzakiem = (x, y, z, p) => { const dx = p.x - x, dz = p.z - z, l2 = dx * dx + dz * dz; for (const o of KR) { const w = clamp(((o.x - x) * dx + (o.z - z) * dz) / l2, 0, 1); if (hypot(x + dx * w - o.x, z + dz * w - o.z) < o.r && y + (p.y - y) * w < o.y) return true; } return false; };
  const MIEJSCA = []; for (const D of [8, 11, 15, 20, 5.5]) for (const o of [.5, -.5, .9, -.9, 0]) for (const h of [1.5, 2.3, 1.05]) MIEJSCA.push([D, o * (hw - .3), h, .25 * (abs(o) > .3) - (h > 2 ? .05 : 0)]); for (const D of [4, 8, 1.5, 12]) for (const st of [1, -1]) for (const o of [1.7, 3.2]) for (const h of [1.6, 2.4, 3.2]) MIEJSCA.push([D, st * (hw + o), h, .15 - (h > 3 ? .1 : 0)]); for (const D of [-6.5, -9]) for (const o of [.5, -.5, 0]) for (const h of [1.9, 2.6]) MIEJSCA.push([D, o * (hw - .3), h, c.co === 'puscil' || c.co === 'doskok' ? .2 : -1.6]);
  let naj = null; for (const [D, off, h, bon] of MIEJSCA) {
    const sc = s0 + D; if (sc < 2 || sc > dr.n - 4) continue; const m = dr.punkt(sc, off, q), x = m.px, z = m.pz, poza = abs(off) > hw, gr = Z.gora(x, z), y = max(m.py, poza ? min(gr, m.py + 2) : m.py) + h; if (y < gr + .4 || Z.wDrzewie(x, y, z) || Z.blisko(KI, x, y, z, 1) || IN.some(o => hypot(o.x - x, o.z - z) < 1.5) || rez.wPlotku({ x, y, z }, sc)) continue;
    const dx = B.px - x, dy = cy - y, dz = B.pz - z, d = hypot(dx, dy, dz), a = atan2(dz, dx), b = atan2(dy, hypot(dx, dz)), f = 2 * atan(KADR / 2 / d), tv = tan(f / 2), th = tv * 16 / 9; let wid = 0; if (rez.wDymie?.(x, y, z, B.px, cy, B.pz)) continue;
    for (const p of pkt) { const l = hypot(p.x - x, p.y - y, p.z - z); if (Z.czysto(x, y, z, p.x, p.y, p.z, poza ? 1.6 : .9) && !(Z.kor && Z.liscie(x, y, z, p.x - x, p.y - y, p.z - z, l) > .6) && !zaLudzmi(x, y, z, p) && !zaKrzakiem(x, y, z, p) && !zaMurkiem(sc, off, y, p) && !zaKims(x, y, z, p)) wid++; }
    if (naj && wid + 1.5 < naj.wid) continue; const pn = Z.pnie?.(x, z, a, atan(th), max(1, d - .8)) || 0; let ile = 0, przed = false, tuz = 0, plecy = 0; for (const p of KI) { const ex = p.x - x, ez = p.z - z, w = hypot(ex, ez); if (w < min(d * .75, 9) && abs(atan2(sin(atan2(ez, ex) - a), cos(atan2(ez, ex) - a))) < atan(th) * .9 && y - p.y < 1.9 + w * (tan(f / 2) * .6 - tan(b))) plecy++; } for (const o of IN) { const ex = o.x - x, ez = o.z - z, w = hypot(ex, ez), k = atan2(ez, ex) - a, kk = abs(atan2(sin(k), cos(k))); if (kk > atan(th)) continue; if (w < d * .7) { tuz++; continue; } if (w > 45 || abs(tan(atan2(o.y + .9 - y, w) - b)) > tv * .62) continue; ile++; if (o.ds > 5 && o.ds < 30) przed = true; }
    const k = { wid, ile, przed, obok, caly: wid === pkt.length && pn < .12 && tuz < 2, x, y, z, cx: B.px, cy, cz: B.pz, f, d, D, s: s0, t: P.t, kto: c.kto }; k.pasuje = !zwykle && (!WYMAGA[c.co] || WYMAGA[c.co](k)) && !(c.co === 'puscil' && zderzak); k.j = wid * .7 + (k.caly ? 2 : 0) + (k.pasuje ? .7 : 0) + min(ile, 6) * .1 + (rez.wSloncu(a + Math.PI) - 1) * 1.3 + bon - min(1.5, pn * 3) - tuz * .7 - min(plecy, 3) * .45 - (Z.naPierwszym(KI, { x, z }, a, atan(th) * .8) ? .5 : 0); if (!naj || k.j > naj.j) naj = k;
  }
  return naj;
}
const m_ = x => x > 950 ? `${(x / 1000).toFixed(1).replace('.', ',')} km` : `${Math.round(x / 50) * 50} m`;
const gdzie_ = d => d < 75 ? 'na samej przełęczy' : `${m_(d)} przed przełęczą`;
const ZDANIE = { atak: (z, d) => `Atak ${gdzie_(d)}.`, doskok: () => 'Doskok do grupy.', gleba: (z, d) => `Kraksa ${gdzie_(d)}.`, miejsce: z => z.ile ? `${z.komu === 'dol' ? 'Spadek' : 'Awans'} na ${z.ile}. miejsce.` : '', zwezenie: z => z.ile ? `Zwężenie na ${z.ile}. miejscu.` : '', odcieci: (z, d) => `Pęknięta grupa ${gdzie_(d)}.`, zlapani: () => 'Ucieczka złapana.', wyprzedzenie: () => 'Awans w grupie.', odpada: () => 'Kolejni zostają z tyłu.', puscil: () => 'Ktoś puszcza koło, dziura do zaspawania.', kontra: () => 'Odpowiedź na atak.' };
