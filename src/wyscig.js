// Ucieczka: pięciu rywali, pomocnik, peleton z tyłu i radio dyrektora. Bez grafiki poza modelami z przekazanej funkcji `zrob`, więc działa w samym Node.
// Rywale mają te same nogi, wagę i opór co gracz (krecenie w fizyka.js). Różni ich głowa: kto kiedy atakuje, kto przesadza i jak odważnie hamuje.
import { G, KOLARZE, krecenie, swiezy, obroty, OSLONA, wTlumie, vBezp } from './fizyka.js';
export { KOLARZE };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, f) => a + (b - a) * f;
// dol: jak blisko granicy jedzie zakręty; wpadka: szansa, że raz na zjazd przestrzeli agrafkę
export const RYWALE = [
  { id: 'kozica', nazwa: 'Kozica', typ: 'goral', kolor: 0xd8431f, dol: .81, wpadka: .15 },
  { id: 'swistak', nazwa: 'Świstak', typ: 'goral', kolor: 0x2f7d4f, dol: .79, wpadka: .15 },
  { id: 'kamikadze', nazwa: 'Kamikadze', typ: 'zjazdowiec', kolor: 0xe0a80d, dol: .9, wpadka: .65 },
  { id: 'kula', nazwa: 'Kula', typ: 'zjazdowiec', kolor: 0x1f5fb0, dol: .855, wpadka: .3 },
  { id: 'zegarek', nazwa: 'Zegarek', typ: 'wszechstronny', kolor: 0x7a3f98, dol: .83, wpadka: .1 },
];
export const NAST = {
  grupa: 5.2, // W/kg spokojnej grupy pod górę
  dzien: .012, dop: 1, dobry: 1.05, // poziom zjazdu rywali; o ile idzie za graczem, który zjeżdża wolniej niż `dobry` (miara: this.klasa)
  luz: .3, luzOd: .8, luzDo: 9, // czołówka odpuszcza najwyżej o tyle; od ilu sekund przewagi (razy cierpliwość rywala) i po ilu dalszych w pełni
  poscig: .08, // o tyle odważniej jadą ci, którzy gonią prowadzącego gracza
  towarzysz: .86, // tak wolno (względem grupy) czeka na podjeździe najbliższy z przodu, gdy gracz zostaje sam
  kryzys: [.8, .6], // szansa, że pierwszy i drugi z rywali zapłaci na zjeździe za podjazd
  ciagnie: 15, tempoWindy: 1.17, zyskWindy: .08, // sekundy jednej zmiany, tempo względem gracza, ile sekund zysku zostaje z każdej sekundy na holu
  peleton: 45, naSzczycie: 25, naMecie: 13, // ile sekund ma mieć peleton
};

// Wszystko, co mówi dyrektor. Skończona lista, bo zdania są nagrane głosem: zmiana tekstu to nowe nagranie.
export const KOMUNIKATY = {
  start: 'Sześciu z przodu, peleton goni. Siadaj komuś na koło.',
  atak_kozica: 'Kozica atakuje! Siadaj na koło!',
  atak_swistak: 'Świstak skacze! Siadaj na koło!',
  atak_kamikadze: 'Kamikadze rusza w dół! Trzymaj jego koło!',
  atak_kula: 'Kula rusza w dół! Trzymaj jej koło!',
  tempo_zegarek: 'Zegarek dyktuje równe tempo. To jest koło dla Ciebie.',
  pusc_nogi: 'Atakują. Nie goń, jedź swoje.',
  pusc_dol: 'Atakują. Puść ich, swoje odrobisz w dół.',
  atak_dziura: 'Jest dziura! Nie oglądaj się, dociągnij!',
  atak_kolo: 'Siedzą Ci na kole. Odpuść i skocz jeszcze raz.',
  kolo_kozica: 'Kozica wiezie się na Twoim kole.',
  kolo_swistak: 'Świstak wiezie się na Twoim kole.',
  kolo_kamikadze: 'Kamikadze wiezie się na Twoim kole. Zgub go teraz.',
  kolo_kula: 'Kula wiezie się na Twoim kole. Zgub ją teraz.',
  kolo_zegarek: 'Zegarek wiezie się na Twoim kole.',
  odpada: 'Jeden odpada. Nie czekaj.',
  odpada_kamikadze: 'Kamikadze odpada! Dołóż, bo w dół wróci!',
  odpada_kula: 'Kula odpada! Dołóż, bo w dół wróci!',
  bomba_kozica: 'Kozica przesadziła! Teraz, jedź!',
  bomba_swistak: 'Świstak przesadził! Teraz, jedź!',
  szeroko: 'Szeroko w agrafce! Bierz go, teraz!',
  szeroko_kamikadze: 'Kamikadze szeroko w agrafce! Teraz!',
  szeroko_kula: 'Kula szeroko w agrafce! Teraz!',
  nogi_sa: 'Nogi masz pełne. Czekaj na swój moment.',
  nogi_puste: 'Nogi puste. Siadaj na koło i oddychaj.',
  glebia: 'Jeszcze trochę! Jeszcze trochę! Dociągnij!',
  bomba_ja: 'Odcięło. Kręć lekko, to minie.',
  tunel_wejdz: 'Za chwilę zwężenie! Na czoło, teraz!',
  tunel_kolo: 'Zaraz zwężenie w tłumie. Nie zgub koła!',
  tunel_pierwszy: 'Masz pierwsze miejsce w tłumie! Nikt Cię nie minie!',
  sto: 'Sto metrów do premii! Wszystko, co masz!',
  premia_1: 'Premia jest Twoja! Słyszysz ich? A teraz w dół!',
  premia_2: 'Drugie miejsce na premii. Teraz w dół!',
  premia_dalej: 'Szczyt. Oddychaj. Etap wygrywa się na dole.',
  zapas_5: 'Pięć sekund zapasu. Płynnie, bez szarpania.',
  zapas_10: 'Dziesięć sekund zapasu! Płynnie, bez szarpania.',
  strata_5: 'Pięć sekund do czoła. Odrabiaj na hamowaniach.',
  strata_10: 'Dziesięć sekund do czoła. Jeszcze ich dopadniesz!',
  strata_20: 'Dwadzieścia sekund do czoła. Po kolei, jeden za drugim.',
  prowadzisz: 'Prowadzisz! Spokojna głowa!',
  plecy_kamikadze: 'Kamikadze na plecach! Zamknij środek!',
  plecy: 'Siedzi Ci na plecach! Zamknij środek!',
  blisko: 'Masz go na wyciągnięcie ręki. Cierpliwie.',
  peleton_20: 'Peleton dwadzieścia sekund. Nie zwalniaj.',
  peleton_10: 'Peleton dziesięć sekund! Jedź!',
  peleton_ma: 'Peleton dojechał. Trzymaj się z przodu!',
  peleton_dziura: 'Znowu masz dziurę nad peletonem! Jedź!',
  peleton_lapie: 'Peleton łyka kolejnego. Nie daj się.',
  winda_masz: 'Masz Windę. Zawołaj, to pociągnie.',
  winda_idzie: 'Winda wychodzi! Siadaj mu na koło!',
  winda_koniec: 'Winda dalej nie jedzie. Teraz już sam charakter.',
  winda_wraca: 'Winda czeka na Ciebie. Bierz jego koło!',
  winda_odpadl: 'Winda został z tyłu. Jedziesz bez niego.',
  kilometr_przod: 'Ostatni kilometr i prowadzisz! Nie oglądaj się!',
  kilometr_tyl: 'Ostatni kilometr! Masz nogi, to teraz!',
  finisz: 'Trzysta metrów! Teraz albo wcale!',
  upadek: 'Wstawaj, nic się nie stało! Jedź!',
  meta_1: 'Jest! Masz to! Ucieczka udana!',
  meta_podium: 'Podium! Świetna robota!',
  meta_dalej: 'Meta. Już wiem, gdzie to odrobimy.',
};
const sekundy = x => `${Math.max(.1, x).toFixed(1).replace('.', ',')} s`;

