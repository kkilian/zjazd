// Akty 1 i 2: cały peleton pod górę. Tłum bez nazwisk, nazwani i gracz jadą w jednym modelu, z tymi samymi prawami:
// moc na kilogram, nogi, które się kończą, i miejsce na drodze, którego brakuje. Bez grafiki, więc działa w samym Node.
// Interfejs jak w Wyscig; doszły `tlum`, `grupy`, `pozycja`, `wGrupieGracza`, `decyzja`.
import { G, wTlumie, obroty, swiezy } from './fizyka.js';
import { Wyscig } from './wyscig.js';
import { DRUZYNY } from './obsada.js';
import { KOMUNIKATY, KOMUNIKATY2 } from './radio-teksty.js';
import { RADIO } from './radio.js'; import { RADIO2 } from './glosy2.js';
const { min, max, abs, floor, round, sin, sign, atan } = Math, clamp = (v, a, b) => min(b, max(a, v)), mix = (a, b, f) => a + (b - a) * f;
const MYSL = 1 / 30, PI2 = Math.PI * 2;
export const KOLEDZY = [
  { id: 'ekipa1', nazwa: 'Zorman', nr: 75, kraj: 'SLO', druzyna: 'Traguardo', typ: 'goral', kolor: 0xf6f3ea, pomocnik: true },
  { id: 'ekipa2', nazwa: 'Galvani', nr: 72, kraj: 'ITA', druzyna: 'Traguardo', typ: 'wszechstronny', kolor: 0xf6f3ea, pomocnik: true },
], UCIEKINIERZY = [
  { id: 'uciek1', nazwa: 'Marsac', nr: 193, kraj: 'FRA', druzyna: 'Grand Large', typ: 'wszechstronny', kolor: 0x6d1a36, uciekinier: true },
  { id: 'uciek2', nazwa: 'Havlik', nr: 136, kraj: 'CZE', druzyna: 'Kaiserbach', typ: 'zjazdowiec', kolor: 0xf4f1e8, uciekinier: true },
  { id: 'uciek3', nazwa: 'Corrigan', nr: 172, kraj: 'AUS', druzyna: 'Redgum', typ: 'goral', kolor: 0xf47a16, uciekinier: true },
];
// Moc wszędzie w W na kilogram całości (kolarz z rowerem); na kilogram samego kolarza to ok. 13% więcej.
export const NP = {
  gavia: {
    ile: 138, telefon: 78, klasa: { goral: .802, wszechstronny: .836, zjazdowiec: .872 }, // jaką część progu z finału daje się dziś jechać: przed nimi jeszcze 150 km
    rywale: { goral: .875, wszechstronny: .91, zjazdowiec: .957 }, odpocz: 1.5,
    tempo: 4.58, walka: 4.45, rampa: 4.92, oddech: 4.32, koniec: 4.95, // peleton ok. 5 W/kg
    mocni: 5.13, slabi: 4.0, rozrzut: .15, zapas: [24, 40], miejsce: [34, 62],
  },
  mortirolo: {
    ile: 25, telefon: 25, klasa: { goral: .893, wszechstronny: .932, zjazdowiec: .972 },
    rywale: { goral: .985, wszechstronny: 1.015, zjazdowiec: 1.055 }, odpocz: 1.05,
    tempo: 5.24, rampa: 5.6, oddech: 5.02, koniec: 5.62, // pociąg faworyta 5,7 do 6,2 W/kg
    mocni: 5.55, slabi: 5.04, rozrzut: .1, zapas: [22, 34], miejsce: [10, 18],
  },
};
// role: 0 zwykły, 1 pociąg, 2 skok, 3 w ucieczce, 4 kolega gracza, 5 ciągnie gracza, 6 dochodzi do kogoś, 7 swoje tempo przed grupą, 8 z drużyną bokiem do przodu
const ZWYKLY = 0, POCIAG = 1, SKOK = 2, ODJAZD = 3, KOLEGA = 4, CIAGNIE = 5, GONI = 6, SOLO = 7, MARSZ = 8;
const F32 = ['bl', 's', 'off', 'v', 'vf', 'fi', 'korba', 'kad', 'stoi', 'moc', 'cp', 'nog', 'zap', 'odst', 'zak', 'faza', 'dec', 'cel', 'rk', 'tst', 'osl', 'nac', 'atk', 'atM', 'kol', 'czo', 'wst', 'pw'], I16 = ['druz', 'nr', 'stan', 'gr', 'rola', 'za', 'poz'];
const TEKSTY = { ...KOMUNIKATY, ...KOMUNIKATY2 }, NAGRANIA = { ...RADIO, ...RADIO2 };
const kopia = o => o === null || typeof o !== 'object' ? o : Array.isArray(o) ? o.map(kopia) : Object.fromEntries(Object.entries(o).map(([k, v]) => [k, kopia(v)]));

export class Peleton extends Wyscig {
  constructor(dr, scena, o = {}) {
    super(dr, scena, o); this.peletonowy = true; this.opcje.akt = o.akt || (o.id === 'mortirolo' ? 'mortirolo' : 'gavia'); this.N = NP[this.opcje.akt]; this.akt = this.opcje.akt === 'mortirolo' ? 2 : 1; this.wasko0 = o.wasko || null;
    const nowy = r => this.kolarz(r, r.typ, scena, o.zrob); this.ek = KOLEDZY.map(nowy); this.uc = UCIEKINIERZY.map(nowy); this.im = [...this.ry, this.w, ...this.ek, ...this.uc]; this.jada = [this.ja, ...this.ry]; this.wsz = [this.ja, ...this.im];
    const n = this.n = o.telefon ? this.N.telefon : this.N.ile, J = this.J = n + this.im.length, ile = J + 1; this.im.forEach((r, i) => { r.i = n + i; }); this.A = {}; for (const k of F32) this.A[k] = new Float32Array(ile); for (const k of I16) this.A[k] = new Int16Array(ile);
    this.ord = Array.from({ length: ile }, (_, i) => i); this.tlum = { n }; for (const k of ['s', 'off', 'v', 'fi', 'korba', 'kad', 'stoi', 'moc', 'druz', 'nr', 'stan', 'gr']) this.tlum[k] = this.A[k].subarray(0, n); this.ilu = ile;
    this.czoT = new Float32Array(dr.n); this.nb = new Int16Array(40); this.szer = new Float32Array(dr.n); this.brak = new Set(); this.zaloga(); this.nowy(4, null);
  }
  get teksty() { return TEKSTY; }
  get nagrania() { return NAGRANIA; }
  imie(i) { return i === this.J ? this.ja : i >= this.n ? this.im[i - this.n] : null; }
  druzyna(i) { return DRUZYNY[this.A.druz[i]]?.nazwa || ''; }
  idK(i) { return i === this.J ? 'ty' : i >= this.n ? this.im[i - this.n].id : 'k' + i; } // bez nazwiska: k17 to indeks 17 w tablicach tłumu
  // drużyny i numery: raz na zawsze, żeby z bliska zawsze jechali ci sami
  zaloga() {
    const A = this.A, ile = {}, zaj = new Set(this.wsz.map(r => r.nr)); for (const r of [this.ja, ...this.im]) { const i = r.gracz ? this.J : r.i, d = floor((r.nr - 1) / 10); A.druz[i] = d; A.nr[i] = r.nr; ile[d] = (ile[d] || 0) + 1; }
    const kol = this.akt === 1 ? DRUZYNY.map((_, i) => i) : [1, 2, 8, 1, 2, 8, 1, 2, 8, 5, 3, 11, 3, 4, 12, 20, 14, 18, 16, 10, 9, 0, 15, 21, 11], cel = this.akt === 1 ? Math.ceil(this.ilu / 22) : 9; let q = 0; // na Mortirolo zostali ludzie z drużyn, które walczą o etap
    for (let i = 0; i < this.n; i++) { let d; do d = kol[q++ % kol.length]; while ((ile[d] || 0) >= min(8, cel)); ile[d] = (ile[d] || 0) + 1; A.druz[i] = d; let nr = d * 10 + 1; while (zaj.has(nr)) nr++; zaj.add(nr); A.nr[i] = nr; }
  }

