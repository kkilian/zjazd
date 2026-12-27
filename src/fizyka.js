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

// Typy kolarzy na wyścig: waga całości (kolarz z rowerem), opór i zysk ze schowania, moc własnego tempa i moc ataku.
// `zapas`: ile sekund ataku mieści pełny pasek nóg. `obroty`: od tej prędkości zaczyna brakować przełożenia.
export const KOLARZE = {
  goral: { id: 'goral', nazwa: 'Góral', opis: 'Lekki. Ucieka pod górę, w dół się broni.', waga: 68, cda: .3, tuck: .085, tempo: 392, moc: 515, zapas: 34, obroty: 12, gora: 5, dol: 2 },
  zjazdowiec: { id: 'zjazdowiec', nazwa: 'Zjazdowiec', opis: 'Rower aero. Przetrwaj podjazd, odrób w dół.', waga: 86, cda: .255, tuck: .1, tempo: 455, moc: 580, zapas: 32, obroty: 18, gora: 2, dol: 5 },
  wszechstronny: { id: 'wszechstronny', nazwa: 'Wszechstronny', opis: 'Bez słabych stron. Liczy się chwila ataku.', waga: 78, cda: .29, tuck: .095, tempo: 432, moc: 560, zapas: 32, obroty: 14.5, gora: 3, dol: 3 },
};
// Jedna fizyka nóg dla gracza i rywali. mocniej 0 = własne tempo (w dół bez pedałowania, rusza samo), 1 = pełny atak.
// pusto: kto wyjedzie nogi do zera, przez dłuższą chwilę nie ma ataku i jedzie wyraźnie słabiej, aż pasek wróci do PUSTO[1].
export const PUSTO = [.03, .3];
export function mocNog(T, nogi, mocniej, v, spadek, pusto = false) {
  const pod = Math.max(clamp((spadek + .045) / .045, 0, 1), .6 * clamp((6.6 - v) / 1.6, 0, 1)), wlasne = T.tempo * (pusto ? .86 : .95 + .05 * clamp(nogi / .3, 0, 1)), w = wlasne * pod;
  if (mocniej <= 0) return w * clamp(1 - (v - 14) / 6, 0, 1);
  const dno = Math.max(w, wlasne * .85); return (pusto ? dno : dno + (T.moc - dno) * mocniej * (.7 + .3 * clamp(nogi / .3, 0, 1))) * clamp(1 - (v - T.obroty) / 6, 0, 1);
}
// na kole i bez pedałowania nogi wracają szybciej, przy własnym tempie ledwo
export function nogiPo(T, nogi, moc, oslona, dt) {
  const nad = (moc - T.tempo) / (T.moc - T.tempo); return clamp(nogi + dt * (nad > .02 ? -nad / T.zapas : .0025 + .0055 * oslona + .0065 * clamp(1 - moc / T.tempo, 0, 1)), 0, 1);
}

