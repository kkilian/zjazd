// Fizyka zjazdu. Bez grafiki, żeby dało się ją przetestować w samym Node.
// Rower porusza się swobodnie po płaszczyźnie (x, z); droga mówi tylko, gdzie jest krawędź i jaki spadek.
export const G = 9.81;
const M = 80, RHO = 1.0, CRR = 0.005;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export class Droga {
  constructor(dane, meta, agrafki) { // dane: Float32Array [x, y, z, th, k, hw, bank] co 1 m
    this.d = dane; this.n = dane.length / 7; this.meta = meta; this.agrafki = agrafki;
  }
  wez(s, o = {}) {
    s = clamp(s, 0, this.n - 1.001); const i = Math.floor(s), f = s - i, d = this.d, a = i * 7, b = a + 7, m = q => d[a + q] + (d[b + q] - d[a + q]) * f;
    o.x = m(0); o.y = m(1); o.z = m(2); o.th = m(3); o.k = m(4); o.hw = m(5); o.bank = m(6); o.spadek = d[b + 1] - d[a + 1]; return o;
  }
  // punkt na drodze: s metrów od startu, off metrów w prawo od osi
  punkt(s, off, o = {}) { this.wez(s, o); o.px = o.x - Math.sin(o.th) * off; o.pz = o.z + Math.cos(o.th) * off; o.py = o.y + o.bank * off; return o; }
  // najbliższe s w okolicy poprzedniego (nigdy nie przeskakuje na sąsiednią nitkę serpentyny)
  rzut(x, z, s0, zasieg = 14) {
    let best = 1e9, bi = 0; const d = this.d, lo = Math.max(0, Math.floor(s0 - zasieg)), hi = Math.min(this.n - 2, Math.ceil(s0 + zasieg));
    for (let i = lo; i <= hi; i++) { const q = (d[i * 7] - x) ** 2 + (d[i * 7 + 2] - z) ** 2; if (q < best) { best = q; bi = i; } }
    const i = clamp(bi, 1, this.n - 2), tx = Math.cos(d[i * 7 + 3]), tz = Math.sin(d[i * 7 + 3]), ex = x - d[i * 7], ez = z - d[i * 7 + 2];
    return { s: i + clamp(ex * tx + ez * tz, -1, 1), off: -ex * tz + ez * tx };
  }
}

// Typy kolarzy na wyścig: waga całości (kolarz z rowerem), opór i zysk ze schowania, moc progowa (własne tempo), ile dokłada stukanie i jazda na całość.
// `zapas`: ile sekund stukania pełną mocą mieści pasek nóg. `obroty`: od tej prędkości zaczyna brakować przełożenia.
export const KOLARZE = {
  goral: { id: 'goral', nazwa: 'Góral', opis: 'Lekki. Ucieka pod górę, w dół się broni.', waga: 68, cda: .293, tuck: .087, tempo: 398, mocniej: .36, calosc: 1.7, zapas: 25, obroty: 12, gora: 5, dol: 2 },
  zjazdowiec: { id: 'zjazdowiec', nazwa: 'Zjazdowiec', opis: 'Ciężki i szybki. Przetrwaj podjazd, odrób w dół.', waga: 86, cda: .26, tuck: .1, tempo: 450, mocniej: .34, calosc: 1.72, zapas: 23.5, obroty: 18, gora: 2, dol: 5 },
  wszechstronny: { id: 'wszechstronny', nazwa: 'Wszechstronny', opis: 'Bez słabych stron. Liczy się chwila ataku.', waga: 78, cda: .29, tuck: .095, tempo: 432, mocniej: .35, calosc: 1.7, zapas: 24, obroty: 14.5, gora: 3, dol: 3 },
};
// Jedne nogi dla gracza i rywali. st: { nogi, sufit, glebia, bomba, pusto }, zmieniane w miejscu; zwraca moc w watach.
// pedal: 0 luz, .5 swoje tempo, 1 najmocniejsze stukanie. calosc: stójka, a po opróżnieniu nóg jeszcze REZERWA sekund na kredyt, za który przychodzi bomba.
export const REZERWA = 12, OSLONA = .38, PROCA = .55; // PROCA: w dół wyjście z koła z rozpędem, m/s² przez 3 s
export const swiezy = () => ({ nogi: 1, sufit: 1, glebia: 0, bomba: 0, pusto: false });
export function krecenie(T, st, pedal, calosc, limit, oslona, v, dt) {
  let f; const bomba = () => { st.bomba = st.glebia < .04 ? 0 : 4 + (REZERWA - 4) * st.glebia; st.sufit = Math.max(.7, st.sufit - .3 * st.glebia); st.glebia = 0; };
  if (st.glebia > 0 && !calosc) bomba();
  if (st.bomba > 0) { st.bomba = Math.max(0, st.bomba - dt); f = calosc || pedal > 0 ? .65 * Math.min(1, calosc ? 1 : pedal * 2) : 0; }
  else if (calosc) { f = T.calosc; if (st.nogi <= 0) { st.glebia += dt / REZERWA; f -= .3 * st.glebia; if (st.glebia >= 1) { st.glebia = 1; bomba(); } } }
  else { f = pedal <= .5 ? pedal * 2 : 1 + (pedal - .5) * 2 * T.mocniej * (.5 + .5 * Math.min(1, st.nogi / .25)); // na końcówce nóg stukanie daje coraz mniej
    if (st.pusto) f = Math.min(f, .8); }
  f = Math.min(f, limit) * clamp(1 - (v - T.obroty - (calosc ? 4 : 0)) / 6, 0, 1); // przy dużej prędkości brakuje przełożenia, w sprincie później
  st.nogi = clamp(st.nogi + dt * (f > 1.01 ? -(((f - 1) / .35) ** 1.3) / T.zapas : (.0105 * (1 - f) + .011 * oslona - .0016 * f * (1 - oslona)) * (T.odpocz ?? 1)), 0, st.sufit);
  st.pusto = st.nogi < (st.pusto ? .2 : .004); return f * T.tempo;
}