  // ---------- start ----------
  nowy(s, bike, ziarno = this.ziarno, tv = false) {
    if (!this.A) return; this.zeruj(s, ziarno, tv); const A = this.A, N = this.N, dr = this.dr, J = this.J, st = this.stan || {}, W = this.wsz; this.nogi0 = clamp(st.nogi ?? (this.akt === 1 ? 1 : .82), .3, 1);
    this.aku = this.grT = 0; this.grupy = []; this.decyzja = null; this.dec = []; this.ucT = null; this.ucK = []; this.w2 = null; this.pozycja = this.zGrupy = 1; this.poza = 0; this.wGrupieGracza = this.akt === 1 ? 'peleton' : 'faworyci'; this.kand = null; this.kandT = 0; this.przewagaUc = null; this.patrza = this.ruszyl = 0; this.marsz = []; this.holS = 1; this.korS = this.los() < .5 ? -1 : 1; this.korF = this.los() * 6.28; this.wU = []; this.naKole = -1; this.zaGracza = false; this.podp = null; this.luzDo = 0;
    // trasa: gdzie się zwęża, gdzie są rampy, ile miejsca ma kolarz od osi
    this.slad = { pust: null, kolo: 0, pod: 0, upadki: [], ataki: [], pelne: 0, bomby: [], nogiSz: 1, zwezenie: null, dziury: 0, puscili: 0, spawy: 0, przebieg: [] }; this.stromo = this.szczyt - 500; this.tunel = this.szczyt - 170;
    this.meta = dr.meta; this.zw = this.akt === 1 ? clamp(this.wasko0?.[0] ?? s + 270, s + 60, s + 460) : s; for (let i = 0; i < dr.n; i++) { const tl = wTlumie(dr, i); let x = dr.d[i * 7 + 5]; if (!this.wasko0 && this.akt === 1) x = min(x, 1.95 + clamp((this.zw - i) / 14, 0, 2)); if (tl) x = min(x, tl + .1); this.szer[i] = max(.75, x - .46); }
    this.rampy = this.szukajRamp(this.akt === 1 ? this.zw + 70 : s + 90, this.meta - (this.akt === 1 ? 170 : 110), 3); this.T1 = { ...this.typ, tempo: this.typ.tempo * N.klasa[this.typ.id], odpocz: N.odpocz };
    // siły: nazwani z tej samej tabeli co gracz, reszta od mocnych na przedzie do słabych z tyłu
    for (const k of F32) A[k].fill(0); for (const k of ['stan', 'gr', 'rola', 'poz']) A[k].fill(0); A.za.fill(-1); this.zalogaAktu(st);
    const przod = { 1: 8, 8: 12, 2: 16, 3: 24, 5: 27, 7: 38 }, rkD = DRUZYNY.map((_, d) => { const x = 34 + this.los() * (this.akt === 1 ? 92 : 14); return przod[d] ?? x; }), ileD = {};
    for (let i = 0; i <= J; i++) {
      const r = this.imie(i), d = A.druz[i], k = ileD[d] = (ileD[d] || 0) + 1, wodz = d === 1 || d === 2 || d === 8; A.rk[i] = rkD[d] + (this.los() - .5) * 22 + (wodz ? k * 1.5 : k * 2.5); const u = clamp(A.rk[i] / (this.akt === 1 ? 135 : 40), 0, 1);
      A.cp[i] = mix(N.mocni, N.slabi, u) + (this.los() + this.los() - 1) * N.rozrzut * 1.6 + (wodz && !r ? .12 : 0); A.zap[i] = this.ok(...N.zapas); A.nog[i] = this.ok(.72, 1); A.odst[i] = this.ok(.3, .95); A.zak[i] = (this.los() < .5 ? -1 : 1) * this.ok(.16, .46); A.faza[i] = this.los() * 40; A.dec[i] = this.los() * .3; A.korba[i] = this.los() * 6.28; A.wst[i] = this.ok(4, 30); A.kad[i] = 75;
      if (!r) continue; const T = r.gracz ? this.typ : r.T; A.cp[i] = T.tempo / T.waga * (r.gracz ? N.klasa : N.rywale)[T.id] * (r.gracz ? 1 : this.ok(.985, 1.02)); A.zap[i] = T.zapas; A.nog[i] = r.gracz ? this.nogi0 : this.ok(.85, 1);
      if (r.uciekinier) { A.cp[i] = (this.akt === 1 ? 4.98 : 4.86) * this.ok(.985, 1.02); A.rk[i] = this.akt === 1 ? this.ok(5, 13) : this.ok(14, 30); } else if (r.pomocnik) { A.cp[i] *= r === this.w ? .97 : .95; A.zap[i] = 30; A.rola[i] = KOLEGA; } else if (!r.gracz) { A.rk[i] = this.ok(9, 24); const w = st.rywale?.[r.id]; if (w?.nogi) A.nog[i] = clamp(w.nogi, .4, 1); }
    }
    for (const r of W) Object.assign(r, swiezy(), { t: null, tSzczyt: null, vf: 0, atak: false, stojka: false, calosc: false, slaby: false, tuck: 0, oslona: 0, spadek: 0, miejsce: 1, strata: 0, tryb: 'grupa', postoj: 0, plan: [], ostA: -99, wP: false, kadencja: 80, zuzyty: false, odp: 0 });
    this.peloton = { s, v: 5, sek: 0, zlapal: false }; this.progi = []; this.poc = { druz: 1, kto: [], od: 0, nr: 0, pusto: 0, wodz: -1 }; this.rez = { f: 0 };
    this.rozstaw(s, st); this.pociag(this.los() < .5 ? 1 : 8, true);
    // kilka sekund na sucho: grupa sama układa się w kształt, zanim ktokolwiek ją zobaczy
    this.sucho = true; for (let i = 0; i < 9 * 30; i++) { this.mysl(MYSL, i * MYSL); this.jedzcie(MYSL); } this.sucho = false; const ds = s - A.s[J]; for (let i = 0; i <= J; i++) A.s[i] += ds; A.nog[J] = this.nogi0; this.porzadek();
    const v0 = A.v[J], gl = A.s[this.ord[0]]; this.czoDo = clamp(floor(gl), 0, dr.n - 1); for (let m = 0; m <= this.czoDo; m++) this.czoT[m] = (m - gl) / v0;
    if (bike) { const kr = this.szer[clamp(floor(s), 0, dr.n - 1)]; bike.typ = this.T1; bike.reset(s, clamp(A.off[J], -kr, kr)); Object.assign(bike, swiezy(), { nogi: this.nogi0, v: v0, akt: 1, nadP: 0, kadencja: 78, kolo: null, naKole: null, hol: 0, oslona: .5 }); this.zBike(bike); } else { this.ja.s = s; this.ja.off = A.off[J]; this.ja.v = v0; }
    this.wgraj(); for (const r of W) { r.do = clamp(floor(r.s), 0, dr.n - 1); for (let m = 0; m <= r.do; m++) r.cz[m] = (m - r.s) / v0; } this.grupuj(true); this.startMiejsce = this.pozycja;  this.mow(this.akt === 1 ? 'gavia_start' : 'mortirolo_start', 2); this.klatka(0, bike, 0, false);
  }
  // kogo nie ma w tym akcie i ilu kolegów ma gracz
  zalogaAktu(st) {
    const ma = Array.isArray(st.ekipa) && st.ekipa.length + (st.akt || 0) ? st.ekipa : null; this.brak = new Set(); for (const r of this.im) r.jest = true; if (ma) for (const r of this.ek) if (!ma.includes(r.id)) { this.brak.add(r.i); r.jest = false; }
    if (this.akt === 2 && st.ucieczka?.length) for (const r of this.uc) if (!st.ucieczka.includes(r.id)) { this.brak.add(r.i); r.jest = false; }
    const sar = clamp(st.sartori ?? 3, 0, 3); Object.assign(this.pomocnik, { ciagnie: false, sek: 0, odpadl: false, s: 0, off: 0, zostalo: this.ek.filter(r => r.jest).length + (this.akt === 2 ? sar : 0), sartori: sar, kto: null });
  }
  szukajRamp(a, b, ile) {
    const L = [], sr = i => this.sr[clamp(i, 0, this.dr.n - 1)], w = []; for (let i = floor(a); i < b; i += 4) { let k = 0; for (let q = 0; q < 56; q += 8) k += sr(i + q) / 7; w.push([k, i]); }
    while (L.length < ile && w.length) { let n = 0; for (let i = 1; i < w.length; i++) if (w[i][0] > w[n][0]) n = i; const [k, i] = w[n]; if (k < .1) break; let e = i + 40, p = i; while (e < b && sr(e) > k * .86) e += 4; while (p > a && sr(p - 4) > k * .86) p -= 4; L.push({ od: p, do: e, sl: k }); for (let q = w.length - 1; q >= 0; q--) if (w[q][1] > p - 105 && w[q][1] < e + 50) w.splice(q, 1); }
    return L.sort((x, y) => x.od - y.od);
  }
  // rozstawienie: drużyny w pociągach, pasy bez równych rzędów; potem model sam to dociska
  rozstaw(s, st) {
    const A = this.A, J = this.J, N = this.N, L = [], klucz = {}; for (let i = 0; i < J; i++) if (!this.brak.has(i)) { const d = A.druz[i], k = klucz[d] ??= A.rk[i] + (this.los() - .5) * 16; L.push([i >= this.n && this.im[i - this.n].uciekinier ? A.rk[i] - 6 : this.los() < .62 ? k + (this.los() - .5) * 3 : A.rk[i] + (this.los() - .5) * 26, i]); }
    L.sort((a, b) => a[0] - b[0]); const kol = L.map(x => x[1]), m = clamp(st.miejsceStart ?? round(this.ok(...N.miejsce) * (this.akt === 1 ? this.ilu / 150 : 1)), 1, kol.length - 2); kol.splice(m, 0, J); for (const r of [...this.ek, this.w]) if (r.jest) { kol.splice(kol.indexOf(r.i), 1); kol.splice(clamp(kol.indexOf(J) - floor(this.ok(1, 5)), 0, kol.length), 0, r.i); }
    const kr = this.szer[clamp(floor(s), 0, this.dr.n - 1)], K = clamp(floor(2 * kr / .82) + 1, 2, 6), ost = Array.from({ length: K }, () => s + this.ok(-1.5, 1.5)); for (const i of kol) { let p = 0; for (let q = 1; q < K; q++) if (ost[q] + this.los() * 1.6 > ost[p]) p = q; A.s[i] = ost[p]; ost[p] -= 2 + A.odst[i] + this.los() * .8; A.off[i] = clamp((p / (K - 1) * 2 - 1) * kr * .92 + (this.los() - .5) * .3, -kr, kr); A.cel[i] = A.off[i]; A.v[i] = 5; }
    for (const i of this.brak) { A.s[i] = -5000 - i; A.v[i] = 0; } if (this.akt === 2) this.rozstawGrupy(st);
  }
  // Mortirolo: ucieczka jest z przodu, gracz może być w niej, w grupie faworytów albo za nią
  rozstawGrupy(st) {
    const A = this.A, J = this.J, v = 2.9, wU = new Set(this.uc.filter(r => r.jest).map(r => r.i)), wsz = [...Array(J + 1).keys()].filter(i => !this.brak.has(i)); let q = 0; for (let i = 0; i < this.n && q < 2; i++) if ([14, 15, 9, 10].includes(A.druz[i])) { wU.add(i); A.cp[i] = 4.8; q++; } if (st.grupa === 'ucieczka') wU.add(J);
    this.wU = [...wU]; const reszta = wsz.filter(i => !wU.has(i)), naj = max(...reszta.map(i => A.s[i])), przew = clamp(st.grupa === 'ucieczka' ? abs(st.luz ?? 45) : st.przewagaUcieczki ?? 48, 8, 110) * v; [...wU].sort((a, b) => A.rk[a] - A.rk[b]).forEach((i, k) => { if (i !== J) A.rola[i] = ODJAZD; A.s[i] = naj + przew - k * 2.6; A.off[i] = A.cel[i] = k % 2 ? .35 : -.3; });
    if (['poscig', 'peleton', 'grupetto'].includes(st.grupa)) { const z = [J, ...[...this.ek, this.w].filter(r => r.jest).map(r => r.i)]; for (let i = 0; i < this.n && z.length < 7; i++) if (!wU.has(i) && A.rk[i] > 32) z.push(i); const tyl = min(...reszta.filter(i => !z.includes(i)).map(i => A.s[i])), od = min(tyl - 8, naj - clamp(st.luz ?? 15, 4, 45) * v); z.forEach((i, n) => { A.s[i] = od - n * 2.5; A.off[i] = A.cel[i] = n % 2 ? .4 : -.4; if (i !== J) A.rk[i] = 60; }); }
  }
  pociag(d, cicho = false) {
    const A = this.A, P = this.poc, wodz = { 1: 'salcedo', 2: 'ocampo', 8: 'lindner', 5: 'hoekstra', 3: 'brandvold' }[d]; for (const i of P.kto) if (A.rola[i] === POCIAG) A.rola[i] = ZWYKLY; const L = []; for (let i = 0; i < this.n; i++) if (A.druz[i] === d && A.stan[i] === 0 && A.rola[i] === ZWYKLY && A.nog[i] > .3 && (cicho || !this.glowna || A.s[i] > this.glowna.s - 30)) L.push(i); L.sort((a, b) => A.s[b] - A.s[a]); L.length = min(L.length, 4);
    Object.assign(P, { druz: d, kto: L, od: this.czas, nr: P.nr + 1, pusto: 0, wodz: this.im.find(r => r.id === wodz)?.i ?? -1 }); for (const i of L) A.rola[i] = POCIAG; if (!cicho && L.length) this.zdarz('pociag', DRUZYNY[d].nazwa, null, L.length, A.s[L[0]]); return L.length;
  }