export class Wyscig {
  // modele powstają tylko tutaj; typ gracza to zwykłe pole, można je zmienić przed nowy()
  constructor(dr, scena, { id, szczyt, typ, zrob, ziarno } = {}) {
    this.dr = dr; this.id = id; this.szczyt = szczyt; this.typ = (typeof typ === 'string' ? KOLARZE[typ] : typ) || KOLARZE.wszechstronny; this.ziarno = ziarno; this.p = {}; this.q = {};
    this.poz = 0; try { this.poz = clamp(+localStorage.getItem(`zjazd.${id}.poziom`) || 0, -4, 10); } catch { /* bez pamięci zaczyna od zera */ }
    const n = dr.n, d = dr.d; this.vb = new Float32Array(n); this.sr = new Float32Array(n); // prędkość graniczna i wygładzony spadek, policzone raz
    for (let i = 0; i < n; i++) { this.vb[i] = vBezp(dr, i + 2, 6.4, 4); const a = Math.max(0, i - 12), b = Math.min(n - 1, i + 12); this.sr[i] = (d[b * 7 + 1] - d[a * 7 + 1]) / (b - a); }
    this.wz = this.wzorzec(); const nowy = (r, typ) => { const k = scena && zrob ? zrob(scena, r.kolor, typ === 'goral') : null; if (k) k.g.rotation.order = 'YXZ'; return { ...r, k, T: KOLARZE[typ], gracz: false, cz: new Float32Array(n) }; };
    this.ja = { id: 'gracz', nazwa: 'Ty', typ: this.typ.id, kolor: 0xf6f3ea, gracz: true, cz: new Float32Array(n) }; this.ry = RYWALE.map(r => nowy(r, r.typ));
    this.w = nowy({ id: 'winda', nazwa: 'Winda', typ: 'wszechstronny', kolor: 0xf6f3ea, pomocnik: true }, 'wszechstronny'); this.w.T = { ...KOLARZE.wszechstronny, mocniej: .8, calosc: 2.4 }; /* na swoje 15 s daje z siebie wszystko */ this.pomocnik = { nazwa: 'Winda', kolor: 0xf6f3ea, zostalo: 3, ciagnie: false, sek: 0, s: 0, off: 0, odpadl: false };
    this.jada = [this.ja, ...this.ry]; this.wsz = [...this.jada, this.w]; this.nowy(4, null);
  }
  // jak szybko zjeżdża przeciętny z rywali: miara, po której widać, czy graczowi trzeba trochę poczekać
  wzorzec() {
    const w = new Float32Array(this.dr.n), T = KOLARZE.wszechstronny, h = .04; let s = this.szczyt, v = 6; for (let t = 0; s < this.dr.n - 2 && t < 1500; t += h) { const i = Math.floor(s), sl = this.dr.d[i * 7 + 8] - this.dr.d[i * 7 + 1], c = this.vb[i] * .84, P = v < c - 1 ? T.tempo * clamp(1 - (v - T.obroty) / 6, 0, 1) : 0; v = Math.max(3, Math.min(c < v ? Math.max(c, v - 6.5 * h) : c, v + (-G * Math.sin(Math.atan(sl)) - .049 + P / v / T.waga - .5 * (T.cda - T.tuck * .6) * v * v / T.waga) * h)); s += v * h; for (let k = i; k <= s && k < w.length; k++) w[k] = v; }
    return w;
  }
  los() { return (this.z = this.z * 16807 % 2147483647) / 2147483647; }
  ok(a, b) { return a + (b - a) * this.los(); }

  nowy(s, bike, ziarno = this.ziarno) {
    this.z = ziarno ? 1 + (ziarno * 7919) % 2147483645 : 1 + Math.floor(Math.random() * 2147483645); for (let i = 0; i < 5; i++) this.los();
    this.start = s; this.czas = 0; this.premia = null; this.kom = []; this.ostR = -9; this.wyn = null; this.poSzczycie = null; this.zryw = null; this.mocno = 0; this.zHolu = 0; this.klasa = 1.03; /* 1 = gracz zjeżdża jak rywale */ this.ja.typ = this.typ.id; this.byl = {};
    this.slad = { pust: null, kolo: 0, pod: 0, upadki: [], ataki: [], pelne: 0, bomby: [], nogiSz: 1 }; this.tunel = this.dr.tlum?.[0]?.od ?? this.szczyt - 170;
    const L = this.szczyt - s; let st = -1; this.stromo = s + L * .5; for (let i = Math.round(s + L * .42); i < s + L * .62; i++) { let k = 0; for (let q = 0; q < 80; q += 8) k += this.sr[Math.min(this.dr.n - 1, i + q)]; if (k > st) { st = k; this.stromo = i; } }
    // gracz zamyka grupę: z siodła widać całą piątkę, a na wprost do 7 m nikogo; Winda za nim
    const szyk = { swistak: [4.4, -1.7], kozica: [7.4, .1], kamikadze: [9.4, -1.4], kula: [11.8, .05], zegarek: [14, -1.1], winda: [-3, -.9] }, dzien = NAST.dzien + this.ok(-.06, .045); // raz ucieczka jest mocniejsza, raz słabsza
    for (const r of this.wsz) { const [ds, bok] = szyk[r.id] || [0, 0];
      Object.assign(r, swiezy(), { s: s + ds, v: bike ? bike.v : 0, off: 1.4 + bok + (r.gracz ? 0 : this.ok(-.1, .1)), fi: 0, vf: 0, atak: false, stojka: false, stoi: 0, slaby: false, t: null, tSzczyt: s > this.szczyt ? 0 : null, korba: this.los() * 6, kadencja: 0, moc: 0, tuck: 0, oslona: 0, spadek: 0, miejsce: 1, strata: 0 });
      r.do = Math.floor(r.s); for (let m = 0; m <= r.do; m++) r.cz[m] = (m - r.s) / 5.3; }
    if (bike) { this.ja.s = bike.s; this.ja.off = bike.off; Object.assign(bike, swiezy(), { kolo: null, naKole: null, hol: 0, oslona: 0 }); }
    this.pierwszy = this.los() < .6 ? 'swistak' : 'kozica'; // kto otwiera zabawę
    for (const r of this.wsz) if (!r.gracz) Object.assign(r, { tryb: 'grupa', ile: this.ok(0, 5), zmianaPo: this.ok(11, 16), strona: 0, tS: 0, cel: null, dno: this.los() < .2 ? 0 : this.ok(.08, .2), forma: r.dol + dzien + this.ok(-.025, .025) + .014 * this.poz, dl: 0, falaT: 0, fala: 1, luz: r.typ === 'goral' ? this.ok(0, 4) : this.ok(0, 7),
      kryzys: 9, przestrzal: this.los() < r.wpadka ? this.ok(r.id === 'kamikadze' ? .35 : .1, .93) : 9, postoj: 0, sprint: this.ok(.15, .4), ustap: 0, plan: this.plan(r, L).filter(a => a.s > s + 20), blad: this.los() < .55 ? this.ok(.12, .9) : 9, odp: 0, wP: false, lapany: false, zr: null, tz: null, dyk: 0, przesada: this.los() < (r.typ === 'goral' ? .35 : 0) ? this.ok(.45, 1) : 0 });
    for (const sz of NAST.kryzys) if (this.los() < sz) this.ry[[0, 0, 1, 1, 4][Math.floor(this.los() * 5)]].kryzys = this.ok(.15, .6); // ktoś zwykle płaci za podjazd, czasem dwóch
    Object.assign(this.pomocnik, { zostalo: 3, ciagnie: false, sek: 0, odpadl: false }); Object.assign(this.w, { tryb: 'za', forma: .9, czeka: false });
    this.peloton = { s: s - NAST.peleton * 5.3, v: 5.3, sek: NAST.peleton, zlapal: false }; this.progi = [20, 10]; if (s < this.szczyt) this.mow('start', 1); this.klatka(0, bike, 0, false);
  }
  // Gdzie kto atakuje: zależy od charakteru, a dokładne miejsce co przejazd trochę inne. Trzy sceny podjazdu: pierwszy skok, atak na najbardziej stromym, walka o wejście w tłum.
  plan(r, L) {
    const s = this.start, sz = this.szczyt, tu = this.tunel, skok = this.pierwszy === r.id ? [{ s: s + this.ok(250, 350), dl: this.ok(8, 11) }] : [];
    if (r.id === 'kozica') return [...skok, { s: this.stromo + this.ok(-30, 40), dl: this.ok(14, 20) }, { s: tu - this.ok(25, 60), dl: 10, calosc: true }];
    if (r.id === 'swistak') return [...skok, { s: tu - this.ok(60, 130), dl: 15 }, { s: tu - this.ok(5, 30), dl: 9, calosc: true }];
    if (r.id === 'kamikadze') return [{ s: sz + this.ok(5, 40), dl: this.ok(9, 14) }];
    if (r.id === 'kula') return [{ s: sz + this.ok(60, 260), dl: this.ok(8, 12) }];
    return [];
  }