// czułość kierownicy, dobrana w tools/test_skret.mjs
export const STER = { szybko: 9, wolno: 1.4, prog: .35, powrot: 3.2, kontra: 12, w0: 14 };
// ile miejsca od osi zostawia tłum kibiców (dr.tlum: [{ od, do, pol }]); przed wejściem droga zwęża się przez 15 m
export function wTlumie(dr, s) { for (const t of dr.tlum || []) if (s > t.od - 15 && s < t.do) return s < t.od ? t.pol + (t.od - s) * .12 : t.pol; return 0; }
// obroty na minutę: rosną z prędkością i mocą, w stójce wolniej i ciężej
export const obroty = (v, f, stojka) => f < .03 ? 0 : clamp((stojka ? 50 : 56) + v * 4.4 + (f - 1) * (stojka ? 12 : 34), 48, 118);
export class Rower {
  constructor(droga, typ = null) { this.dr = droga; this.p = {}; this.sila = 1; this.typ = (typeof typ === 'string' ? KOLARZE[typ] : typ) || null; this.reset(4); }
  reset(s, off = 1.4) {
    const nogi = this.typ && this.upadek ? { nogi: this.nogi, sufit: this.sufit } : null; // po upadku nogi zostają takie, jakie były
    const p = this.dr.punkt(s, off, this.p); Object.assign(this, { x: p.px, y: p.py, z: p.pz, th: p.th, s, off, v: 2, fi: 0, dfi: 0, przod: 0, tyl: 0, tuck: 0, ...swiezy(), puls: 96, poslizg: 0, uniesienie: 0, trzesie: 0, korba: 0, moc: 0, upadek: null, kolo: null, naKole: null, hol: 0, zaKolem: 0, proca: 0, swiezosc: 0, pogon: 0, kadencja: 0, stojka: false, calosc: false, stoi: 0, spadek: p.spadek, blokTyl: false, granP: .7, granT: .9, oslona: 0, ster: 0, ax: 0, otarcie: 0, klepie: 0 }, nogi);
  }
  // we: { skret -1..1, przod 0..1, tyl 0..1, pedal 0..1, tuck bool, calosc bool }
  krok(dt, we) {
    if (this.upadek) return;
    const dr = this.dr, p = dr.wez(this.s, this.p), v = Math.max(this.v, .01);
    const poza = Math.abs(this.off) - p.hw, naPoboczu = poza > 0;
    const mu = naPoboczu ? .75 : 1.12;
    // klamki mają opór: nacisk narasta, puszczenie jest szybkie
    const ku = (a, b, up, dn) => a + clamp(b - a, -dn * dt, up * dt);
    this.przod = ku(this.przod, we.przod, this.przod < .72 ? 2.4 : .3, 7); this.tyl = ku(this.tyl, we.tyl, this.tyl < .6 ? 2.6 : .42, 7);
    this.tuck = ku(this.tuck, we.tuck && we.przod + we.tyl < .1 && !(this.typ && we.pedal > 0 && v < this.typ.obroty + 2) ? 1 : 0, 2.6, 4);

    // --- wzdłuż ---
    const nach = Math.atan(p.spadek), cs = Math.cos(nach);
    const T = this.typ, W = T ? T.waga : M, cda = (T ? T.cda - T.tuck * this.tuck : .29 - .095 * this.tuck) * (1 - (T ? OSLONA + .1 * this.hol : .32) * this.oslona), opor = .5 * RHO * cda * v * v / W;
    let moc = 0; if (T) moc = this.pedaluj(T, dt, we, v, p.spadek);
    else if (we.pedal > 0 && this.tuck < .5 && Math.abs(this.fi) < .42) { moc = 330 * we.pedal * (.35 + .65 * this.nogi) * clamp(1 - (v - 16) / 6, 0, 1); }
    this.moc = moc; if (!T) this.nogi = clamp(this.nogi + dt * (moc > 20 ? -.035 * moc / 330 : .022 + .02 * this.tuck), 0, 1);
    this.puls += ((moc > 20 ? T && moc < T.tempo * 1.03 ? 156 : 172 : 118) + v * 1.1 + (this.przod + this.tyl) * 6 - this.puls) * dt * .09;
    const naped = Math.min(moc * this.sila / Math.max(v, 2.5) / W, 3.2);
    if (T) { this.stoi += ((this.stojka ? 1 : 0) - this.stoi) * Math.min(1, dt * 4); this.kadencja += (obroty(v, moc / T.tempo, this.stojka) - this.kadencja) * Math.min(1, dt * 6); this.korba += dt * this.kadencja / 60 * Math.PI * 2; } else if (moc > 20) this.korba += dt * clamp(v / 2.1 / 2.6, .7, 2) * Math.PI * 2;
    // hamulce: przód bierze większość, ale za mocno = lot przez kierownicę; tył łatwo blokuje
    const ayUz = v * v * Math.abs(p.k) * .6, zapas = Math.sqrt(Math.max(.12, 1 - (Math.min(ayUz, mu * G) / (mu * G)) ** 2));
    let aP = this.przod * 7.8; const limP = mu * G * .98 * zapas;
    let aT = this.tyl * 4.6; const obcT = clamp(1 - aP / (G * .78), .06, 1), limT = mu * G * .46 * obcT;
    const oba = this.przod > .3; this.blokTyl = !oba && aT > limT && v > 1.5 && this.tyl > .1; aT = Math.min(aT, this.blokTyl ? limT * .72 : limT); // oba naraz: tył nie blokuje
    if (aP > limP) { this.nadP = (this.nadP || 0) + dt; aP = limP; } else this.nadP = 0;
    const a = -G * Math.sin(nach) * (T && nach > 0 ? 1 - .18 * this.hol : 1) + naped - opor - CRR * G * cs * (naPoboczu ? 7 : 1) - (v > .05 ? aP + aT : 0) + (T && nach < 0 && this.proca > 0 && (we.tuck || we.calosc || we.pedal > .6) ? PROCA : 0);
    this.ax = a; this.v = Math.max(T && nach > 0 && this.przod + this.tyl < .1 ? Math.min(1.5, this.v + dt) : 0, this.v + a * dt);

    // koło tylne w powietrzu -> OTB
    const prog = 5.5 * cs + G * Math.sin(nach) * .45 + 3.3 * this.tyl, mom = aP - prog;
    this.uniesienie = clamp(this.uniesienie + (mom > 0 ? mom * .42 : mom * .9 - 1.4) * dt, 0, 1.2);
    if (this.uniesienie > .95 && v > 2) return this.padnij('Przez kierownicę', 'Sam przedni przewraca. Oba naraz są bezpieczne.');

    // ile wolno ścisnąć w tej chwili (0..1), dla wskaźników: te same progi, które wyżej i niżej kończą się upadkiem
    this.granP = Math.min(prog / 7.8, Math.abs(this.fi) > .4 ? limP / 7.8 : 1.2); this.granT = oba ? 1.2 : limT / 4.6;

    // --- w poprzek ---
    // Skręca tylko gracz: bez klawiszy rower się prostuje i jedzie, gdzie patrzy. Nacisk narasta, więc krótkie stuknięcie to mała poprawka.
    const maxFi = Math.atan(mu * .98);
    this.akt = Math.abs(we.skret) > .1 ? 1 : Math.max(0, (this.akt ?? 1) - dt / 6); // czy ktoś w ogóle kieruje (rywal czeka tylko na grających)
    // Klawisz działa od razu do połowy, dalej pogłębia się powoli. Po puszczeniu pochylenie schodzi łagodnie, przeciwny klawisz zdejmuje je szybko.
    const S = STER, wsk = we.skret, m = this.ster; let tem; if (we.wprost) tem = 14; /* palec i pad: pochylenie idzie dokładnie za ręką */ else if (wsk * m < 0 || Math.abs(m) < 1e-3 && wsk) tem = S.kontra; else if (Math.abs(wsk) < Math.abs(m)) tem = S.powrot; else tem = Math.abs(m) < S.prog ? S.szybko : S.wolno;
    this.ster += clamp(wsk - m, -tem * dt, tem * dt); const zakres = clamp(.16 + v * .075, .2, maxFi), cel = this.ster * zakres;
    const w0 = clamp(S.w0 - v * .13, 5, 14); this.dfi += ((cel - this.fi) * w0 * w0 - 2 * .92 * w0 * this.dfi) * dt; this.fi += this.dfi * dt;
    // skręt = pochylenie; przy małej prędkości ogranicza promień skrętu kierownicy
    let kap = G * Math.tan(this.fi) / Math.max(v * v, 5.2); kap = clamp(kap, -.3, .3);
    const ay = v * v * Math.abs(kap), razem = Math.hypot(ay, naPoboczu ? a * .6 : (aP * .9)) / (mu * G);
    this.poslizg += ((razem > .97 ? (razem - .97) * 5 : 0) + (this.blokTyl ? .2 + Math.abs(this.fi) * 1.4 : 0) - this.poslizg * 2.6) * dt;
    if (this.nadP > .9 && Math.abs(this.fi) > .5) return this.padnij('Uciekło przednie koło', 'W pochyleniu nie dokręcaj przedniego.');
    if (this.poslizg > .95) return this.padnij(this.blokTyl ? 'Zarzuciło tył' : 'Zabrakło przyczepności', this.blokTyl ? 'Tylny się zablokował. Hamuj przed zakrętem.' : 'Za szybko w zakręt.');
    this.th += v * kap * (1 - .35 * clamp(this.poslizg, 0, 1)) * dt;
    this.x += Math.cos(this.th) * v * dt; this.z += Math.sin(this.th) * v * dt;
    const r = dr.rzut(this.x, this.z, this.s); this.s = r.s; this.off = r.off;
    const q = dr.punkt(this.s, this.off, this.p); this.spadek = q.spadek; this.y = q.py;
    this.trzesie = naPoboczu ? clamp(v / 14, 0, 1) : clamp((v - 11) / 34, 0, .4); this.otarcie = Math.max(0, this.otarcie - dt * 3);

    // kibice: nie przewracają, tylko oddają do środka i trochę zwalniają
    if (this.typ) { const w = wTlumie(dr, this.s), st = Math.sign(this.off), e = w ? Math.abs(this.off) - (w - .3) : 0; this.klepie = clamp(this.klepie + (e > 0 ? 5 : -2.5) * dt, 0, 1);
      if (e > 0) { const m = Math.min(e, (.6 + e * 5) * dt), rel = Math.atan2(Math.sin(this.th - q.th), Math.cos(this.th - q.th)); this.x += Math.sin(q.th) * m * st; this.z -= Math.cos(q.th) * m * st; this.off -= m * st; if (rel * st > 0) this.th -= rel * Math.min(1, 5 * dt); this.v *= 1 - Math.min(.5, .12 + e * .5) * dt; } }
    // --- brzeg drogi: murek, bariera albo skała ---
    const lim = q.hw + .55 - .25;
    if (Math.abs(this.off) > lim) {
      const st = Math.sign(this.off); let rel = this.th - q.th; rel = Math.atan2(Math.sin(rel), Math.cos(rel)); const vn = v * Math.sin(rel) * st;
      if (vn > 7.2) return this.padnij(this.scena?.(this.s, st) || 'Poza drogą', 'Hamuj wcześniej, na prostej.', st);
      const t = dr.punkt(this.s, lim * st * .995); this.x = t.px; this.z = t.pz; this.th = q.th + Math.min(0, rel * st) * st; this.v *= 1 - clamp(1.5 * dt + Math.max(0, vn) * .045, 0, .3); this.otarcie = 1; if (this.fi * st > 0) { this.fi *= .9; this.dfi = 0; }
    }
  }
  // Wyścig: moc tylko z pedałowania. Trzymając swoje tempo za czyimś kołem, nie wjeżdża się w nie: nogi same odpuszczają (`kolo` ustawia wyscig.js).
  pedaluj(T, dt, we, v, spadek) {
    const pod = spadek > 0 || v < 6.6; let pedal = clamp(we.pedal, 0, 1), calosc = !!we.calosc, limit = 9; if (we.calosc === undefined) pedal = pedal ? 1 : pod ? .5 : 0; // main.js sprzed drugiej rundy
    if (we.przod + we.tyl > .1 || this.przod + this.tyl > .25 || Math.abs(this.fi) > (pod ? .85 : .42) || !pod && this.tuck > .5) { pedal = 0; if (!pod) calosc = false; }
    if (this.kolo && !calosc && pedal <= .56 && spadek > -.03) limit = clamp(1 - (v - this.kolo.v - (this.kolo.m - 3.4) * .6) * 1.6, 0, 1);
    this.calosc = calosc && this.bomba <= 0; this.stojka = this.calosc || !!we.wstan && pedal > 0 && this.bomba <= 0 && v < 9; const bylo = this.nogi; let moc = krecenie(this.sila > 1 ? this.mocny(T) : T, this, pedal, calosc, limit, this.oslona * (1 + this.hol), v, dt);
    // Świeżość: kto jechał lekko i bez osłony, ten potem dłużej wytrzymuje mocne tempo i szybciej odzyskuje siły.
    this.swiezosc = clamp(this.swiezosc + dt * (moc < T.tempo * .8 && this.oslona < .4 && this.bomba <= 0 && spadek > .02 ? (1 - moc / T.tempo / .8) / 16 : moc > T.tempo * 1.02 ? -1 / 32 : -1 / 150), 0, 1);
    if (this.swiezosc > 0) { const d = this.nogi - bylo; this.nogi = clamp(this.nogi + d * (d < 0 ? -.45 : 1) * this.swiezosc, 0, this.sufit); if (pedal >= .5 && moc > 20 && spadek > .02) moc += T.tempo * .05 * this.swiezosc; }
    // zza koła wychodzi się z rozpędem: w dół robi to opór, pod górę krótka premia
    if (this.oslona > .6) this.zaKolem += dt; else if (this.oslona < .35) { if (this.zaKolem > 2 - 1.4 * this.pogon) this.proca = (spadek > .02 ? 2.5 : spadek < -.02 && v > 9 ? 3.2 : 0) * (1 + this.pogon); this.zaKolem = 0; }
    if (this.proca > 0) { this.proca -= dt; if (moc > 20 && spadek > .02) moc += T.tempo * .12; } return moc;
  }
  // `sila`: ile razy mocniejszy jest gracz w siodle niż Zaręba w transmisji. Więcej napędu za ten sam wysiłek, mocniejsze stukanie i dłuższy zapas nóg. `moc` zostaje miarą wysiłku, więc progi ataku i licznik działają bez zmian.
  mocny(T) { if (this.zT !== T || this.zS !== this.sila) { this.zT = T; this.zS = this.sila; this.silny = { ...T, mocniej: T.mocniej + .10, zapas: T.zapas * 1.3 }; } return this.silny; }
  padnij(co, rada, strona = 0) { this.upadek = { co, rada, strona, v: this.v, t: 0 }; }
}

// Bezpieczna prędkość w danym miejscu, z zapasem na hamowanie. Dla bota testowego i podpowiedzi.
export function vBezp(dr, s, ay = 5.6, ham = 3.2) {
  let v = 40; const p = {};
  for (let d = 0; d < 110; d += 3) { dr.wez(s + d, p); const vk = Math.sqrt(ay / Math.max(Math.abs(p.k) * .86, .003)); v = Math.min(v, Math.sqrt(vk * vk + 2 * ham * Math.max(0, d - 3))); }
  return v;
}