  // ---------- krok ----------
  krok(h, bike, t) {
    const ja = this.ja, A = this.A, J = this.J; this.czas = t; A.s[J] = ja.s; A.off[J] = ja.off; A.v[J] = ja.v; A.nog[J] = bike.nogi; A.pw[J] = bike.moc / this.typ.waga;
    this.aku += h; if (this.aku > MYSL - 1e-6) { this.mysl(this.aku, t); this.aku = 0; } this.jedzcie(h); this.gracz(h, bike, t); this.wgraj(h);
    const k = min(this.dr.n - 1, floor(this.czolo)); while (this.czoDo < k) this.czoT[++this.czoDo] = t; for (const r of this.wsz) { const m = min(this.dr.n - 1, floor(r.s)); while (r.do < m) r.cz[++r.do] = t; }
    if ((this.grT -= h) <= 0) { this.grT = .25; this.grupuj(); }
    for (const r of this.jada) if (r.t === null && r.s >= this.meta) { r.t = max(t - h, t - (r.s - this.meta) / max(r.v, 1)); if (r.gracz) { this.grupuj(true); this.naMecie(); } }
    if (ja.t === null) { this.rezyser(h, t); this.pytania(h, t, bike); this.kronika(h, t, bike); }
  }
  jedzcie(h) { const { s, off, v, vf, korba, kad } = this.A, n = this.sucho ? this.J + 1 : this.J, kon = this.dr.n - 12; for (let i = 0; i < n; i++) { s[i] = min(kon, s[i] + v[i] * h); off[i] += vf[i] * h; korba[i] = (korba[i] + h * kad[i] / 60 * PI2) % (PI2 * 64); } }
  porzadek() { const S = this.A.s, o = this.ord, P = this.A.poz; for (let i = 1; i < o.length; i++) { const x = o[i], s = S[x]; let k = i - 1; while (k >= 0 && S[o[k]] < s) { o[k + 1] = o[k]; k--; } o[k + 1] = x; } for (let q = 0; q < o.length; q++) P[o[q]] = q; this.czolo = S[o[0]]; }
  // tempo grupy głównej w danym miejscu
  tempo(s, sam = false) {
    const N = this.N, w = (a, b, x) => clamp((s - a) / x, 0, 1) * clamp((b - s) / x, 0, 1); let p = N.tempo; if (this.patrza > this.czas) return N.oddech * .84;  if (this.akt === 1 && s < this.zw) p = mix(N.oddech, N.walka, clamp((s - this.zw + 215) / 40, 0, 1));
    for (let k = 0; k < this.rampy.length; k++) { const r = this.rampy[k]; p = mix(p, N.rampa + (this.akt === 2 ? k * .05 : 0), w(r.od - 12, r.do + 8, 13)); p = mix(p, N.oddech, w(r.do + 14, r.do + (this.akt === 1 ? 130 : 80), 18)); } p = mix(p, N.koniec, clamp((s - this.meta + (this.akt === 1 ? 230 : 130)) / 30, 0, 1)); return sam || this.ucT === null || this.akt > 1 ? p : p * (this.luzDo > this.czas ? .82 : s < this.meta - 235 ? .975 : 1); // puściwszy ucieczkę, peleton siada, a potem trzyma ją na dystans
  }