  klatka(dt, bike, czas, jedzie) {
    const ja = this.ja, w = this.w;
    if (bike) { ja.s = bike.s; ja.v = bike.upadek ? 0 : bike.v; ja.off = bike.off; ja.nogi = bike.nogi; ja.fi = bike.fi; ja.moc = bike.moc; ja.slaby = bike.pusto || bike.bomba > 0; ja.stojka = !!bike.stojka; }
    if (jedzie && dt > 0 && bike) { const n = Math.ceil(dt / .021), h = dt / n; for (let i = 1; i <= n; i++) this.krok(h, bike, czas - dt + h * i); this.sledz(dt, bike, czas); }
    else if (bike && this.czas === 0) for (const r of this.wsz) if (!r.gracz) r.v = bike.v;
    this.pomocnik.s = w.s; this.pomocnik.off = w.off;
    for (const r of this.wsz) { if (!r.k) continue; const q = this.dr.punkt(r.s, r.off, this.p), g = r.k.g; g.visible = Math.abs(r.s - ja.s) < 420 && !(r.pomocnik && this.pomocnik.odpadl && r.s < ja.s - 60); g.position.set(q.px, q.py, q.pz); g.rotation.set(Math.atan(q.spadek) * .95, -q.th - Math.PI / 2, -r.fi); r.k.klatka(dt, r); }
  }

  krok(h, bike, t) {
    const ja = this.ja, dr = this.dr, w = this.w; this.czas = t;
    // Koło gracza. Strefa: 1 do 7 m za czyimś kołem, łagodnie na brzegach. `kolo` mówi nogom gracza, do kogo się dopasować.
    let kolo = null, os = 0, kto = null; for (const o of this.wsz) { const d = o.s - ja.s, bok = Math.abs(o.off - ja.off); if (o === ja || d <= .5 || d > 9) continue; const x = clamp((d - 1.2) / .8, 0, 1) * clamp((8 - d) / 2.5, 0, 1) * clamp((1.05 - bok) / .35, 0, 1); if (x > os) { os = x; kto = o; }
      if ((bok < .85 || o.tryb === 'zmiana' && bok < 1.9 && d < 5) && !(o === w && w.tryb !== 'ciagnie') && (!kolo || d < kolo.m)) kolo = { v: o.v, m: d }; }
    bike.oslona = clamp(bike.oslona + (os - bike.oslona) * h * 3, 0, 1); bike.kolo = kolo; bike.naKole = os > .4 ? kto.nazwa : bike.oslona < .3 ? null : bike.naKole;
    this.zHolu += h * bike.hol; bike.hol += ((kto === w && w.tryb === 'ciagnie' ? os : 0) - bike.hol) * Math.min(1, h * 3);
    const T = this.typ, mocny = bike.moc > T.tempo * 1.14 && ja.s < this.szczyt; this.mocno = mocny ? this.mocno + h : 0; ja.atak = this.mocno > .4;
    if ((this.mocno > 1 || bike.hol > .6 && w.tryb === 'ciagnie' && ja.s < this.szczyt) && !(this.zryw?.kto === ja && t - this.zryw.t < 9)) this.zryw = { kto: ja, t };
    // gracz sam między grupami to nuda: najbliższy z przodu (jeśli nie atakuje) zostaje jego towarzyszem
    this.kompan = null; if (ja.s < this.szczyt && ja.tSzczyt === null) { let k = null, tuz = false; for (const r of this.ry) { const d = r.s - ja.s; if (d < 0 ? d > -14 : d < 5) tuz = true; if (d > 0 && r.s < this.szczyt && (!k || r.s < k.s)) k = r; } if (!tuz && k && k.s - ja.s < 90) this.kompan = k; }
    for (const r of this.ry) this.jedz(r, h, t, bike); this.winda(h, t, bike);
    // Zderzenie nikogo nie przewraca: z tyłu zwalnia do prędkości rywala, bok w bok delikatnie rozpycha.
    if (!bike.upadek) for (const r of this.wsz) { if (r === ja) continue; const d = r.s - ja.s; if (Math.abs(d) > 1.8) continue; if (d > 0 && d < 1.75 && Math.abs(r.off - ja.off) < .5 && bike.v > r.v) { if (bike.v > r.v + 1.2) bike.otarcie = Math.max(bike.otarcie, .5); bike.v = Math.max(r.v, bike.v - 14 * h); }
      const bok = ja.off - r.off, e = .5 - Math.abs(bok); if (Math.abs(d) < 1.5 && e > 0 && Math.abs(ja.off) < dr.wez(ja.s, this.q).hw) { const m = Math.sign(bok || 1) * Math.min(e, 1.6 * h); bike.x -= Math.sin(this.q.th) * m; bike.z += Math.cos(this.q.th) * m; ja.off += m; bike.otarcie = Math.max(bike.otarcie, .3); } }
    for (const r of this.wsz) { const m = Math.min(dr.n - 1, Math.floor(r.s)); while (r.do < m) r.cz[++r.do] = t; if (r === w) continue; if (r.tSzczyt === null && r.s >= this.szczyt) { r.tSzczyt = t; (this.premia ||= []).push({ nazwa: r.nazwa, kolor: r.kolor, gracz: r.gracz }); if (r.gracz) this.naSzczycie(); } if (r.t === null && r.s >= dr.meta) { r.t = t; if (r.gracz) this.naMecie(); } }
    this.gon(h, t);
  }