// czułość kierownicy, dobrana w tools/test_skret.mjs
export const STER = { szybko: 9, wolno: 1.4, prog: .35, powrot: 3.2, kontra: 12, w0: 14 };
// obroty korby na sekundę: pod górę lekkie przełożenie, na szybkim twardsze
export const kadencja = v => clamp(1.12 + v * .045, 1.2, 1.75);
export class Rower {
  constructor(droga, typ = null) { this.dr = droga; this.p = {}; this.typ = (typeof typ === 'string' ? KOLARZE[typ] : typ) || null; this.reset(4); }
  reset(s, off = 1.4) {
    const p = this.dr.punkt(s, off, this.p); Object.assign(this, { x: p.px, y: p.py, z: p.pz, th: p.th, s, off, v: 2, fi: 0, dfi: 0, przod: 0, tyl: 0, tuck: 0, nogi: 1, puls: 96, poslizg: 0, uniesienie: 0, trzesie: 0, korba: 0, moc: 0, upadek: null, kolo: null, pusto: false, spadek: p.spadek, blokTyl: false, granP: .7, granT: .9, oslona: 0, ster: 0, ax: 0, otarcie: 0 });
  }
  // we: { skret -1..1, przod 0..1, tyl 0..1, pedal 0..1, tuck bool }
  krok(dt, we) {
    if (this.upadek) return;
    const dr = this.dr, p = dr.wez(this.s, this.p), v = Math.max(this.v, .01);
    const poza = Math.abs(this.off) - p.hw, naPoboczu = poza > 0;
    const mu = naPoboczu ? .75 : 1.12;
    // klamki mają opór: nacisk narasta, puszczenie jest szybkie
    const ku = (a, b, up, dn) => a + clamp(b - a, -dn * dt, up * dt);
    this.przod = ku(this.przod, we.przod, this.przod < .72 ? 2.4 : .3, 7); this.tyl = ku(this.tyl, we.tyl, this.tyl < .6 ? 2.6 : .42, 7);
    this.tuck = ku(this.tuck, we.tuck && we.przod + we.tyl < .1 ? 1 : 0, 2.6, 4);

    // --- wzdłuż ---
    const nach = Math.atan(p.spadek), cs = Math.cos(nach);
    const T = this.typ, W = T ? T.waga : M, cda = (T ? T.cda - T.tuck * this.tuck : .29 - .095 * this.tuck) * (1 - .32 * this.oslona), opor = .5 * RHO * cda * v * v / W;
    let moc = 0; if (T) moc = this.pedaluj(T, dt, we, v, p.spadek);
    else if (we.pedal > 0 && this.tuck < .5 && Math.abs(this.fi) < .42) { moc = 330 * we.pedal * (.35 + .65 * this.nogi) * clamp(1 - (v - 16) / 6, 0, 1); }
    this.moc = moc; if (!T) this.nogi = clamp(this.nogi + dt * (moc > 20 ? -.035 * moc / 330 : .022 + .02 * this.tuck), 0, 1);
    this.puls += ((moc > 20 ? T && moc < T.tempo * 1.03 ? 156 : 172 : 118) + v * 1.1 + (this.przod + this.tyl) * 6 - this.puls) * dt * .09;
    const naped = Math.min(moc / Math.max(v, 2.5) / W, 3.2);
    if (moc > 20) this.korba += dt * (T ? kadencja(v) : clamp(v / 2.1 / 2.6, .7, 2)) * Math.PI * 2;
    // hamulce: przód bierze większość, ale za mocno = lot przez kierownicę; tył łatwo blokuje
    const ayUz = v * v * Math.abs(p.k) * .6, zapas = Math.sqrt(Math.max(.12, 1 - (Math.min(ayUz, mu * G) / (mu * G)) ** 2));
    let aP = this.przod * 7.8; const limP = mu * G * .98 * zapas;
    let aT = this.tyl * 4.6; const obcT = clamp(1 - aP / (G * .78), .06, 1), limT = mu * G * .46 * obcT;
    const oba = this.przod > .3; this.blokTyl = !oba && aT > limT && v > 1.5 && this.tyl > .1; aT = Math.min(aT, this.blokTyl ? limT * .72 : limT); // oba naraz: tył nie blokuje
    if (aP > limP) { this.nadP = (this.nadP || 0) + dt; aP = limP; } else this.nadP = 0;
    const a = -G * Math.sin(nach) + naped - opor - CRR * G * cs * (naPoboczu ? 7 : 1) - (v > .05 ? aP + aT : 0);
    this.ax = a; this.v = Math.max(0, this.v + a * dt);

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

    // --- brzeg drogi: murek, bariera albo skała ---
    const lim = q.hw + .55 - .25;
    if (Math.abs(this.off) > lim) {
      const st = Math.sign(this.off); let rel = this.th - q.th; rel = Math.atan2(Math.sin(rel), Math.cos(rel)); const vn = v * Math.sin(rel) * st;
      if (vn > 7.2) return this.padnij(this.scena?.(this.s, st) || 'Poza drogą', 'Hamuj wcześniej, na prostej.', st);
      const t = dr.punkt(this.s, lim * st * .995); this.x = t.px; this.z = t.pz; this.th = q.th + Math.min(0, rel * st) * st; this.v *= 1 - clamp(1.5 * dt + Math.max(0, vn) * .045, 0, .3); this.otarcie = 1; if (this.fi * st > 0) { this.fi *= .9; this.dfi = 0; }
    }
  }
  // Wyścig: tempo własne idzie samo, klawisz to „mocniej”. Za czyimś kołem kolarz nie wjeżdża w nie, tylko odpuszcza (`kolo` ustawia wyscig.js).
  pedaluj(T, dt, we, v, spadek) {
    const pod = spadek > 0 || v < 6.6; let moc = 0; const mocniej = clamp(we.pedal, 0, 1);
    if (we.przod + we.tyl < .1 && this.przod + this.tyl < .25 && Math.abs(this.fi) < (pod ? .85 : .42) && (pod || this.tuck < .5)) {
      moc = mocNog(T, this.nogi, mocniej, v, spadek, this.pusto); if (this.kolo && !mocniej && spadek > -.03) moc *= clamp(1 - (v - this.kolo.v - (this.kolo.m - 3.6) * .6) * 1.6, 0, 1);
    }
    this.nogi = nogiPo(T, this.nogi, moc, this.oslona, dt); this.pusto = this.nogi < PUSTO[this.pusto ? 1 : 0]; return moc;
  }
  padnij(co, rada, strona = 0) { this.upadek = { co, rada, strona, v: this.v, t: 0 }; }
}

// Bezpieczna prędkość w danym miejscu, z zapasem na hamowanie. Dla bota testowego i podpowiedzi.
export function vBezp(dr, s, ay = 5.6, ham = 3.2) {
  let v = 40; const p = {};
  for (let d = 0; d < 110; d += 3) { dr.wez(s + d, p); const vk = Math.sqrt(ay / Math.max(Math.abs(p.k) * .86, .003)); v = Math.min(v, Math.sqrt(vk * vk + 2 * ham * Math.max(0, d - 3))); }
  return v;
}