  // Myśli tłumu, 30 razy na sekundę, od czoła do ogona: kto ma miejsce, kto ma z czego jechać i gdzie jest wolny pas.
  mysl(h, t) {
    this.porzadek(); const A = this.A, { s: S, off: O, v: V, vf: F, cp, nog, zap, odst, faza, dec, cel, rk, tst, osl, nac, atk, atM, kol, stan: st, rola, za, pw, czo, bl } = A, { ord, J, szer, nb } = this, M = ord.length, nS = this.dr.n - 3, auto = this.sucho || this.zaGracza, P = this.poc, wodz = P.kto[0] ?? -1, walka = this.akt === 1 && this.ja.s < this.zw + 5, walka0 = t < 3, jv = V[J], hol = this.w2 ? this.ja.s - 1 : 1e9;
    for (let q = 0; q < M; q++) {
      const i = ord[q], s = S[i]; if (s < -900) break; const moje = i === J && !auto; if (moje && !this.radz) continue; const k = clamp(floor(s), 0, nS), sl = this.sr[k], kr = szer[k], krA = min(kr, szer[min(nS, k + 6)], szer[min(nS, k + 13)]), R = rola[i], szeroko = kr > 1.95, o = O[i], w = V[i], amb = R === POCIAG || R === SKOK || R >= CIAGNIE ? 1 : clamp((q - this.poza - rk[i]) / 22, -.55, 1.1) * (walka ? 1.35 : 1);
      // Peleton nie zajmuje całej drogi: brzegiem idzie przejście, które wędruje wzdłuż grupy, otwiera się i zamyka. Korzysta z niego, kto chce do przodu.
      const mar = this.marsz.length ? S[this.marsz[0]] : -99, kor = amb > .85 || R === SKOK || R >= CIAGNIE || R === POCIAG ? 0 : (szeroko ? 1.4 : .7) * (s > mar - 14 && s < mar + 9 || s > hol && s < hol + 13 ? 1 : clamp(.68 + .95 * sin(s * .043 - t * .25 + this.korF), 0, 1)), gL = this.korS < 0 ? kor - krA : -krA, gP = this.korS > 0 ? krA - kor : krA;
      // --- kto jest przede mną i obok
      const zwykly = R < SKOK || R === KOLEGA; let n = 0, prz = -1, dp = 99, tor = -1, dT = 99, vl = 99, vb = 99, lo = -kr, hi = kr; const vG = this.tempo(s) / (G * max(sl, .02) + .16), luz = odst[i] * (1 + clamp((sl - .09) * 9, 0, .9)) * (st[i] === 1 ? 1.7 : 1);
      for (let a = q - 1; a >= 0; a--) { const j = ord[a], d = S[j] - s; if (d > 10.5) break; if (n < 30) nb[n++] = j; const obcy = zwykly && (rola[j] === SKOK || rola[j] === ODJAZD || rola[j] === SOLO); if (d < dp && !obcy) { dp = d; prz = j; } const dl = abs(O[j] - o);
        if (d < 1.72 && dl > .3) { if (O[j] > o) { hi = min(hi, O[j] - .62); } else lo = max(lo, O[j] + .62); const v1 = V[j] - .1 - (1.72 - d) * .5; if (v1 < vb) vb = v1; }
        if (dl < .56) { const g0 = dl < .3 ? 1.74 + luz : mix(1.74 + luz, .7, (dl - .3) / .26), v0 = V[j] + (d - g0) * (d < g0 ? 1.1 : .85); if (v0 < vl) vl = max(v0, V[j] - .9); if (d < dT && !obcy) { dT = d; tor = j; } } }
      const ciasno = lo > hi || lo > kr || hi < -kr; if (R === CIAGNIE || R === SKOK) { vl = 99; for (let a = 0; a < n; a++) { const j = nb[a], d = S[j] - s, dl = abs(O[j] - o); if (j === J || d <= 0) continue; if (d < 5.5 && dl < .7) nac[j] = 1.4; if (dl < .34) vl = min(vl, max(V[j] + (d - 1.95) * 1.2, V[j] - .5)); } } else if (ciasno && !moje) vl = min(vl, vb); vl = max(vl, vG * (moje ? .8 : .5)); /* nikt nie staje: ścisk rozciąga grupę, a nie zatrzymuje */ let lo2 = lo, hi2 = hi; for (let a = q + 1; a < M; a++) { const j = ord[a], d = s - S[j]; if (d > 3.4) break; if (n < 39) nb[n++] = j; const dl = abs(O[j] - o); if (d < 1.72 && dl > .3) { if (O[j] > o) hi2 = min(hi2, O[j] - .58); else lo2 = max(lo2, O[j] + .58); } } if (!ciasno && lo2 <= hi2) { lo = lo2; hi = hi2; } /* ustępuje się tym z przodu, na tych z tyłu tylko się uważa */
      // nikt bez powodu nie wyjeżdża przed pociąg
      if (R !== SKOK && R !== ODJAZD && R < CIAGNIE && i !== wodz && wodz >= 0 && s > S[wodz] - 14 && st[wodz] === 0) { const zn = R === POCIAG ? 1.9 * P.kto.indexOf(i) : i === P.wodz ? 5.5 : 6.5 + (i % 5); if (s > S[wodz] - zn - 6) vl = min(vl, max(V[wodz] + (S[wodz] - zn - s) * .55, V[wodz] - .9, .84 * vG)); }
      // --- ile chce jechać
      const czolem = dp > 8.5 && R !== GONI, opor = G * sl / Math.sqrt(1 + sl * sl) + .049 + .0017 * w * w * (1 - .35 * osl[i]), g = nog[i], c = cp[i], x = st[i], wm = max(w, 2.2); let p; const sufit = x === 1 ? c * clamp(.99 - .035 * (6 - tst[i]), .86, .99) : x === 2 ? c * (tst[i] < 14 ? .77 : .87) : x === 3 ? c * .8 : R === CIAGNIE ? s - S[J] < 1.6 ? 10.5 : max(c * 1.6, 7.4) : R === SKOK ? c * mix(1.02, 1.62, clamp(g / .25, 0, 1))   : i === wodz ? max(c * mix(1.03, 1.3, clamp(g / .3, 0, 1)), this.N.oddech) : c * mix(.97, g > .55 || amb > .5 ? 1.34 : 1.2, clamp(g / .3, 0, 1));
      if (R === SKOK && atk[i] > 0) p = min(c * atM[i], wm * opor + wm * 1.6 * (vl - w)); else if (R === CIAGNIE) { const d = s - S[J], v = min(vl, d < 1.6 ? jv + clamp((3 - d) * .9, .7, 2.6) : jv + clamp((2.75 - d) * 1.1, -.7, 2.2) + .12); p = wm * opor + wm * 1.8 * (v - w); }
      else if (czolem || i === wodz || R === SOLO) { const G0 = this.tempo(s, R === ODJAZD); p = R === ODJAZD ? min(c * .985, G0 * 1.03 + .04) : R === SOLO ? c * (g > .3 ? 1.03 : .97) : i === wodz ? (q > this.poza && S[ord[this.poza]] - s < 9 ? G0 + .55 : G0) : x ? 9 : this.czolem(i, s, G0, dp, g, c, wodz); czo[i] += h; }
      else { let v; if (R === GONI && za[i] >= 0) { const d = S[za[i]] - s; v = V[za[i]] + clamp((d - 2.6) * .5, -.4, 1.7); if (d < 3.4 && atk[za[i]] <= 0 || d < -2 || g < .12 || d > 45) rola[i] = ZWYKLY; } else if (tor >= 0 && dT < 7) v = V[tor] + clamp((dT - 1.74 - luz) * .4, -.6, .8 + .4 * amb); else { v = V[prz] + (dp < 2 ? .28 : .12) + .5 * max(0, amb) + (dT > 4 ? .22 : 0); if (dp > 3) v = max(v, V[prz] + (dp - 2.6) * .42); if (R === MARSZ) v = max(v, V[prz] + 1.3); } if (bl[i] && !walka0) { const x = s - S[J] - bl[i]; v = x > 2 ? min(v, jv - clamp((x - 2) * .09, 0, .55)) : x < -2 ? max(v, jv + clamp((-2 - x) * .12, 0, .8)) : v; } p = wm * opor + wm * 1.3 * (min(v, vl) - w); czo[i] = 0; } // koledzy i ci, którzy zaraz odskoczą, trzymają się w pobliżu gracza
      p = clamp(p, 0, sufit);
      if (moje) { this.podp = { p, vl, off: O[J] }; pw[i] = p; } // automat z transmisji pyta tłum, co by tu zrobił kolarz bez nazwiska
      else if (!this.sucho) { const f = p / c; nog[i] = clamp(g + h * (f > 1.01 ? -(((f - 1) / .35) ** 1.3) / zap[i] : .0105 * (1 - f) + .0035 * osl[i] - .0016 * f), 0, 1); this.zmeczenie(i, h, t, R); }
      if (!moje) { let nv = w + (p / wm - opor) * h; if (nv > vl) nv = max(vl, w - 3.6 * h); V[i] = clamp(nv, 1.4, 16); } pw[i] += (p - pw[i]) * min(1, h * 5); osl[i] += ((dT < 6 ? 1 : 0) - osl[i]) * min(1, h * 2);
      // --- gdzie na drodze
      if ((dec[i] -= h) <= 0) { dec[i] = R === SKOK ? .1 : .24 + (i * 7 % 10) * .022; cel[i] = this.pas(i, s, o, w, krA, n, tor, amb, R, gL, gP); }
      kol[i] = (kol[i] + h * (st[i] === 1 ? 4.6 : 1.5)) % 628; const fala = sin(t * (.5 + (i % 7) * .07) + faza[i]) * .07 + sin(kol[i] + faza[i]) * (st[i] === 1 ? .17 : .025); let e = clamp(cel[i] + fala, gL, gP); if (lo > hi) e = clamp((lo + hi) / 2, -kr, kr); else e = clamp(e, max(lo, -kr), min(hi, kr));
      if (moje) { this.podp.off = e; continue; } const pil = o < lo - .03 || o > hi + .03 || abs(o) > kr, m = (pil || R === SKOK ? 1.1 : R >= CIAGNIE || walka && amb > .3 ? .8 : .5) * clamp(w / 3, .3, 1), vf = clamp((e - o) * (pil ? 4 : 1.7), -m, m); F[i] += clamp(vf - F[i], -3.4 * h, 3.4 * h); if (abs(o) > kr && o * F[i] > 0) F[i] = 0; if (nac[i] > 0) nac[i] = max(0, nac[i] - h * .8); if (atk[i] > 0) atk[i] -= R === SKOK && vl < w + .25 ? h * .35 : h;
    }
  }
  // czoło grupy bez pociągu: nikt nie ma ochoty robić tego za innych; kto odpadł, goni swoim tempem
  czolem(i, s, G0, dp, g, c, wodz) { const A = this.A, nast = this.ord[A.poz[i] + 1]; if (i !== this.J && A.czo[i] > 13 && A.rola[i] === ZWYKLY && nast !== undefined && s - A.s[nast] < 4) { A.stan[i] = 3; A.tst[i] = 4; A.czo[i] = 0; } return wodz >= 0 && s < A.s[wodz] - 9 || wodz < 0 && this.glowna && s < this.glowna.s - 9 ? c * (g > .45 ? 1.08 : g > .15 ? 1 : .93) * (dp < 60 ? 1 : .985) : min(c * (this.akt === 2 ? 1.01 : .97), G0 * (this.akt === 2 ? .985 : .95)); }
  // nogi się kończą: najpierw widać (kołysze się, zostaje metr), potem puszcza
  zmeczenie(i, h, t, R) {
    const A = this.A, { stan: st, nog, tst } = A, x = st[i]; if (i === this.J) return;
    if (x === 0) { if (nog[i] < .04 && R !== CIAGNIE) { if (R === POCIAG) return this.zejdz(i); st[i] = 1; tst[i] = 3.2 + (i * 37 + floor(this.nr)) % 28 / 10; } }
    else if (x === 1) { tst[i] -= h; if (nog[i] > .22) st[i] = 0; else if (tst[i] <= 0) { st[i] = 2; tst[i] = 0; if (R !== ODJAZD && R !== KOLEGA) A.rola[i] = ZWYKLY; A.rk[i] = 200; this.puscil(i, t); } }
    else if (x === 2) { tst[i] += h; if (tst[i] > 26 && nog[i] > .3) { st[i] = 0; A.cp[i] *= .95; } }
    else if ((tst[i] -= h) <= 0) st[i] = 0;
  }
  // koniec zmiany: zjeżdża na bok i spływa
  zejdz(i) { const A = this.A, P = this.poc, k = P.kto.indexOf(i); if (k >= 0) P.kto.splice(k, 1); A.rola[i] = ZWYKLY; A.stan[i] = 3; A.tst[i] = 7; A.rk[i] = 70; P.od = this.czas; this.zdarz('zmiana', this.druzyna(i), this.idK(i), P.kto.length, A.s[i]); }
  // wybór pasa: gdzie z przodu najwięcej miejsca, bez przeskakiwania przez sąsiadów i bez zajeżdżania drogi
  pas(i, s, o, w, kr, n, tor, amb, R, gL, gP) {
    const A = this.A, { s: S, off: O, v: V, stan: st, nac, zak, rola } = A, nb = this.nb, J = this.J, P = this.poc, poz = P.kto.indexOf(i); let pref = o; if (st[i] === 3 || st[i] === 2 && A.tst[i] > .7) { let L = 0, Q = 0; for (let q = 0; q < n; q++) if (abs(S[nb[q]] - s) < 6) { if (O[nb[q]] > o) Q++; else L++; } pref = (abs(o) > kr * .6 ? o > 0 : Q <= L) ? kr - .05 : .05 - kr; }
    else if (R === SKOK && this.glowna && s < this.glowna.s - 1) pref = this.korS * (kr - .12); else if (R === CIAGNIE) pref = s - S[J] > 1.6 ? O[J] : O[J] + this.holS * .8 > kr || O[J] + this.holS * .8 < -kr ? O[J] - this.holS * .8 : O[J] + this.holS * .8; /* najpierw bokiem przed lidera, potem na jego linię */ else if (R === MARSZ) { const m = this.marsz.indexOf(i), j = this.marsz[m - 1]; pref = m > 0 && S[j] > s && S[j] - s < 10 ? O[j] : this.korS * (kr - .12); } else if (poz > 0) { const j = P.kto[poz - 1]; if (S[j] > s && S[j] - s < 9) pref = O[j] + zak[i] * .35; } else if (poz === 0) pref = clamp(o, -kr * .45, kr * .45); else if (i === P.wodz && P.kto.length && S[P.kto[P.kto.length - 1]] > s && S[P.kto[P.kto.length - 1]] - s < 8) pref = O[P.kto[P.kto.length - 1]]; else if (tor >= 0) { pref = O[tor] + zak[i]; if (abs(pref) > kr) pref = O[tor] - zak[i]; } pref = clamp(pref, gL, gP);
    let naj = o, k0 = 1e9; for (let q = 0; q < 10; q++) { const c = clamp(q === 0 ? o : q === 1 ? pref : o + (q % 2 ? 1 : -1) * (q >> 1) * .42, gL, gP); let k = .55 * abs(c - o) + (st[i] >= 2 || R === CIAGNIE || R === SKOK || R === POCIAG || R === MARSZ ? 1.5 : .3) * abs(c - pref) + (abs(c) > kr - .12 ? .12 : 0), wol = 9;
      for (let z = 0; z < n; z++) { const j = nb[z], d = S[j] - s, dl = abs(O[j] - c); if (d < 1.8 && d > -1.85) { if (dl < .58) k += 40 * (.62 - dl) + (d > 0 ? 6 : 9); else if (dl < .85) k += (.85 - dl) * 2.2; if ((O[j] - o) * (O[j] - c) < 0) k += 60; }
        else if (d > 0 && dl < .5) { const x = d - 1.75, wolny = max(0, w + .25 * max(0, amb) - V[j]); if (x < wol) wol = x; k += wolny * 2.6 * clamp((9 - d) / 6, 0, 1) + (st[j] === 1 ? 1.1 : st[j] >= 2 ? 4 : 0) * clamp((10 - d) / 4, 0, 1); }
        else if (d < 0 && dl < .5) { k += (V[j] > w + .1 ? 1.5 : .5) * (abs(c - o) > .1 ? 1 : 0) + (rola[j] === CIAGNIE ? 3 : 0); if (j === J || rola[j] === CIAGNIE || rola[j] === SKOK) k += 3.4 * nac[i]; } }
      k += (6 - min(6, wol)) * (.06 + .2 * max(0, amb)); if (k < k0 - 1e-4) { k0 = k; naj = c; } }
    return naj;
  }