  jedz(r, h, t, bike) {
    const dr = this.dr, p = dr.wez(r.s, this.p), i = Math.min(dr.n - 1, Math.floor(r.s)), T = r.T, ja = this.ja, sl = p.spadek; r.spadek = sl;
    let prz = null, dp = 1e9, tylny = 1e9; for (const o of this.wsz) { if (o === r) continue; const d = o.s - r.s; if (d > 0 && d < dp) { dp = d; prz = o; } else if (d <= 0 && !o.gracz && !o.pomocnik && -d < tylny) tylny = -d; } const zaMna = r.s - ja.s;
    const wdol = r.s > this.szczyt || sl < -.02, przewaga = ja.t === null && r.s > ja.s ? t - this.kiedy(r, ja.s) + this.zHolu * NAST.zyskWindy : 0; // to, co dała Winda, ma zostać: rywale nie dociskają dlatego, że gracz się zbliżył
    r.slaby = r.pusto || r.bomba > 0; r.falaT -= h; if (r.falaT <= 0) { r.falaT = this.ok(4, 8); r.fala = this.ok(.975, 1.02); }
    // Komuś, kto wyraźnie odpadł i zjeżdża wolniej od rywali, czołówka trochę odpuszcza; za prowadzącym graczem pościg ryzykuje więcej, ale tylko dopóki ma go w zasięgu (do 16 s).
    const luz = bike.akt > 0 ? clamp((przewaga - r.luz * NAST.luzOd) / NAST.luzDo, 0, 1) * (r.s > this.szczyt ? clamp((NAST.dobry - this.klasa) / .1, 0, 1) : 1) : 0, goni = ja.t === null && r.s < ja.s && this.miejsce === 1 ? clamp(4 - (t - this.kiedy(ja, r.s)) / 4, 0, 1) : 0;
    let nac = 0, limit = 9, vMax = 60, linia, wyprz = false, calosc = false; // nac: 0 swoje tempo, 1 najmocniejsze stukanie
    if (r.t !== null) { vMax = Math.max(4.5, this.vb[i] * .8 - (r.s - dr.meta) * .06); linia = 1.2; }
    else if (wdol) {
      const post = (r.s - this.szczyt) / (dr.meta - this.szczyt), finisz = r.s > dr.meta - 1000; let tem = (r.forma * (1 - NAST.dop * clamp(NAST.dobry - this.klasa, 0, .16)) + NAST.poscig * goni - (post > r.kryzys ? .18 : 0) + (finisz && r.nogi > .2 ? .03 : 0)) * r.fala * (1 - NAST.luz * luz); if (post > r.blad) { r.blad = 9; r.dl = this.ok(2.2, 3.6); } if (r.dl > 0) { r.dl -= h; tem *= .72; }
      // przestrzelona agrafka: szeroko do krawędzi, prawie stop, i od nowa
      if (post > r.przestrzal && this.vb[i] < 8.5) { r.przestrzal = 9; r.postoj = this.ok(2.6, 4.4); r.szer = -Math.sign(p.k || 1); if (zaMna > 0 && zaMna < 130) this.mow(KOMUNIKATY['szeroko_' + r.id] ? 'szeroko_' + r.id : 'szeroko', 3); }
      this.atakuj(r, h, t); if (r.atak) tem *= 1.03; vMax = this.vb[i] * tem; if (r.postoj > 0) { r.postoj -= h; vMax = Math.min(vMax, 2.2); }
      if (r.v > vMax - 1) limit = 0; else if (r.nogi > (r.atak || finisz ? 0 : r.sprint + .25 * luz) && r.v < T.obroty + 2) nac = 1; // na ostatnim kilometrze kto ma nogi, ten rusza
      wyprz = true; linia = r.postoj > 0 ? r.szer * (p.hw - .6) : clamp(dr.wez(r.s + 6 + r.v * .5, this.q).k * 16, -1, 1) * (p.hw - 1.1);
    } else {
      this.atakuj(r, h, t); this.reaguj(r, t); vMax = this.vb[i] * .97; const u = (r.s - this.start) / (this.szczyt - this.start), sam = dp > 9 || prz.tryb === 'zmiana'; linia = clamp(1.1 - dr.wez(r.s + 7, this.q).k * 5, -(p.hw - .9), p.hw - .9);
      if (r.tryb === 'atak') { nac = 1; calosc = r.calosc; wyprz = true; }
      else if (r.tryb === 'goni') { const d = r.cel.s - r.s; if (r.nogi < r.dno || d > 42 || t - r.odK > 40) r.tryb = 'tempo'; else { nac = d > 2.4 ? clamp((d - 2.4) * .35 + (r.cel.v - r.v) * .8, 0, 1) : 0; calosc = r.cel.stojka && d > 3.5 && r.nogi > .35 && r.typ !== 'zjazdowiec'; wyprz = prz !== r.cel || d > 5; if (d < 4 && !r.cel.atak && t - r.odK > 5) r.tryb = 'tempo'; } }
      else if (r.tryb === 'zmiana') { r.ile += h; if (tylny > 7 && dp > 2.3 && (zaMna > 3 || zaMna < 0) && Math.abs(r.off - prz?.off) < .6 || r.ile > 14) { r.tryb = 'grupa'; r.ile = 0; } if (tylny < 7) linia -= 1.6; else if (zaMna > 0 && zaMna < 3.4) linia = r.off; else if (prz) linia = prz.off; }
      else if (r.tryb === 'grupa') { if (sam) { r.ile += h; if (r.ile > r.zmianaPo && tylny < 5) { r.tryb = 'zmiana'; r.ile = 0; r.zmianaPo = this.ok(11, 16); } } else r.ile = 0; if (r.id === 'zegarek' && u > .3 || dp > 14 && dp < 160) r.tryb = 'tempo'; }
      else if (r.tryb === 'tempo') { wyprz = true; // kto ma zapas, dokłada, żeby nie zgubić koła; Zegarek jedzie swoje aż do końcówki
        const zapas = r.typ === 'zjazdowiec' ? .5 : r.typ === 'goral' ? .35 : u > .75 ? .4 : 2; if (dp > 3 && dp < 45 && r.nogi > zapas) nac = .3;
        if (r.id === 'zegarek' && !r.dyk && zaMna > 2 && zaMna < 25 && t > 30) { r.dyk = 1; this.mow('tempo_zegarek', 1); } }
      if (nac === 0 && !sam && r.tryb !== 'zmiana') { const g = prz.v - r.v + (dp - 2.4) * .5; if (g > 0 && r.nogi > .3 && dp < 9) nac = clamp(g * .5, 0, .4); if ((prz.gracz || prz.pomocnik) && prz.v < this.wGrupie(r.s) - .3 && dp < 5) wyprz = true; }
      if (nac === 0) { const gr = T.waga * NAST.grupa / T.tempo; if (r.tryb === 'grupa' && r.v > 4) limit = gr; if (r.tryb === 'zmiana') limit = gr * (r.ile > 1.8 || tylny > 4 ? .88 : 1); } // najpierw zjeżdża w bok, potem zwalnia
      limit *= 1 + .006 * this.poz - .05 * luz; // pierwsze 250 m grupa jedzie razem; potem ostatni z przodu czeka na towarzystwo, gdy gracz zostaje sam: we dwóch jest lżej
      if (r.s < this.start + 250 && zaMna > 12 && !r.atak) vMax = Math.min(vMax, Math.max(t < 20 ? 2.4 : this.wGrupie(r.s) * .8, ja.v + .3 - (zaMna - 12) * .12));
      if (r === this.kompan && !r.atak) { vMax = Math.min(vMax, Math.max(this.wGrupie(r.s) * NAST.towarzysz, ja.v + (4 - zaMna) * .08)); }
      if (wTlumie(dr, r.s) && !(prz && prz.v < 3.2)) wyprz = false; // w tłumie gęsiego
    }
    this.poprzek(r, h, linia, p, wdol, wyprz, prz, dp, bike); if (r.ustap) vMax = Math.min(vMax, Math.max(3, r.v - r.ustap)); // brak miejsca obok: odpuszcza i chowa się za
    this.rusz(r, h, vMax, r.bomba > 0 ? .5 : .5 + .5 * nac, calosc, limit, wdol && nac === 0, p);
  }
  // wspólne dla rywali i Windy: koło przed nosem, moc, opór, hamowanie
  rusz(r, h, vMax, pedal, calosc, limit, chowa, p) {
    const T = r.T, dr = this.dr, sl = p.spadek; let os = 0;
    for (const o of this.wsz) { const d = o.s - r.s; if (o === r || d <= 0 || d > 12) continue; const bok = Math.abs(o.off - r.off); if (bok < 1.05) os = Math.max(os, clamp((8 - d) / 2.5, 0, 1)); if (bok < (o.tryb === 'zmiana' ? .6 : .78)) vMax = Math.min(vMax, Math.max(0, o.v + (d - 2.1 - (sl < -.02 ? o.v * .06 : 0)) * (d < 2.1 ? 2.5 : .9))); }
    r.oslona += (os - r.oslona) * Math.min(1, h * 3); r.tuck += ((chowa && r.v > T.obroty && r.v < vMax - .5 ? 1 : 0) - r.tuck) * Math.min(1, h * 3); if (r.v > vMax) limit = Math.min(limit, clamp(1 - (r.v - vMax) * 3, 0, 1));
    const bylo = r.bomba, P = krecenie(T, r, pedal, calosc, limit, r.oslona, r.v, h); r.stojka = calosc && r.bomba <= 0; r.stoi += ((r.stojka ? 1 : 0) - r.stoi) * Math.min(1, h * 4); if (r.bomba > bylo + 1 && !r.pomocnik) { const d = r.s - this.ja.s; if (d > -8 && d < 70 && KOMUNIKATY['bomba_' + r.id]) this.mow('bomba_' + r.id, 3); }
    const n = Math.atan(sl), a = -G * Math.sin(n) + Math.min(P / Math.max(r.v, 2.5) / T.waga, 3.2) - .5 * (T.cda - T.tuck * r.tuck) * (1 - OSLONA * r.oslona) * r.v * r.v / T.waga - .049 * Math.cos(n), luzem = r.v + a * h;
    r.v = Math.max(0, luzem > vMax ? Math.max(vMax, r.v - 6.5 * h) : luzem); r.moc = P; r.kadencja += (obroty(r.v, P / T.tempo, r.stojka) - r.kadencja) * Math.min(1, h * 6); r.korba += h * r.kadencja / 60 * Math.PI * 2;
    r.s = Math.min(dr.n - 3, r.s + r.v * h); const fi = Math.atan(r.v * r.v * p.k / G) * .9 + r.vf * .07; r.fi += (clamp(fi, -.8, .8) - r.fi) * Math.min(1, h * 7);
  }
  // z jaką prędkością jedzie w tym miejscu spokojna grupa
  wGrupie(s) { return NAST.grupa / (G * Math.max(.01, this.sr[clamp(Math.floor(s), 0, this.dr.n - 1)]) + .1); }