  // ---------- gracz ----------
  gracz(h, bike, t) {
    const ja = this.ja, { s: S, off: O, v: V, nac, rola } = this.A, { ord, J } = this, q0 = this.A.poz[J]; let kolo = null, os = 0, kto = -1, hol = 0;
    for (let a = q0 - 1; a >= 0; a--) { const j = ord[a], d = S[j] - ja.s; if (d > 9) break; if (d < .5) continue; const bok = abs(O[j] - ja.off), x = clamp((d - 1) / .6, 0, 1) * clamp((7.5 - d) / 2.5, 0, 1) * clamp((1.1 - bok) / .4, 0, 1); if (x > os) { os = x; kto = j; } if (bok < .5 && d > 1 && (!kolo || d + .95 < kolo.m)) kolo = { v: V[j], m: d + .95 }; if (rola[j] === CIAGNIE) hol = max(hol, x); else if (rola[j] === SKOK || rola[j] === ODJAZD || rola[j] === GONI) hol = max(hol, .7 * x); } // koło odskakującego też ciągnie: złapane kosztuje mało, zgubione dużo
    bike.oslona = clamp(bike.oslona + (os * clamp(ja.v / 7, .3, 1) - bike.oslona) * h * 3, 0, 1); bike.kolo = kolo; const r = kto >= 0 ? this.imie(kto) : null; bike.naKole = os > .35 ? r?.nazwa || this.druzyna(kto) : bike.oslona < .15 ? null : bike.naKole; bike.naKoleId = os > .35 ? r?.id || 'k' + kto : bike.naKole ? bike.naKoleId : null; this.naKole = os > .35 ? kto : -1;
    this.zHolu += h * bike.hol; bike.hol += (hol - bike.hol) * min(1, h * 3); this.mocno = bike.moc > this.T1.tempo * 1.14 ? this.mocno + h : 0; ja.atak = this.mocno > .4; if (bike.upadek) return;
    // łokcie: kto naciska z tyłu albo z boku, temu po chwili robi się miejsce; dotknięcie zwalnia i odsuwa, nikogo nie przewraca
    const p = this.dr.wez(ja.s, this.q), sn = sin(p.th), cs = Math.cos(p.th); for (const kier of [-1, 1]) for (let a = q0 + kier; a >= 0 && a < ord.length; a += kier) {
      const j = ord[a], d = S[j] - ja.s; if (d < -2.6 || d > 4.2) break; const b = ja.off - O[j], e = .5 - abs(b);
      if (d > 0 && abs(b) < .6 && (bike.v > V[j] + .15 || this.mocno > .25) || abs(d) < 1.5 && e > -.14 && bike.fi * -b > .03) nac[j] = min(1.4, nac[j] + h * 2.2);
      if (abs(d) > 1.75 || e <= 0) continue; const st = sign(b || 1);
      if (d > .9 && abs(b) < .34) { if (bike.v > V[j]) { if (bike.v > V[j] + 1) this.styk(t, j, bike, .5); bike.v = max(V[j] - .05, bike.v - 11 * h); } }
      else { const m = min(e, 1.5 * h); bike.x -= sn * m * .45 * st; bike.z += cs * m * .45 * st; ja.off += m * .45 * st; const kr = this.szer[clamp(floor(S[j]), 0, this.dr.n - 1)] + .2; O[j] = clamp(O[j] - m * .55 * st, -kr, kr); bike.otarcie = max(bike.otarcie, .25); bike.v = max(V[j] - .4, bike.v * (1 - .14 * h)); if (e > .14) this.styk(t, j, bike, .35); }
    }
  }
  styk(t, j, bike, ile) { bike.otarcie = max(bike.otarcie, ile); if (t - this.kr.styk > 5) { this.kr.styk = t; this.zdarz('styk', this.ja, this.idK(j)); } }

  // tablice tłumu do obiektów nazwanych i do pól, które rysuje widok
  wgraj(h = 0) {
    const A = this.A, { s, off, v, vf, fi, stoi, moc, kad, pw, cp, nog, stan, wst } = A, K = this.dr.d, nS = this.dr.n - 2; for (let i = 0; i < this.J; i++) { if (s[i] < -900) continue; const k = clamp(floor(s[i]), 0, nS), r = pw[i] / max(.1, cp[i]), sl = this.sr[k]; if (h && (wst[i] -= h) < -4 - i % 4) wst[i] = 9 + i * 13 % 23; const st = (r > 1.24 || wst[i] < 0 && sl > .06 || stan[i] === 1 && sl > .09 && i % 3 === 0) && v[i] < 9 ? 1 : 0; stoi[i] += (st - stoi[i]) * min(1, h * 4); fi[i] += (clamp(atan(v[i] * v[i] * K[k * 7 + 4] / G) * .9 + vf[i] * .09, -.6, .6) - fi[i]) * min(1, h * 7); moc[i] = pw[i] * 78; const o = obroty(v[i] * 1.25, max(.05, r), st); kad[i] += (o - kad[i]) * (h ? min(1, h * 5) : 1); }
    for (const r of this.im) { const i = r.i; r.s = s[i]; r.off = off[i]; r.v = v[i]; r.vf = vf[i]; r.fi = fi[i]; r.korba = A.korba[i]; r.kadencja = kad[i]; r.stoi = stoi[i]; r.stojka = stoi[i] > .5; r.moc = pw[i] * r.T.waga; r.nogi = nog[i]; r.slaby = stan[i] === 1 || stan[i] === 2; r.spadek = this.sr[clamp(floor(r.s), 0, nS)]; r.atak = A.rola[i] === SKOK && A.atk[i] > 0; r.oslona = A.osl[i]; r.tryb = r.atak ? 'atak' : A.rola[i] === GONI ? 'goni' : A.rola[i] === CIAGNIE ? 'ciagnie' : stan[i] === 3 ? 'zmiana' : r.pomocnik ? 'za' : 'grupa'; }
  }
  rysuj(dt, lista, s0) { super.rysuj(dt, lista.filter(r => r.jest !== false), s0); for (const r of this.im) if (r.k && !r.jest) r.k.g.visible = false; }

  // ---------- grupy ----------
  grupuj(cicho = false) {
    const { s: S, v: V, rola, gr } = this.A, { ord, J } = this, K = []; let g = null; for (let q = 0; q < ord.length; q++) { const i = ord[q]; if (S[i] < -900) break; if (!g || g.tyl - S[i] > max(8.5, 2.1 * max(g.vt, V[i]))) K.push(g = { vt: 0, s: S[i], v: V[i], tyl: S[i], ile: 0, kto: [], uc: 0, fav: 0, ja: false, L: [] }); g.tyl = S[i]; g.vt = V[i]; g.ile++; g.L.push(i); if (rola[i] === ODJAZD || rola[i] === SKOK) g.uc++; if (i === J) { g.ja = true; g.kto.push('ty'); } else if (i >= this.n) { const r = this.im[i - this.n]; g.kto.push(r.id); if (!r.pomocnik && !r.uciekinier) g.fav++; } }
    // główna: tam, gdzie jadą faworyci; na Gavii liczy się też tłum
    const waga = k => k.fav * 10 + min(45, k.ile * .3), gl = K.reduce((a, k) => waga(k) > waga(a) ? k : a), iG = K.indexOf(gl), W = [], dodaj = (id, nazwa, L) => { if (!L.length) return; W.push({ id, nazwa, s: L[0].s, tyl: L[L.length - 1].tyl, v: L[0].v, ile: L.reduce((a, k) => a + k.ile, 0), strata: 0, kto: L.flatMap(k => k.kto), prowadzi: this.A.druz[L[0].L[0]] }); for (const k of L) for (const i of k.L) gr[i] = W.length - 1; };
    const przed = K.slice(0, iG), za = K.slice(iG + 1), u = przed.filter(k => k.uc), nu = przed.filter(k => !k.uc); if (!u.length) dodaj('ucieczka', 'Ucieczka', nu); else if (!nu.some(k => k.ja)) dodaj('ucieczka', 'Ucieczka', przed); else if (nu[0].s > u[0].s) { dodaj('poscig', 'Pościg', nu); dodaj('ucieczka', 'Ucieczka', u); } else { dodaj('ucieczka', 'Ucieczka', u); dodaj('poscig', 'Pościg', nu); }
    dodaj(this.akt === 1 ? 'peleton' : 'faworyci', this.akt === 1 ? 'Peleton' : 'Faworyci', [gl]); const z = za.findIndex(k => k.ja), y = z >= 0 ? z : za.findIndex(k => k.ile >= 7); if (y >= 0 && !W.some(w => w.id === 'poscig')) { dodaj('poscig', 'Pościg', za.slice(0, y + 1)); dodaj('grupetto', 'Grupetto', za.slice(y + 1)); } else dodaj('grupetto', 'Grupetto', za);
    for (const w of W) w.strata = max(0, this.czas - this.kiedyCzolo(w.s)); this.grupy = W; this.glowna = W.find(w => w.id === 'peleton' || w.id === 'faworyci'); this.poza = 0; for (const w of W) { if (w === this.glowna) break; this.poza += w.ile; }
    const m = W[gr[J]]; this.porzadek(); this.pozycja = this.A.poz[J] + 1; this.zGrupy = this.pozycja - W.slice(0, gr[J]).reduce((a, w) => a + w.ile, 0); if (m && m.id !== this.wGrupieGracza) { if (cicho) this.wGrupieGracza = m.id; else if (m.id === this.kand) { if ((this.kandT += .25) >= 2.5) { this.wGrupieGracza = m.id; this.zdarz('grupa', this.ja, m.id, m.ile); this.kand = null; } } else { this.kand = m.id; this.kandT = 0; } } else this.kand = null;
    const P = this.peloton, w = this.glowna; P.s = w.s; P.v = w.v; P.sek = this.ja.s > w.s + 3 ? (this.ja.s - w.s) / max(2, w.v) : 0; this.fokS = w.s; for (const r of this.im) r.wP = W[gr[r.i]] === w; const U = W.find(x => x.id === 'ucieczka'); this.przewagaUc = U ? w.strata - U.strata : null;
  }
  // kiedy pierwszy kolarz wyścigu mijał metr s
  kiedyCzolo(s) { const i = floor(s); return i < 0 ? this.czoT[0] + s / 5 : i + 1 > this.czoDo ? this.czas : mix(this.czoT[i], this.czoT[i + 1], s - i); }
  // strata gracza do grupy głównej w sekundach; ujemna, gdy jest przed nią
  get doGlownej() { const w = this.glowna, s = this.ja.s; if (!w) return 0; return s > w.s ? -(s - w.s) / max(2, w.v) : s < w.tyl - 6 ? (w.tyl - s) / max(2, this.ja.v) : 0; }

  // na szczycie liczy się zegar: ile sekund po ostatnim faworycie z grupy głównej wjechał gracz
  strataCzas() { const d = this.doGlownej, ja = this.ja; if (d <= 0 || ja.t === null) return d; let o = -1; for (const r of this.ry) if (r.t !== null && r.wP) o = max(o, r.t); return o < 0 ? d : max(d, ja.t - o); }