  atakuj(r, h, t) {
    if (r.atak) { r.zostalo -= h; const dno = r.calosc ? 0 : r.dno; if (r.zostalo <= 0 || (r.nogi <= dno && !(r.calosc && r.glebia < r.przesada)) || (r.typ === 'goral' && r.s > this.szczyt + 15)) { r.atak = r.calosc = false; r.tryb = 'tempo'; } return; }
    const a = r.plan[0]; if (!a || r.s < a.s) return; r.plan.shift(); if (r.nogi < (a.calosc ? .06 : .35) || r.bomba > 0) return;
    // o wejście w tłum na stojąco walczy tylko ten, kto ma jeszcze kogo wyprzedzić albo kogo się bać
    if (a.calosc && this.wsz.some(o => o.s > r.s + 26 && !o.pomocnik)) return;
    r.atak = true; r.tryb = 'atak'; r.calosc = !!a.calosc; r.zostalo = a.dl + (a.calosc ? 12 * r.przesada : 0); if (r.s < this.szczyt) { this.zryw = { kto: r, t }; if (!a.calosc) this.slad.ataki.push({ nazwa: r.nazwa, s: this.ja.s, nogi: this.ja.nogi, r }); } this.mowAtak(r);
  }
  // cudzy atak: goni, komu pasuje i kto ma z czego; reszta puszcza
  reaguj(r, t) {
    const z = this.zryw; if (!z || z.kto === r || z === r.zr) return; if (r.tz !== z) { r.tz = z; r.zegarT = t + this.ok(.5, 1.3); return; } if (t < r.zegarT || z.kto.s < r.s - 2 && t - z.t < 12) return; r.zr = z; if (r.atak) return;
    const d = z.kto.s - r.s, u = (r.s - this.start) / (this.szczyt - this.start); if (d < -6 || d > 40) return;
    const szansa = z.kto.gracz && r.nogi > .4 ? (r.typ === 'goral' ? .9 : r.id === 'zegarek' ? .5 : .35) : r.typ === 'goral' ? (r.nogi > .5 ? .7 : .15) : r.typ === 'zjazdowiec' ? (r.nogi > .6 && u > .72 ? .25 : .08) : .1;
    if (this.los() < szansa) { r.tryb = 'goni'; r.cel = z.kto; r.odK = t; r.dno = this.ok(.15, .4); } else if (r.tryb !== 'zmiana' && (d > 6 || u > .38)) r.tryb = 'tempo';
  }

  // w poprzek drogi: własna linia, omijanie, odstęp od sąsiadów
  poprzek(r, h, c, p, wdol, wyprz, prz, dp, bike) {
    const ja = this.ja, tl = wTlumie(this.dr, r.s), kr = Math.min(p.hw - .55, tl ? tl - .4 : 9); let lo = -kr, hi = kr; r.tS -= h; if (tl) c = clamp(c, -.5, .5);
    if (!wdol && prz && dp < 9 && !wyprz && prz.tryb !== 'zmiana') c = prz.off; // rząd na kole
    // ktoś wolniejszy na drodze: wybór strony, potem chwila konsekwencji
    if (prz && dp < 3.5 + Math.max(0, r.v - prz.v) * 1.6 + (wyprz ? 1.5 : 0) && (wyprz || prz.tryb === 'zmiana') && Math.abs(c - prz.off) < 1.15) {
      if (r.tS <= 0 || !r.strona) { const L = prz.off + kr, P = kr - prz.off; let st = r.off < prz.off ? -1 : 1; if ((st < 0 ? L : P) < 1.1) st = -st; for (const o of this.wsz) if (o !== r && o !== prz && Math.abs(o.s - r.s - 1) < 3.5 && Math.abs(o.off - prz.off - st * 1.15) < .8) { st = -st; break; } if ((st < 0 ? L : P) >= 1.0) { r.strona = st; r.tS = 1.6; } else r.strona = 0; }
      c = r.strona ? prz.off + r.strona * 1.2 : prz.off;
    } else if (r.tS <= 0) r.strona = 0;
    // gracz z tyłu, szybszy: rywal nie blokuje (poza tłumem, tam nie ma gdzie)
    const zt = r.s - ja.s; if (!r.pomocnik && !tl && zt > 0 && zt < (wdol ? 9 : 4.5) && bike.v > r.v + (wdol ? -.5 : .5) && Math.abs(c - ja.off) < 1.2) { const st = ja.off > 0 ? -1 : 1; c = ja.off + (Math.abs(r.off - ja.off) > .5 ? Math.sign(r.off - ja.off) : st) * 1.3; }
    // sąsiedzi: kto jest obok, zostaje po swojej stronie; przed graczem nikt nie zajeżdża bliżej niż 3 m
    let ciasno = 0; for (const o of this.wsz) { if (o === r) continue; const d = o.s - r.s, bok = r.off - o.off; if (d > 2.1 || d < (o.gracz ? r.pomocnik ? -2.2 : -3.1 : -2.1) || Math.abs(bok) < .5 && Math.abs(d) > 1.75) continue;
      const st = Math.abs(bok) > .05 ? Math.sign(bok) : o.off > 0 ? -1 : 1, g = o.off + st * (o.gracz ? .95 : .82); if (st < 0) hi = Math.min(hi, g); else lo = Math.max(lo, g); if ((g * st > kr || lo > hi) && d > -.6) ciasno = Math.max(ciasno, .5, r.v - o.v + .7); }
    if (lo > hi) c = clamp((lo + hi) / 2, -kr, kr); else c = clamp(clamp(c, lo, hi), -kr, kr); r.ustap = ciasno;
    const pilne = r.off < lo - .02 || r.off > hi + .02, m = pilne ? 2.6 : wdol || r.tryb === 'idzie' ? 1.7 : .9; r.vf = clamp((c - r.off) * (pilne ? 5 : 1.3), -m, m) * Math.min(1, r.v / 4); r.off += r.vf * h; if (Math.abs(r.off) > kr) r.off -= Math.sign(r.off) * Math.min(Math.abs(r.off) - kr, 1.4 * h);
  }

  // --- pomocnik ---
  // Winda wychodzi przed gracza i ciągnie. Zwraca false, gdy nie może (już ciągnie, nie ma zmian, jest za daleko).
  pomoc(sam = false) {
    const w = this.w, W = this.pomocnik; if (W.odpadl || W.zostalo < 1 || W.ciagnie || w.tryb === 'idzie' || this.ja.t !== null || Math.abs(w.s - this.ja.s) > 45) return false;
    W.zostalo--; W.ciagnie = true; W.sek = NAST.ciagnie; w.tryb = 'idzie'; w.szuka = 0; w.odT = this.czas; this.mow(sam ? 'winda_wraca' : 'winda_idzie', 4); return true;
  }
  winda(h, t, bike) {
    const w = this.w, W = this.pomocnik, ja = this.ja, dr = this.dr, p = dr.wez(w.s, this.p), i = Math.min(dr.n - 1, Math.floor(w.s)), d = w.s - ja.s, wdol = w.s > this.szczyt || p.spadek < -.02, lezy = !!bike.upadek; w.spadek = p.spadek; w.slaby = W.odpadl;
    let v, linia, limit = 9, c = this.vb[i] * (wdol ? clamp(.86 + (this.klasa - 1) * .8, .74, .96) : .97); w.nogi = w.sufit = 1; w.pusto = false; w.glebia = w.bomba = 0;
    if (lezy) { if (W.ciagnie) { W.ciagnie = false; W.zostalo++; w.tryb = 'za'; } w.czeka = W.zostalo > 0; }
    else if (w.czeka) { w.czeka = false; if (Math.abs(d) < 45) this.pomoc(true); }
    const tor = wdol ? clamp(dr.wez(w.s + 6 + w.v * .5, this.q).k * 16, -1, 1) * (p.hw - 1.1) : clamp(.9 - dr.wez(w.s + 7, this.q).k * 5, -(p.hw - .9), p.hw - .9);
    if (W.odpadl) { v = wdol ? c * .8 : 4.2; linia = p.hw - .7; limit = .8; }
    else if (w.tryb === 'idzie') { v = ja.v + clamp((3.6 - d) * 1.3, .8, 3.4); // wychodzi tą stroną, po której jest luźniej, i co chwilę sprawdza, czy nadal
      if ((w.szuka -= h) <= 0) { w.szuka = 1.2; let L = p.hw - .55, P = p.hw - .55; for (const o of this.wsz) { const x = o.s - w.s; if (o === w || x < -1 || x > 7) continue; if (o.off < ja.off + .3) L = Math.min(L, o.off + p.hw - .55); if (o.off > ja.off - .3) P = Math.min(P, p.hw - .55 - o.off); } w.strona = P >= L ? 1 : -1; w.tor = w.strona > 0 ? p.hw - .55 - Math.max(0, P - 1.1) * .6 : -(p.hw - .55) + Math.max(0, L - 1.1) * .6; }
      linia = d < 2.3 ? w.tor : ja.off; if (d > 2.4) { w.tryb = 'ciagnie'; w.tor = w.off; } else if (t - w.odT > 14) { w.tryb = 'za'; w.strona = 0; W.ciagnie = false; W.zostalo++; } }
    else if (w.tryb === 'ciagnie') {
      // tempo ponad własnym gracza, ale nigdy nie odjeżdża: trzyma 3 do 4 m przed jego kołem
      W.sek -= h; const G0 = this.typ.tempo / this.typ.waga * NAST.tempoWindy * clamp(bike.moc / this.typ.tempo, 1, 1.32), cel = wdol ? 60 : G0 / (G * Math.max(.012, this.sr[i]) + .11); v = Math.min(cel, ja.v + (3.7 - d) * .9 + (wdol ? .3 : .15)); w.tor = mix(w.tor ?? w.off, tor, Math.min(1, h * .8)); linia = w.tor;
      if (W.sek <= 0) { W.sek = 0; W.ciagnie = false; w.tryb = 'schodzi'; w.strona = 0; if (W.zostalo === 0) { W.odpadl = true; this.mow('winda_koniec', 3); } }
    } else if (w.tryb === 'schodzi') { v = Math.max(3, ja.v - 1.3); w.strona ||= ja.off > .2 ? -1 : 1; linia = ja.off + w.strona * 1.25; if (d < -2.4) { w.tryb = 'za'; w.strona = 0; } }
    else { // wiezie się za graczem; gdy ktoś już siedzi na tym kole, ustawia się za nim
      const zajete = this.ry.some(r => r.s < ja.s - .6 && r.s > ja.s - 4 && Math.abs(r.off - ja.off) < .9), cel = zajete ? -5.6 : -2.9; v = lezy ? clamp((cel - d) * .8, 0, 6) : ja.v + (cel - d) * .6; linia = d > -1.5 ? ja.off + (w.off > ja.off ? 1.2 : -1.2) : Math.abs(d) < 12 ? ja.off : tor;
      if (d < -140 && !lezy) { W.odpadl = true; this.mow('winda_odpadl', 2); }
    }
    if (w.tryb !== 'ciagnie' && w.tryb !== 'idzie') w.tor = w.off; let prz = null, dp = 1e9; for (const o of this.wsz) { const x = o.s - w.s; if (o !== w && x > 0 && x < dp) { dp = x; prz = o; } }
    this.poprzek(w, h, linia, p, wdol, w.tryb === 'idzie' || w.tryb === 'ciagnie' || prz !== ja, prz, dp, bike); if (w.ustap) v = Math.min(v, Math.max(2.5, w.v - w.ustap));
    v = Math.max(0, Math.min(v, c)); if (w.v > v - .05) limit = Math.min(limit, clamp((G * Math.max(0, p.spadek) + .1) * w.T.waga * v / w.T.tempo * (1 - (w.v - v) * 2), 0, 1.6)); this.rusz(w, h, v, 1, w.tryb === 'idzie' && !wdol, limit, wdol && w.v > 12, p);
  }