  // ---------- co się dzieje przy graczu ----------
  // ktoś puścił koło: jeśli to ten, za którym jedzie gracz, robi się dziura i to jest jego problem
  puscil(i) {
    const A = this.A, d = A.s[i] - this.ja.s, r = this.imie(i); if (r) { r.odp = 1; this.zdarz('odpada', r); }
    if (d > -1 && d < 26 && abs(A.off[i] - this.ja.off) < 1.1) { this.slad.puscili++; this.zdarz('puscil', this.idK(i), null, null, A.s[i]); this.mowCo('puscil', 3, 'puscil', 45); }
  }
  // radio z odstępem na rodzinę klucza: to samo ostrzeżenie co kilka sekund przestaje znaczyć cokolwiek
  mowCo(klucz, waga, rodzina, co) { const K = this.kr, k = 'r_' + rodzina, t = this.czas; if (t - (K[k] ?? -999) < co) return false; K[k] = t; this.mow(klucz, waga); return true; }
  kronika(h, t, bike) {
    const K = this.kr, ja = this.ja, A = this.A, S = this.slad, L = this.dr.agrafki; if (bike.upadek) { if (!K.lezy) { this.zdarz('gleba', ja); S.upadki.push(ja.s); } K.lezy = true; } else K.lezy = false; const bo = bike.bomba > 0; if (bo && !K.bomba) { this.zdarz('bomba', ja); S.bomby.push(ja.s); } K.bomba = bo;
    while (L[K.agr + 1] !== undefined && ja.s >= L[K.agr + 1]) { K.agr++; if (L[K.agr] >= this.start && L[K.agr] <= this.meta) this.zdarz('agrafka', ja, null, K.agr + 1); }
    if (this.mocno > 1 && t - K.atak > 14 && this.zGrupy <= 3) { K.atak = t; this.zdarz('atak', ja); }
    if ((K.t -= h) > 0) return; K.t = .1; const q = this.pozycja; if (t - (K.nT ?? -9) >= 1) { K.nT = t; S.przebieg.push([round(ja.s), round(ja.nogi * 100), q]); }
    // Dziura przed graczem: zgłasza się raz, gdy trwa pełną sekundę, i raz, gdy przez sekundę jest zaspawana. Odstęp do ucieczki, gdy gracz prowadzi grupę główną, dziurą nie jest.
    const i = A.poz[this.J], prz = i > 0 ? this.ord[i - 1] : -1, dz = prz >= 0 ? A.s[prz] - ja.s : 0, sam = prz < 0 || this.zGrupy <= 1 && this.doGlownej <= 0 || dz > 45, D = K.dziura;
    if (!D) { if (!sam && dz > max(7, 1.6 * ja.v) && t - (K.dzK ?? -9) > 5) { if ((K.dzT = (K.dzT || 0) + .1) > 1) { K.dziura = { t, m: dz, g: this.doGlownej > 0 ? 1 : 0, z: 0, r: 0 }; S.dziury++; this.zdarz('odcieci', ja, null, dz); } } else K.dzT = 0; }
    else { D.m = max(D.m, dz); if (!D.r && dz > 7 && dz < 24) { D.r = 1; this.mowCo(dz >= 12 && dz <= 19 ? 'dziura_duza' : 'dziura', 3, 'dziura', 40); } if (dz < 5 || sam) { if ((D.z += .1) > 1) { K.dziura = null; K.dzK = t; K.dzT = 0; if (!sam) { S.spawy++; this.zdarz('doskok', ja, this.idK(prz), t - D.t); if (D.r && dz < 5 && (t - D.t > 4 || D.g && this.doGlownej === 0)) this.mowCo('spaw', 2, 'spaw', 30); } } } else D.z = 0; }
    if (this.naKole === K.nk && K.nk >= 0) { if ((K.nkT += .1) > 6 && t - (K.nkO ?? -99) > 40) { K.nkO = t; this.zdarz('na_kole', ja, this.idK(K.nk)); } } else { K.nk = this.naKole; K.nkT = 0; }
    // miejsce: duży ruch w górę albo w dół jest zdarzeniem
    if (K.pz === undefined) { K.pz = q; K.pzT = t; } if (abs(q - K.pz) >= (this.akt === 1 ? 12 : 5) && t - K.pzT > 6) { this.zdarz('miejsce', ja, q < K.pz ? 'gora' : 'dol', q); K.pz = q; K.pzT = t; }
    const g = this.grupy[A.gr[this.J]], n = g?.ile || 0, za = this.grupy[A.gr[this.J] + 1]; if (n > 8 && this.zGrupy > .75 * n) { if ((K.tyT = (K.tyT || 0) + .1) > 10 && t - (K.ty ?? -99) > 60) { K.ty = t; this.mow('za_tylem', 1); } } else K.tyT = 0;
    if (this.akt === 2 && g === this.glowna) for (const x of [15, 8]) if (n <= x && !K['z' + x]) { K['z' + x] = 1; if (n > x - 5) this.mow('zostalo_' + x, 1); } if (g?.id === 'ucieczka' && !K.wu && t > 20) { K.wu = 1; this.mow('w_ucieczce', 2); } if (n < 4 && za && this.doGlownej > 4 && za.ile > 3 && ja.s - za.s < 20 * ja.v && !K.gt) { K.gt = 1; this.mow('grupa_tyl', 2); }
    const ro = [10, 20, 30, 45, 60, 90].filter(x => (this.przewagaUc ?? 0) >= x).length; if (ro !== (K.ro ?? ro) && t - (K.roT ?? -99) > 20) { this.zdarz('roznica', 'ucieczka', null, this.przewagaUc); K.ro = ro; K.roT = t; } K.ro ??= ro;
  }