  gon(h, t) {
    const P = this.peloton, ja = this.ja, sz = this.szczyt, i = clamp(Math.floor(P.s), 0, this.dr.n - 1); if (ja.t !== null && P.zlapal) return;
    // jednego albo dwóch z ucieczki łyka, następnemu depcze po piętach: inaczej na mecie nie byłoby się z kim ścigać
    let hamulec = 99, zl = 0; for (const r of this.ry) if (r.wP) zl++; if (zl > 1 && P.sek > 8) for (const r of this.ry) if (!r.wP && r.t === null && r.s < ja.s && r.s - P.s < 14) hamulec = Math.min(hamulec, r.v + (r.s - P.s - 7) * .3);
    const cel = P.s < sz ? mix(NAST.peleton, NAST.naSzczycie, clamp((P.s - this.start) / (sz - this.start), 0, 1)) : mix(NAST.naSzczycie, NAST.naMecie, clamp((P.s - sz) / (this.dr.meta - sz), 0, 1));
    const pod = P.s < sz, v0 = P.s < 0 ? 5.5 : this.sr[i] > -.02 ? clamp(5.5 / (G * Math.max(0, this.sr[i]) + .08), 4, 11) : this.vb[i] * .9, v = Math.min(v0 * clamp(1 + (P.sek - cel) * (pod ? .011 : .024), pod ? .95 : .74, pod ? 1.05 : 1.06), 17, hamulec);
    P.v += clamp(v - P.v, -6 * h, 1.2 * h); P.s += P.v * h; if (P.s > ja.s - 5) { P.s = ja.s - 5; P.v = ja.v; if (!P.zlapal && t > 5) { P.zlapal = true; this.mow('peleton_ma', 4); } }
    P.sek = Math.max(0, t - (P.s <= this.start ? (P.s - this.start) / 5.3 : this.kiedy(ja, P.s))); if (P.zlapal && P.sek > 4) { P.zlapal = false; this.mow('peleton_dziura', 3); }
    for (const r of this.ry) if (r.t === null && r.s < P.s + 2) { if (!r.wP) { r.wP = true; if (P.sek > 2 && !r.lapany) { r.lapany = true; this.mow('peleton_lapie', 1); } } r.s = P.s + 2; r.v = Math.max(r.v, P.v); } else if (r.s > P.s + 12) r.wP = false;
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
  mow(klucz, waga = 1) { if (!KOMUNIKATY[klucz] || this.ja.t !== null && !klucz.startsWith('meta')) return; const t = klucz.split('_')[0]; this.kom = this.kom.filter(k => k.waga > waga || k.t !== t && waga < 3); this.kom.push({ t, klucz, tekst: KOMUNIKATY[klucz], waga, o: this.czas }); }
  // najwyżej jedno zdanie na 7 s; w zakrętach zjazdu i zaraz za przełęczą cisza
  radio() {
    this.kom = this.kom.filter(k => this.czas - k.o < 2.5 + k.waga * 2); const k = this.kom[0], ja = this.ja; if (!k || this.czas - this.ostR < 7 && k.t !== 'meta') return null;
    if (ja.t === null && k.waga < 4 && ja.s > this.szczyt && (this.poSzczycie && this.czas < this.poSzczycie || Math.abs(ja.fi) > .3 || this.vb[Math.min(this.dr.n - 1, Math.floor(ja.s + ja.v))] < ja.v * 1.1)) return null;
    this.kom.shift(); this.ostR = this.czas; return { t: k.t, klucz: k.klucz, tekst: k.tekst };
  }
  mowAtak(r) {
    const d = r.s - this.ja.s; if (r.s > this.szczyt) { if (d > -12 && d < 60) this.mow('atak_' + r.id, 2); return; } if (d < -15 || d > 60 || r.calosc) return;
    this.mow(d > 30 || this.ja.nogi < .35 ? 'pusc_nogi' : this.typ.id === 'zjazdowiec' && this.szczyt - r.s < 350 ? 'pusc_dol' : 'atak_' + r.id, 2);
  }
  naSzczycie() {
    const m = this.premia.length; this.slad.nogiSz = this.ja.nogi; this.mow(m === 1 ? 'premia_1' : m === 2 ? 'premia_2' : 'premia_dalej', 4); this.poSzczycie = this.czas + 13;
  }
  naMecie() { const m = this.miejsce; this.kom = []; this.mow(m === 1 ? 'meta_1' : m < 4 ? 'meta_podium' : 'meta_dalej', 4); }
  // rzeczy, które warto zauważyć raz na klatkę: komunikaty i materiał na radę po mecie
  sledz(dt, bike, czas) {
    const ja = this.ja, S = this.slad, b = this.byl, sz = this.szczyt, W = this.pomocnik; if (ja.t !== null) return; const m = this.miejsce, raz = (k, waga = 1, co = 1e9) => { if (czas - (b[k] ?? -1e9) < co) return; b[k] = czas; this.mow(k, waga); };
    if (bike.upadek && !b.lezy) { S.upadki.push(ja.s); this.mow('upadek', 3); } b.lezy = !!bike.upadek;
    if (bike.glebia > .12) raz('glebia', 4, 60); if (bike.bomba > 1 && !(b.bylaB > 1)) { S.bomby.push(ja.s); this.mow('bomba_ja', 3); } b.bylaB = bike.bomba;
    // kto wiezie się na kole gracza
    let nk = null; for (const r of this.ry) { const d = ja.s - r.s; if (d > 1.2 && d < 5.5 && Math.abs(r.off - ja.off) < .8) nk = r; } b.wieziony = nk && nk === b.kto ? (b.wieziony || 0) + dt : 0; b.kto = nk;
    if (ja.s < sz) { S.pod += dt; if (bike.oslona > .5) S.kolo += dt;
      if (b.wieziony > 6 && b.kolejne !== nk.id) { b.kolejne = nk.id; this.mow('kolo_' + nk.id, 1); }
      if (S.pust === null && (bike.pusto || bike.glebia > 0)) S.pust = { s: ja.s, t: czas }; if (bike.pusto && !this.mocno) raz('nogi_puste', 2, 45);
      if (this.mocno > 9) { const t = this.tyl; if (t && t.sek > 1.2 && m === 1) raz('atak_dziura', 2); else if (nk) raz('atak_kolo', 2, 40); }
      if (czas > 45 && ja.s < this.tunel - 250 && ja.nogi > .95 && this.mocno === 0) raz('nogi_sa'); if (W.zostalo === 3 && czas > 28 && ja.s < sz - 200) raz('winda_masz', 1);
      const tl = this.dr.tlum?.length; if (tl && ja.s > this.tunel - 130 && ja.s < this.tunel) raz(this.typ.id === 'zjazdowiec' || ja.nogi < .3 ? 'tunel_kolo' : 'tunel_wejdz', 3); if (tl && ja.s > this.tunel + 15 && m === 1) raz('tunel_pierwszy', 3); if (ja.s > sz - 105 && m < 4 && ja.nogi > .1) raz('sto', 2);
      for (const r of this.ry) if (!r.odp && r.s < ja.s - 15 && r.s > ja.s - 60 && r.v < ja.v && czas > 25) { r.odp = 1; this.mow(KOMUNIKATY['odpada_' + r.id] ? 'odpada_' + r.id : 'odpada', 1); } }
    else { if (ja.nogi > .85) S.pelne += dt; if (this.poSzczycie && czas > this.poSzczycie) { const d = this.luka(ja.s); this.poSzczycie = null; if (Math.abs(d) > 2.5) this.mow(d < 0 ? (d < -7.5 ? 'zapas_10' : 'zapas_5') : d < 7.5 ? 'strata_5' : d < 15 ? 'strata_10' : 'strata_20', 3); }
      const t = this.tyl, p = this.przod; if (t && t.sek < .9 && ja.s > sz + 200 && czas - (b.plecy || 0) > 70) { b.plecy = czas; this.mow(t.nazwa === 'Kamikadze' ? 'plecy_kamikadze' : 'plecy', 1); }
      b.zaKims = p && p.sek < 1.6 ? (b.zaKims || 0) + dt : 0; if (b.zaKims > 9) raz('blisko', 1, 130);
      if (ja.s > this.dr.meta - 1000) raz(m === 1 ? 'kilometr_przod' : 'kilometr_tyl', 3); if (ja.s > this.dr.meta - 300 && Math.min(p?.sek ?? 9, t?.sek ?? 9) < 3) raz('finisz', 4);
      b.pr = m === 1 ? (b.pr || 0) + dt : 0; if (b.pr > 2.5 && czas > ja.tSzczyt + 20 && ja.s < this.dr.meta - 1000) raz('prowadzisz', 2, 90); }
    while (this.progi.length && this.peloton.sek < this.progi[0]) this.mow('peleton_' + this.progi.shift(), this.progi.length ? 1 : 2);
    if (ja.s > sz + 30) this.klasa += (clamp(bike.v / this.wz[Math.min(this.dr.n - 1, Math.floor(ja.s))], 0, 1.4) - this.klasa) * Math.min(1, dt / 25);
  }

  // --- po mecie ---
  // po wygranej rywale są następnym razem trochę mocniejsi, po słabym miejscu słabsi; main.js woła raz, gdy wynik ma się liczyć
  zapisz() { const m = this.miejsce; this.poz = clamp(this.poz + (m === 1 ? 1 : m === 2 ? 0 : m === 3 ? -.5 : -1), -4, 10); try { localStorage.setItem(`zjazd.${this.id}.poziom`, this.poz); } catch { /* trudno */ } }
  wynik() {
    if (this.wyn) return this.wyn; const ja = this.ja, tab = this.tabela(); if (ja.t !== null) for (const r of tab) if (r.t === null) r.strata = Math.max(0, ja.t + (this.czas - this.kiedy(ja, r.s)) - tab[0].t);
    const w = { miejsce: this.miejsce, podium: this.miejsce < 4, strata: ja.strata, premiaMiejsce: (this.premia || []).findIndex(p => p.gracz) + 1 || null, peleton: this.peloton.zlapal, tabela: tab.map(({ id, nazwa, typ, kolor, gracz, t, tSzczyt, miejsce, strata }) => ({ id, nazwa, typ, kolor, gracz, t, tSzczyt, miejsce, strata })), zdanie: this.rada() }; if (ja.t !== null) this.wyn = w; return w;
  }
  // strata do najszybszego w danym miejscu trasy
  luka(s) { let n = 1e9; for (const r of this.ry) n = Math.min(n, this.kiedy(r, s)); return this.kiedy(this.ja, s) - n; }
  agrafka(s) { const a = this.dr.agrafki.filter(x => x > this.szczyt); let n = 0; a.forEach((x, i) => { if (Math.abs(x - s) < Math.abs(a[n] - s)) n = i; }); return n + 1; }
  rada() {
    const S = this.slad, sz = this.szczyt, me = this.dr.meta, lSz = this.luka(sz), lMe = this.luka(me - 1), K = [], od = s => Math.round((sz - s) / 10) * 10, zost = this.pomocnik.zostalo;
    if (this.miejsce === 1) return lSz < -2 ? `Wygrana z podjazdu: ${sekundy(-lSz)} zapasu na szczycie i nikt już nie doszedł.` : lSz > 1.5 ? `Wygrana na zjeździe: na szczycie ${sekundy(lSz)} straty, na mecie nikogo z przodu.` : 'Wygrana na hamowaniach: na szczycie wszyscy razem, na mecie tylko Ty.';
    if (S.bomby.length && od(S.bomby[0]) > 40) { const d = lSz - this.luka(S.bomby[0]); if (d > 1) K.push([d + 2, `Odcięło ${od(S.bomby[0])} m przed szczytem i od tego miejsca uciekło ${sekundy(d)}. Na całość dopiero przy samej premii.`]); }
    if (S.pust && od(S.pust.s) > 50) { const d = lSz - this.luka(S.pust.s); if (d > 1) K.push([d + 1.5, `Nogi skończyły się ${od(S.pust.s)} m przed szczytem i od tego miejsca uciekło ${sekundy(d)}. Atakuj później.`]); }
    for (const a of S.ataki) { const g = s => this.kiedy(this.ja, s) - this.kiedy(a.r, s), d = g(Math.min(sz, a.s + 170)) - g(a.s); if (d > 2.5) K.push([d, `${a.nazwa} odjeżdża ${od(a.s)} m przed szczytem i robi się z tego ${sekundy(d)}. ` + (zost > 1 ? 'Wtedy wołaj Windę.' : a.nogi > .5 ? 'Nogi były, trzymaj wtedy koło.' : 'Zabrakło nóg, wcześniej chowaj się na kole.')]); }
    if (S.nogiSz > .7 && lSz > 2) K.push([lSz * .7, `Na szczycie nogi prawie pełne, a czołówka ${sekundy(lSz)} z przodu. ${this.typ.id === 'zjazdowiec' ? 'Mocniej na ostatnich 200 m podjazdu.' : 'Mocniej na ostatnich 300 m podjazdu.'}`]);
    if (S.kolo < S.pod * .25 && lSz > 2) K.push([lSz * .6, 'Prawie cały podjazd bez osłony. Na kole nogi wracają kilka razy szybciej.']);
    for (const u of S.upadki) { const d = this.luka(Math.min(me - 1, u + 80)) - this.luka(Math.max(0, u - 5)); K.push([d, `Upadek ${u > sz ? `przy agrafce ${this.agrafka(u)}` : 'na podjeździe'} kosztuje ${sekundy(d)}. Bez niego jest walka o czołówkę.`]); }
    if (S.pelne > 80 && lMe > lSz + 2) K.push([(lMe - lSz) * .6, `Na zjeździe nogi pełne przez ${Math.round(S.pelne / 10) * 10} s, czyli nieużyte. Mocniej na każdym wyjściu z agrafki.`]);
    let gdzie = 0, ile = 0; for (let s = sz + 20; s < me - 260; s += 40) { const d = this.luka(s + 250) - this.luka(s); if (d > ile) { ile = d; gdzie = s + 125; } } if (ile > 1) K.push([ile, `Najwięcej uciekło przy agrafce ${this.agrafka(gdzie)}: ${sekundy(ile)}. Hamuj tam mocniej, ale krócej.`]);
    K.sort((a, b) => b[0] - a[0]); return (lMe < 2 ? `Do wygranej ${sekundy(lMe)}. ` : '') + (K.length ? K[0][1] : 'Jeden dobry atak robi różnicę.');
  }
}