  // ---------- reżyser: sytuacje wynikają z miejsca na trasie i ze stanu nóg ----------
  rezyser(h, t) {
    const A = this.A, P = this.poc, w = this.glowna; if (!w) return; const s0 = P.kto.length ? A.s[P.kto[0]] : w.s;
    // zmiany w pociągu: co kilkanaście, kilkadziesiąt sekund prowadzący schodzi; gdy pociąg się skończy, bierze to inna drużyna
    if (P.kto.length && t > 6) { for (let q = P.kto.length - 1; q >= 0; q--) { const i = P.kto[q]; if (A.s[i] < w.s - 26) { P.kto.splice(q, 1); if (A.rola[i] === POCIAG) A.rola[i] = ZWYKLY; } } } // kto został z tyłu, ten już nie prowadzi
    if (P.kto.length) { const i = P.kto[0], c = this.ord[this.poza]; if (c !== i && c !== this.J && c !== undefined && A.rola[c] === ZWYKLY && !A.stan[c] && A.s[c] > A.s[i] && A.s[c] - A.s[i] < 9 && s0 > this.zw + 30 && this.patrza < t) { A.stan[c] = 3; A.tst[c] = 2.6; } /* pociąg dojechał: kto był na czole, robi miejsce */ if (A.stan[i]) { P.kto.shift(); A.rola[i] = ZWYKLY; } else if (t - P.od > (this.akt === 1 ? 26 : 21) + (P.nr * 7 + P.kto.length * 5) % 11 && s0 > this.zw + 30) this.zejdz(i); P.pusto = 0; }
    else if (this.patrza < t && (P.pusto += h) > (this.akt === 1 ? 4 : 6)) this.nowyPociag(s0);
    if (this.akt === 1) { this.gavia(t, s0); if (this.ja.s < this.zw || this.marsz.length) this.bokiem(t); } else this.mortirolo(t, s0); this.rwij(h, t);
    if (this.ucT !== null) this.odjazd(); this.koledzy(h, t);
  }
  nowyPociag(s) { const A = this.A, ma = d => { let n = 0; for (let i = 0; i < this.n; i++) if (A.druz[i] === d && !A.stan[i] && A.rola[i] === ZWYKLY && A.nog[i] > .35 && A.s[i] > s - 28) n++; return n; }, L = [1, 8, 2, 3, 5, 11, 4].filter(d => d !== this.poc.druz).map(d => [ma(d) + ([1, 8, 2].includes(d) ? 2.5 : 0) + this.los() * 1.5, d]).filter(x => x[0] >= 2.5).sort((a, b) => b[0] - a[0]); if (L.length) this.pociag(L[0][1]); else this.poc.pusto = -6; }
  gavia(t, s0) {
    const R = this.rez, ja = this.ja, Z = this.zw, A = this.A, b = this.byl;
    if (!R.f && ja.s > Z - 225 && t > 2) { R.f = 1; this.pytaj('zwezenie', { czas: clamp((Z - ja.s) / 14, 5, 12), a: ['Do przodu', 'nogi'], b: ['W kołach', 'ryzyko dziur'] }); }
    if (!b.zwS && s0 > Z + 2) { b.zwS = 1; this.zdarz('zwezenie', DRUZYNY[this.poc.druz].nazwa, null, null, s0); }
    if (!b.zw && ja.s > Z) { b.zw = t; this.slad.zwezenie = this.pozycja; this.zdarz('zwezenie', ja, null, this.pozycja); this.mow(this.pozycja <= this.ilu / 5 ? 'zwezenie_dobrze' : 'zwezenie_zle', 3); R.uc = max(s0 + 60, Z + this.ok(188, 235)); }
    // odskok: ucieczka dnia rusza z sąsiedztwa gracza i mija go bokiem, więc jest czyje koło złapać; peleton jej na to pozwala
    if (!b.uc) this.uc.forEach((r, q) => { if (r.jest && !A.stan[r.i]) { const m = A.poz[this.J] - this.poza, blisko = m < 36; A.rk[r.i] = clamp(m + [-3, 2, 4][q % 3], 3, 33); A.bl[r.i] = blisko ? [3.5, -2.5, -5][q % 3] : 0; A.nog[r.i] = max(A.nog[r.i], .7); } });
    if (R.uc && s0 > R.uc && !b.uc) { b.uc = t; const kto = this.uc.map(r => r.i); for (let i = 0, q = 0; i < this.n && q < 3; i++) if ([14, 15, 18, 4, 10].includes(A.druz[i]) && !A.stan[i] && A.poz[i] < max(42, A.poz[this.J] + 4) && A.nog[i] > .55) { kto.push(i); q++; } this.ucT = t; this.ucK = kto; for (const i of kto) A.bl[i] = 0; this.luzDo = t + 46; for (const i of kto) { A.rola[i] = SKOK; A.stan[i] = 0; A.atk[i] = this.ok(10, 13); A.cp[i] = this.ok(4.78, 4.86); A.atM[i] = this.ok(1.17, 1.21); A.nog[i] = max(A.nog[i], .85); } this.zdarz('ucieczka', null, null, kto.length, s0); this.dziennik[this.dziennik.length - 1].kto = this.uc.map(r => r.id); if (this.uc.some(r => r.jest && r.s > ja.s - 25 && r.s < ja.s + 32)) this.pytaj('ucieczka', { czas: 6, a: ['Z nimi', 'nogi teraz'], b: ['Z faworytami', 'bez przewagi'] }); } // kto jest za daleko, tego nikt nie pyta
    for (const r of this.rampy) { if (!r.z && s0 > r.od - 4) { r.z = 1; this.zdarz('rampa', null, null, round(r.sl * 100), s0); } if (!r.j && ja.s > r.od - 45) { r.j = 1; if (r.sl > .13) this.mow('rampa_16', 2); } }
    if (!b.koM && ja.s > this.meta - 90) { b.koM = 1; this.mow('gavia_koniec', 3); }
    if (!b.kon && s0 > this.meta - 235) { b.kon = 1; const d = this.poc.druz; if (this.poc.kto.length < 3) this.nowyPociag(s0); if (this.poc.druz === d) this.zdarz('pociag', DRUZYNY[d].nazwa, null, this.poc.kto.length, s0); }
  }
  // Przed zwężeniem całe drużyny idą bokiem do przodu: kto złapie ostatnie koło, jedzie za darmo
  bokiem(t) {
    const A = this.A, b = this.byl, s = this.ja.s, zw = this.zw; if (this.marsz.length) { const i = this.marsz[0], m = this.marsz; if (A.s[i] > zw + 4 || A.poz[i] < 9 + m.length || t - b.maT > 24) { for (const j of m) if (A.rola[j] === MARSZ) { A.rola[j] = ZWYKLY; A.rk[j] = A.poz[j] - this.poza; } this.marsz = []; b.maO = t; } return; }
    if (s > zw - 45 || t < (b.maO ?? 2) + 5 || (b.maN || 0) > 2) return; let naj = -1, k0 = 2.5; for (let d = 0; d < 22; d++) if (d !== 1 && d !== 8 && d !== 7 && d !== b.maD) { let n = 0; for (let i = 0; i < this.n; i++) if (A.druz[i] === d && !A.stan[i] && A.rola[i] === ZWYKLY && A.s[i] < s + 2 && A.s[i] > s - 24) n++; const k = n + this.los() * .9; if (k > k0) { k0 = k; naj = d; } }
    if (naj < 0) { b.maO = t; return; } const L = []; for (let i = 0; i < this.n; i++) if (A.druz[i] === naj && !A.stan[i] && A.rola[i] === ZWYKLY && A.s[i] < s + 6 && A.s[i] > s - 30) L.push(i); L.sort((x, y) => A.s[y] - A.s[x]); L.length = min(L.length, 5); for (const i of L) { A.rola[i] = MARSZ; A.nog[i] = max(A.nog[i], .75); A.cp[i] = max(A.cp[i], 4.4); }
    this.marsz = L; b.maD = naj; b.maT = t; b.maN = (b.maN || 0) + 1; let sr = 0; for (const i of L) sr += A.off[i]; this.korS = sr < 0 ? -1 : 1; this.zdarz('bokiem', DRUZYNY[naj].nazwa, null, L.length, A.s[L[0]]);
  }
  // Na wąskim komuś przed graczem kończą się nogi: im dalej z tyłu jedzie gracz, tym częściej. Wybór pada na tego, kto naprawdę ma ich najmniej.
  rwij(h, t) {
    const A = this.A, b = this.byl, J = this.J, s = this.ja.s; if (s < this.zw + 25 || this.sr[clamp(floor(s), 0, this.dr.n - 1)] < .065) return; const tyl = clamp((this.zGrupy - (this.akt === 1 ? 18 : 5)) / (this.akt === 1 ? 45 : 14), 0, 1); b.rwT ??= 6; if ((b.rwT -= h) > 0) return; let kto = -1, k0 = 9;
    for (let q = A.poz[J] - 1; q >= 0; q--) { const i = this.ord[q], d = A.s[i] - s; if (d > 13) break; if (A.stan[i] === 1 || A.stan[i] === 2) { b.rwT = 3; return; } if (i >= this.n || d < 2 || A.stan[i] || A.rola[i] !== ZWYKLY && A.rola[i] !== MARSZ || abs(A.off[i] - this.ja.off) > .95) continue; const k = A.nog[i] + d * .02; if (k < k0) { k0 = k; kto = i; } }
    if (kto < 0) { b.rwT = 1; return; } A.nog[kto] = min(A.nog[kto], .035); A.cp[kto] = min(A.cp[kto], this.akt === 1 ? 4.4 : 5); b.rwT = mix(30, 13, tyl) * this.ok(.8, 1.25);
  }
  // odskok zamienia się w ucieczkę, gdy się uda; kto nie ma nóg, wraca; w ucieczce też dają zmiany
  odjazd() {
    const A = this.A, L = this.ucK; for (let q = L.length - 1; q >= 0; q--) { const i = L[q]; if (A.rola[i] === SKOK && A.atk[i] <= 0) { if (this.glowna && A.s[i] < this.glowna.s + 7 && this.czas - this.ucT < 48) A.atk[i] = 2; else A.rola[i] = ODJAZD; } if (A.stan[i] === 2) { A.rola[i] = ZWYKLY; L.splice(q, 1); } }
    let pr = -1; for (const i of L) if (A.rola[i] === ODJAZD && (pr < 0 || A.s[i] > A.s[pr])) pr = i; if (pr >= 0 && A.czo[pr] > 12) { A.stan[pr] = 3; A.tst[pr] = 3.5; A.czo[pr] = 0; }
  }
  // Mortirolo: pociąg faworyta podkręca co rampę, na drugiej ktoś z wielkich rusza, potem wszyscy patrzą na siebie, na ostatniej idzie się do końca
  mortirolo(t, s0) {
    const A = this.A, b = this.byl, ja = this.ja, L = this.rampy, J = this.J, me = this.meta, wG = r => r.wP && !A.stan[r.i], kto = this.im.find(r => r.id === b.kto);
    for (const r of L) { if (!r.z && s0 > r.od - 4) { r.z = 1; this.zdarz('rampa', null, null, round(r.sl * 100), s0); } if (!r.j && ja.s > r.od - 45) { r.j = 1; this.mow(r.sl > .172 ? 'rampa_18' : 'rampa_16', 2); } }
    const at = L[1] || L[0] || { od: this.start + .4 * (me - this.start), do: this.start + .5 * (me - this.start) };
    if (!b.at && s0 > at.od + 6) {
      const K = ['salcedo', 'ocampo'].map(id => this.im.find(r => r.id === id)).filter(wG).sort((a, b) => A.nog[b.i] - A.nog[a.i]), r = K.length > 1 && this.los() < .35 ? K[1] : K[0]; b.at = t;
      if (r) { b.kto = r.id; b.mocny = this.los() < .5; /* połowa ataków dojeżdża do końca, połowa kończy się po 200 metrach */ this.skocz(r.i, this.ok(9, 13), this.ok(1.24, 1.34)); this.pytaj('atak', { czas: 5, a: ['Za nim', 'szarpnięcie'], b: ['Swoje tempo', 'dojść później'] }, 'pyt_atak_' + r.id); b.gon = t + this.ok(1.6, 3); }
    }
    if (b.gon && t > b.gon) { b.gon = 0; for (const r of this.ry) if (r !== kto && r.id !== 'lindner' && wG(r) && A.nog[r.i] > .45 && this.los() < .5) this.gon(r.i, kto.i); }
    if (kto && !b.solo && A.rola[kto.i] === SKOK && A.atk[kto.i] <= 0) { b.solo = t; A.rola[kto.i] = SOLO; if (!b.mocny) A.nog[kto.i] = min(A.nog[kto.i], .2); }
    if (kto && b.solo && !b.zwr && A.rola[kto.i] === SOLO) { if (!b.mocny && t - b.solo > 20) A.cp[kto.i] *= .9997; if (this.glowna.s > kto.s - 6 && t - b.solo > 6) { A.rola[kto.i] = ZWYKLY; b.zwr = t; this.zdarz('dogonil', this.imie(this.ord[A.poz[kto.i] + 1]) || 'faworyci', kto); } }
    if (kto && !b.atSk && t > b.at + 42) { b.atSk = 1; this.skutek('atak', clamp((ja.s - kto.s) / max(2, ja.v), -40, 40)); }
    // nikt nie chce prowadzić: dobry moment na odskok albo na oddech
    if (!b.ko && b.at && t > b.at + 30 && s0 > at.do + 25 && s0 < me - 170 && !this.wRampie(s0)) { b.ko = t; b.koS = this.doGlownej; for (const i of this.poc.kto) A.rola[i] = ZWYKLY; this.poc.kto = []; this.patrza = t + this.ok(13, 18); this.zdarz('ogladaja', null, null, null, s0); if (abs(b.koS) < 3) this.pytaj('kontra', { czas: 6, a: ['Kontra', 'sam pod wiatr'], b: ['Na kole', 'odpoczynek'] }); }
    if (b.ko && !b.koSk && t > b.ko + 34) { b.koSk = 1; this.skutek('kontra', b.koS - this.doGlownej); }
    // Sartori: tu czy na Stelvio
    const os = L[L.length - 1]; if (!b.sa && t > 25 && this.w.jest && this.pomocnik.sartori > 0 && !this.pomocnik.ciagnie && abs(this.w.s - ja.s) < 35 && (this.doGlownej > 3 && t > (b.at || 0) + 12 || os && ja.s > os.od - 70 && ja.s < os.do) && this.pytaj('sartori', { czas: 6, a: ['Sartori teraz', 'nie będzie go na Stelvio'], b: ['Zostaje na Stelvio', 'radzisz sobie sam'] })) { b.sa = t; b.saS = this.doGlownej; }
    if (b.sa && !b.saSk && t > b.sa + 30) { b.saSk = 1; this.skutek('sartori', b.saS - this.doGlownej); }
    // gracz sam odjeżdża: komuś się to nie podoba
    if (this.mocno > 1.1 && this.ruszyl < t - (s0 > me - 220 ? 9 : 20) && this.zGrupy <= 2 && this.wGrupieGracza !== 'ucieczka') { this.ruszyl = t; for (const r of this.ry) if (wG(r) && ja.s - r.s < 16 && A.nog[r.i] > .3 && this.los() < (this.patrza > t ? .3 : s0 > me - 220 ? .8 : r.id === 'lindner' ? .3 : .6)) this.gon(r.i, J); }
    // ucieczka dogoniona
    if (!b.zl && this.wU.length) { const U = this.wU.filter(i => i !== J && A.rola[i] === ODJAZD); if (!U.length || U.every(i => this.glowna.s > A.s[i] - 7)) { b.zl = t; for (const i of U) { A.rola[i] = ZWYKLY; A.rk[i] = this.poza + 12; } this.zdarz('zlapani', null, null, null, s0); this.dziennik[this.dziennik.length - 1].kto = this.uc.filter(r => r.jest).map(r => r.id); } }
    if (!b.kon && s0 > me - 130) { b.kon = 1; const r = this.im.find(q => q.id === 'salcedo'); if (wG(r) && A.nog[r.i] > .3 && A.rola[r.i] === ZWYKLY) this.skocz(r.i, 12, 1.16); } if (!b.koM && ja.s > me - 80 && this.doGlownej < 3) { b.koM = 1; this.mow('mortirolo_koniec', 2); }
  }
  wRampie(s) { return this.rampy.some(r => s > r.od - 15 && s < r.do + 10); }
  skocz(i, sek, ile) { const A = this.A; A.rola[i] = SKOK; A.stan[i] = 0; A.atk[i] = sek; A.atM[i] = ile; A.nog[i] = max(A.nog[i], .5); const r = this.imie(i); if (r) { r.ostA = this.czas; this.slad.ataki.push({ s: r.s, nazwa: r.nazwa }); this.zdarz('atak', r); } }
  gon(i, j) { const A = this.A; A.rola[i] = GONI; A.za[i] = j; this.zdarz('goni', this.imie(i), this.imie(j)); }

  // ---------- koledzy z drużyny ----------
  // Klawisz pomocy: najbliższy kolega wychodzi przed gracza, robi miejsce i ciągnie. Na Gavii Zorman i Galvani, na Mortirolo na końcu także Sartori, ale jego zmian zabraknie potem na Stelvio.
  pomoc() {
    const W = this.pomocnik, A = this.A, ja = this.ja; if (W.ciagnie || W.zostalo < 1 || ja.t !== null) return false; const ok = r => r.jest && !r.zuzyty && A.stan[r.i] !== 2 && r.s > ja.s - 16 && r.s < ja.s + 40, dal = r => r.s > ja.s ? (r.s - ja.s) * .5 : (ja.s - r.s) * 2, L = this.ek.filter(ok).sort((a, b) => dal(a) - dal(b)); let r = L[0]; if (!r && this.akt === 2 && W.sartori > 0 && ok(this.w)) { r = this.w; W.sartori--; this.odpowiedz('sartori', 'a'); } if (!r) return false;
    W.zostalo--; W.ciagnie = true; W.kto = r.id; W.sek = r === this.w ? 15 : 13; W.nazwa = r.nazwa; A.rola[r.i] = CIAGNIE; A.stan[r.i] = 0; A.nog[r.i] = 1; r.odT = this.czas; this.w2 = r.id; this.holS = abs(r.off - ja.off) > .4 ? sign(r.off - ja.off) : ja.off > 0 ? -1 : 1; this.zdarz('winda_rusza', r, ja, W.zostalo); this.mow(r.id + '_idzie', 4); return true;
  }
  koledzy(h, t) {
    const W = this.pomocnik, A = this.A, ja = this.ja, r = this.w2 && this.im.find(q => q.id === this.w2); for (const q of [...this.ek, this.w]) if (q.jest && q !== r && !q.zuzyty && A.stan[q.i] < 2) A.rk[q.i] = max(4, A.poz[this.J] - this.poza - (q === this.w ? 2 : 3)), A.bl[q.i] = q === this.w ? 5.5 : q === this.ek[0] ? 3.5 : 8; /* koledzy osłaniają lidera, więc jadą tuż przed nim */ if (!r) return; W.s = r.s; W.off = r.off; const d = r.s - ja.s;
    if (d > 1.6 && d < 7) W.sek -= h; else if (t - r.odT > 13) { W.ciagnie = false; W.zostalo++; if (r === this.w) W.sartori++; A.rola[r.i] = KOLEGA; this.w2 = null; return; }
    if (W.sek <= 0) { W.sek = 0; W.ciagnie = false; A.rola[r.i] = KOLEGA; A.stan[r.i] = 3; A.tst[r.i] = 6; if (r !== this.w) { r.zuzyty = true; A.nog[r.i] = .12; A.rk[r.i] = 150; } this.w2 = null; this.zdarz('winda_koniec', r, ja, W.zostalo); }
  }

  // ---------- decyzje ----------
  // Pytanie pada jak w słuchawce, odpowiada się nogami: kto w oknie naprawdę przyspieszy, wybiera `a`, kto nie, `b`.
  pytaj(id, { czas = 5, a, b }, klucz = 'pyt_' + id) { if (this.decyzja && this.decyzja.wybor === null) return false; this.decyzja = { id, nr: this.tn, pytanie: klucz, a: { nazwa: a[0], koszt: a[1] }, b: { nazwa: b[0], koszt: b[1] }, zostalo: czas, wybor: null }; Object.assign(this.rez, { dT: 0, dF: 0, dP: this.pozycja }); this.zdarz('pytanie', id, null, null, this.ja.s); this.mow(klucz, 4); return true; }
  odpowiedz(id, w) { const D = this.decyzja; if (!D || D.id !== id || D.wybor !== null) return; D.wybor = w; D.zostalo = 2.2; this.dec.push({ id, wybor: w, nazwa: D[w].nazwa[0].toLowerCase() + D[w].nazwa.slice(1), t: round(this.czas * 10) / 10, miejsce: this.pozycja, nogi: round(this.ja.nogi * 100) / 100, skutek: null }); this.zdarz('decyzja', id, w, null, this.ja.s); this.mow(`dec_${id}_${w}`, 3); }
  skutek(id, ile) { const d = this.dec.find(x => x.id === id && x.skutek === null); if (!d) return; d.skutek = round(ile * 10) / 10; this.zdarz('skutek', id, d.wybor, ile, this.ja.s); }
  pytania(h, t, bike) {
    const D = this.decyzja, R = this.rez, b = this.byl; if (D) { D.zostalo -= h; if (D.wybor !== null) { if (D.zostalo <= 0) this.decyzja = null; } else { const f = bike.moc / this.T1.tempo; R.dT += h; if (R.dT > .7 && (f > 1.1 || bike.calosc)) R.dF += h * (bike.calosc ? 2 : f > 1.2 ? 1.4 : 1); if (D.id === 'zwezenie' ? R.dF > 2.2 || R.dF > .8 && this.pozycja <= R.dP - 6 : D.id !== 'sartori' && R.dF > .9) this.odpowiedz(D.id, 'a'); else if (D.zostalo <= 0) this.odpowiedz(D.id, 'b'); } }
    if (this.akt === 1) { if (b.zw && !b.zwSk && t > b.zw + 26) { b.zwSk = 1; const d = this.dec.find(x => x.id === 'zwezenie'); if (d) this.skutek('zwezenie', d.miejsce - this.pozycja); } if (b.uc && !b.ucSk && t > b.uc + 34) this.skutekUcieczki(); }
  }
  skutekUcieczki() { this.byl.ucSk = 1; this.skutek('ucieczka', (this.wGrupieGracza === 'ucieczka' ? 1 : -1) * (this.przewagaUc || 0)); }

  // ---------- to, co w finale robi się inaczej ----------
  sledz() { }
  zaraz() { return 99; }
  zapisz() { }
  naMecie() { this.kom = []; if (this.byl.uc && !this.byl.ucSk) this.skutekUcieczki(); }
  naSzczycie() { }
  get miejsce() { return this.pozycja; }
  kiedy(r, s) { const i = floor(s); if (i < 0) return r.cz[0] + s / 5; return i + 1 > r.do ? this.czas : mix(r.cz[i], r.cz[i + 1], s - i); }
  obok(kier) { const a = this.ja; let n = null, d0 = 1e9; for (const r of this.im) { if (!r.jest) continue; const d = (r.s - a.s) * kier; if (d > 0 && d < d0) { d0 = d; n = r; } } return n && { id: n.id, nazwa: n.nazwa, kolor: n.kolor, m: d0, sek: d0 / max(2, kier > 0 ? a.v : n.v) }; }
  wynik() {
    if (this.wyn) return this.wyn; const ja = this.ja, tab = this.tabela(), w = { miejsce: this.pozycja, z: this.ilu - this.brak.size, podium: false, grupa: this.wGrupieGracza, strata: round(this.strataCzas() * 10) / 10, przewagaUc: this.przewagaUc, nogi: ja.nogi, dziury: this.slad.dziury, puscili: this.slad.puscili, decyzje: this.dec.map(x => ({ ...x })), premiaMiejsce: null, peleton: false, tabela: tab.map(({ id, nazwa, typ, kolor, gracz, t, tSzczyt, miejsce, strata }) => ({ id, nazwa, typ, kolor, gracz, t, tSzczyt, miejsce, strata })), zdanie: this.rada() }; if (ja.t !== null) this.wyn = w; return w;
  }
  rada() {
    const S = this.slad, zw = S.zwezenie, d = this.strataCzas(), pr = x => round(x * 100), n1 = this.ja.nogi; if (this.wGrupieGracza === 'ucieczka') return `Z ucieczką, ${round(-d)} s przed grupą. Kosztowało to ${pr(max(0, this.nogi0 - n1))}% nóg.`;
    if (d > 1.5) return S.bomby.length ? `Odcięcie zostawia Cię ${round(d)} s za grupą.` : zw > 40 ? `W zwężeniu ${zw}. miejsce, przed Tobą puściło ${S.puscili}. Stąd ${round(d)} s straty.` : `Dziura nie do zaspawania: ${round(d)} s straty do grupy.`;
    return zw ? `W zwężeniu ${zw}. miejsce, na końcu ${this.pozycja}. Zostało ${pr(n1)}% nóg.` : `W grupie, ${this.zGrupy}. miejsce. Zostało ${pr(n1)}% nóg.`;
  }
  wstan(bike) { const s = max(4, bike.s), kr = this.szer[floor(s)]; bike.reset(s, kr * .8); bike.typ = this.T1; bike.v = 2.6; }
  przejmij(bike) { this.zdarz('przejecie', this.ja, null, this.pozycja); this.kom = []; this.radDo = this.czas - 6; this.tv = false; bike.sufit = max(bike.sufit, .9); bike.bomba = min(bike.bomba, 1.5); if (bike.nogi < .4) { bike.nogi = .4; bike.pusto = false; } }

  // ---------- przewijanie transmisji ----------
  zrzut(bike, auto) { const Z = super.zrzut(bike, auto), pole = ['aku', 'grT', 'grupy', 'decyzja', 'dec', 'ucT', 'ucK', 'w2', 'pozycja', 'zGrupy', 'poza', 'wGrupieGracza', 'kand', 'kandT', 'przewagaUc', 'naKole', 'rampy', 'poc', 'rez', 'patrza', 'ruszyl', 'wU', 'korS', 'korF', 'marsz', 'holS', 'luzDo', 'czoDo', 'czolo', 'podp', 'zaGracza']; Z.X = Object.fromEntries(pole.map(k => [k, kopia(this[k])])); Z.T = Object.fromEntries(Object.entries(this.A).map(([k, v]) => [k, v.slice()])); Z.O = [...this.ord]; Z.cT = this.czoT.slice(); return Z; }
  wczytaj(Z, zr, bike, auto) { super.wczytaj(Z, zr, bike, auto); for (const k in Z.X) this[k] = kopia(Z.X[k]); for (const k in Z.T) this.A[k].set(Z.T[k]); this.ord = [...Z.O]; this.czoT.set(Z.cT); this.glowna = this.grupy.find(w => w.id === 'peleton' || w.id === 'faworyci'); }
}
