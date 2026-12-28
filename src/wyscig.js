// Ucieczka: pięciu rywali, pomocnik, peleton z tyłu i radio dyrektora. Bez grafiki poza modelami z przekazanej funkcji `zrob`, więc działa w samym Node.
// Rywale mają te same nogi, wagę i opór co gracz (krecenie w fizyka.js). Różni ich głowa: kto kiedy atakuje, kto przesadza i jak odważnie hamuje.
import { G, KOLARZE, Rower, krecenie, swiezy, obroty, OSLONA, wTlumie, vBezp } from './fizyka.js';
import { Autopilot, liniaPrzejazdu } from './autopilot.js';
export { KOLARZE };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, f) => a + (b - a) * f;
// dol: jak blisko granicy jedzie zakręty; wpadka: szansa, że raz na zjazd przestrzeli agrafkę
export const RYWALE = [
  { id: 'salcedo', nazwa: 'Salcedo', nr: 11, kraj: 'ESP', druzyna: 'Sierra Nova', typ: 'goral', kolor: 0xd8431f, dol: .81, wpadka: .15 },
  { id: 'ocampo', nazwa: 'Ocampo', nr: 24, kraj: 'COL', druzyna: 'Cafetal', typ: 'goral', kolor: 0x2f7d4f, dol: .79, wpadka: .15 },
  { id: 'brandvold', nazwa: 'Brandvold', nr: 37, kraj: 'NOR', druzyna: 'Fjellkraft', typ: 'zjazdowiec', kolor: 0xe0a80d, dol: .9, wpadka: .65 },
  { id: 'hoekstra', nazwa: 'Hoekstra', nr: 52, kraj: 'NED', druzyna: 'Polderhuis', typ: 'zjazdowiec', kolor: 0x1f5fb0, dol: .855, wpadka: .3 },
  { id: 'lindner', nazwa: 'Lindner', nr: 86, kraj: 'AUT', druzyna: 'Eisenwerk', typ: 'wszechstronny', kolor: 0x7a3f98, dol: .83, wpadka: .1 },
];
export const POMOCNIK = { id: 'sartori', nazwa: 'Sartori', nr: 78, kraj: 'ITA', druzyna: 'Traguardo', kolor: 0xf6f3ea, pomocnik: true }, GRACZ = { id: 'ty', nazwa: 'Traguardo 73', nr: 73, kraj: '', druzyna: 'Traguardo', kolor: 0xf6f3ea, gracz: true };
export const NAST = {
  grupa: 5.2, // W/kg spokojnej grupy pod górę
  dzien: .012, dop: 1, dobry: 1.05, // poziom zjazdu rywali; o ile idzie za graczem, który zjeżdża wolniej niż `dobry` (miara: this.klasa)
  luz: .3, luzOd: .8, luzDo: 9, // czołówka odpuszcza najwyżej o tyle; od ilu sekund przewagi (razy cierpliwość rywala) i po ilu dalszych w pełni
  poscig: .08, // o tyle odważniej jadą ci, którzy gonią prowadzącego gracza
  towarzysz: .86, // tak wolno (względem grupy) czeka na podjeździe najbliższy z przodu, gdy gracz zostaje sam
  kryzys: [.8, .6], // szansa, że pierwszy i drugi z rywali zapłaci na zjeździe za podjazd
  ciagnie: 15, tempoPomocy: 1.17, zyskPomocy: .08, // sekundy jednej zmiany, tempo względem gracza, ile sekund zysku zostaje z każdej sekundy na holu
  wyjdz: 210, // tyle metrów przed metą dyrektor każe wyjść z koła
  peleton: 45, naSzczycie: 25, naMecie: 13, // ile sekund ma mieć peleton
};

// Wszystko, co mówi dyrektor z wozu: półgłosem, różnice, stan rywali, droga. Skończona lista, bo zdania są nagrane głosem: zmiana tekstu to nowe nagranie.
export const KOMUNIKATY = {
  start: 'Kilometr do szczytu. Sześciu z przodu, zostań na kołach.',
  wejscie_podjazd: 'Słychać mnie? Do szczytu niedaleko. Trzymaj się grupy.',
  wejscie_zjazd: 'Słychać mnie? Teraz już tylko w dół.',
  wejscie_koniec: 'Słychać mnie? Końcówka. Patrz przed siebie.',
  szczyt_500: 'Pięćset do szczytu.',
  uwaga_salcedo: 'Zaraz stromo. Salcedo pójdzie właśnie tutaj.',
  uwaga_ocampo: 'Ocampo się ogląda. Zaraz ruszy.',
  atak_salcedo: 'Salcedo poszedł. Na koło.',
  atak_ocampo: 'Ocampo ruszył. Na koło, bez nerwów.',
  atak_ocampo_2: 'Znowu Ocampo. Długo tak nie pociągnie.',
  atak_brandvold: 'Brandvold idzie w dół. Jedzie na granicy.',
  atak_hoekstra: 'Hoekstra rusza. Na prostej trzymaj jego koło.',
  tempo_lindner: 'Lindner jedzie równo. To dobre koło na teraz.',
  pusc_nogi: 'Niech idą. Trzymaj swoje tempo.',
  pusc_dol: 'Puść ich. Odrobisz na zjeździe.',
  odpowiedz: 'Odpowiedzieli wszyscy. Usiądź i poczekaj.',
  ciagniesz: 'Nie ciągnij ich. Zejdź ze zmiany.',
  z_tylu: 'Za daleko z tyłu. Przesuń się o dwa miejsca.',
  sam_z_przodu: 'Jest różnica. Dociągnij równo, nie sprintem.',
  kolo_salcedo: 'Salcedo siedzi Ci na kole.',
  kolo_ocampo: 'Ocampo siedzi Ci na kole. Nie wieź go.',
  kolo_brandvold: 'Masz Brandvolda na kole. Zgub go przed szczytem.',
  kolo_hoekstra: 'Masz Hoekstrę na kole. Zgub go przed szczytem.',
  kolo_lindner: 'Lindner za Tobą. Niech też popracuje.',
  odpada_salcedo: 'Salcedo zostaje.',
  odpada_ocampo: 'Ocampo zostaje.',
  odpada_brandvold: 'Brandvold zostaje. Na zjeździe wróci.',
  odpada_hoekstra: 'Hoekstra traci koło. Na zjeździe wróci.',
  odpada_lindner: 'Lindner zostaje. Równym tempem jeszcze dojedzie.',
  bomba_salcedo: 'Salcedo ma dość. Widać po ramionach.',
  bomba_ocampo: 'Ocampo pękł. Za dużo tych skoków.',
  szansa: 'Pękają. To jest ten moment, jedź!',
  nogi_sa: 'Masz w nogach więcej niż oni. Poczekaj.',
  nogi_puste: 'Usiądź na kole i oddychaj. To wróci.',
  glebia: 'Jeszcze kilka sekund. Nie siadaj.',
  bomba_ja: 'Odcięło Cię. Lekko na obrotach, zaraz puści.',
  tunel_300: 'Za trzysta zwężenie w tłumie. Zacznij się przesuwać.',
  tunel_100: 'Zwężenie za sto. Bądź w pierwszej trójce.',
  tunel_kolo: 'Zwężenie za sto. Nie puszczaj koła.',
  tunel_teraz: 'Teraz, przed nich! Zaraz nikt nie przejdzie!',
  tunel_pierwszy: 'Dobrze. Tutaj nikt Cię nie minie.',
  tunel_dalej: 'Tu nie ma miejsca. Zostań na kole.',
  sto: 'Sto metrów do premii.',
  premia_1: 'Premia nasza. Teraz czternaście agrafek, na chłodno.',
  premia_2: 'Drugie miejsce na premii. Zapnij się i w dół.',
  premia_dalej: 'Szczyt. Etap rozstrzygnie się na dole.',
  droga_l_ciasna: 'Lewa, ciasna.',
  droga_p_ciasna: 'Prawa, ciasna.',
  droga_l_szeroko: 'Lewa, ciasna, na wyjściu szeroko.',
  droga_l_waska: 'Lewa, ciasna i wąsko. Hamuj wcześniej.',
  droga_p_prosta: 'Na końcu prostej prawa, ciasna.',
  droga_p_stromo: 'Prawa, stromo na wejściu. Hamuj, zanim skręcisz.',
  droga_l_seria: 'Trzy agrafki pod rząd. Lewa, prawa, lewa.',
  droga_p_para: 'Prawa, a zaraz po niej lewa.',
  nisko: 'Teraz prosta. Zejdź nisko na kierownicę.',
  za_szybko: 'Za szybko na wejściu. Hamuj na wprost.',
  przed_salcedo: 'Przed Tobą Salcedo. W dół jedzie ostrożnie.',
  przed_ocampo: 'Przed Tobą Ocampo. Hamuje bardzo wcześnie.',
  przed_brandvold: 'Przed Tobą Brandvold. Ryzykuje, poczekaj na błąd.',
  przed_hoekstra: 'Przed Tobą Hoekstra. Mijaj go w agrafce, nie na prostej.',
  przed_lindner: 'Przed Tobą Lindner. Jedzie czysto, tu trzeba cierpliwości.',
  za_kims: 'Masz kogoś na kole. Nie otwieraj środka.',
  za_brandvold: 'Za Tobą Brandvold. Spróbuje od środka, zamknij.',
  za_hoekstra: 'Za Tobą Hoekstra. Spróbuje na prostej.',
  za_lindner: 'Za Tobą Lindner. Czeka na Twój błąd.',
  szeroko: 'Poszedł szeroko. Masz miejsce od środka.',
  szeroko_brandvold: 'Brandvold szeroko. Masz miejsce od środka.',
  szeroko_hoekstra: 'Hoekstra szeroko. Masz miejsce od środka.',
  miniety: 'Dobrze. Teraz nie oddaj środka.',
  dwoch: 'Jest ich dwóch i się oglądają. Dojdziesz ich.',
  strata_3: 'Do czoła trzy sekundy.',
  strata_5: 'Do czoła pięć.',
  strata_10: 'Do czoła dziesięć. Rób swoje.',
  strata_15: 'Do czoła piętnaście.',
  strata_20: 'Do czoła dwadzieścia. Po jednym.',
  strata_30: 'Do czoła trzydzieści. Jeszcze jest droga.',
  odrabiasz: 'Odrabiasz. Tak samo dalej.',
  prowadzisz: 'Jesteś na czele. Jedź swoim torem.',
  przewaga_3: 'Masz trzy sekundy.',
  przewaga_5: 'Masz pięć sekund.',
  przewaga_10: 'Masz dziesięć. Nie musisz ryzykować.',
  przewaga_15: 'Masz piętnaście. Dojedź to spokojnie.',
  peleton_40: 'Peleton czterdzieści.',
  peleton_30: 'Peleton trzydzieści.',
  peleton_20: 'Peleton dwadzieścia. Z przodu bez zmian.',
  peleton_15: 'Peleton piętnaście.',
  peleton_10: 'Peleton dziesięć. Już Was widzą.',
  peleton_5: 'Peleton pięć sekund. Nie oglądaj się.',
  peleton_ma: 'Peleton Cię doszedł. Zostań z przodu.',
  peleton_dziura: 'Znowu masz różnicę nad peletonem.',
  peleton_lapie: 'Peleton zbiera ich po jednym.',
  sartori_masz: 'Sartori ma jeszcze nogi. Powiedz kiedy.',
  sartori_idzie: 'Sartori wychodzi. Siadaj na koło.',
  sartori_wraca: 'Sartori czeka. Siadaj na koło.',
  sartori_gubisz: 'Gubisz Sartoriego. Zwolni, dojedź do niego.',
  sartori_jedna: 'Sartori da jeszcze jedną zmianę.',
  sartori_koniec: 'Sartori skończył. Dalej bez pomocy.',
  sartori_odpadl: 'Sartori został. Dalej bez pomocy.',
  km_3: 'Trzy kilometry do mety.',
  km_2: 'Dwa kilometry. Zostaw coś na koniec.',
  km_1_przod: 'Ostatni kilometr. Jesteś z przodu, trzymaj tempo.',
  km_1_tyl: 'Ostatni kilometr. Dojedź do koła, sprint później.',
  finisz_czekaj: 'Jeszcze nie. Zostań na kole.',
  finisz_teraz: 'Teraz! Wychodź z koła!',
  finisz_przod: 'Trzysta metrów! Do samej kreski!',
  finisz_sam: 'Trzysta metrów. Dowieź to.',
  upadek: 'Wstań, sprawdź koła. Jedziemy dalej.',
  upadek_2: 'Dobrze, że jedziesz. Zostało jeszcze sporo drogi.',
  meta_1: 'Mamy to. Mamy etap.',
  meta_2: 'Drugie miejsce. Zabrakło niewiele.',
  meta_3: 'Trzecie miejsce. Dobry dzień dla drużyny.',
  meta_dalej: 'Meta. W autobusie obejrzymy to jeszcze raz.',
};
// tylko te zdania podniesionym głosem: najwyżej trzy w jednym wyścigu
export const GLOSNO = ['tunel_teraz', 'szansa', 'finisz_teraz', 'finisz_przod'];
const sekundy = x => `${Math.max(.1, x).toFixed(1).replace('.', ',')} s`;

const KROK = 1 / 120; // cały wyścig liczy się tym krokiem, niezależnie od liczby klatek: to samo ziarno to ten sam wyścig
// kopia stanu bez modeli i dróg; kolarz w środku zamienia się w swoje id
const kop = o => o === null || typeof o !== 'object' ? o : o.cz ? { '@': o.id } : Array.isArray(o) ? o.map(kop) : Object.fromEntries(Object.entries(o).map(([k, v]) => [k, kop(v)]));
const STAN = ['z', 'tn', 'tO', 'start', 'czas', 'premia', 'kom', 'ostR', 'zryw', 'mocno', 'zHolu', 'klasa', 'byl', 'slad', 'tunel', 'stromo', 'pierwszy', 'peloton', 'progi', 'poSzczycie', 'kompan', 'kr', 'nr', 'tv', 'lezyT'];

export class Wyscig {
  // modele powstają tylko tutaj; typ gracza to zwykłe pole, można je zmienić przed nowy()
  constructor(dr, scena, { id, szczyt, typ, zrob, ziarno } = {}) {
    this.dr = dr; this.id = id; this.szczyt = szczyt; this.typ = (typeof typ === 'string' ? KOLARZE[typ] : typ) || KOLARZE.wszechstronny; this.ziarno = ziarno; this.p = {}; this.q = {};
    this.poz = 0; try { this.poz = clamp(+localStorage.getItem(`zjazd.${id}.poziom`) || 0, -4, 10); } catch { /* bez pamięci zaczyna od zera */ }
    const n = dr.n, d = dr.d, TB = dr.tabW ||= { vb: new Float32Array(n), sr: new Float32Array(n) }; this.vb = TB.vb; this.sr = TB.sr; // prędkość graniczna i wygładzony spadek, policzone raz na trasę
    if (!TB.wz) { for (let i = 0; i < n; i++) { this.vb[i] = vBezp(dr, i + 2, 6.4, 4); const a = Math.max(0, i - 12), b = Math.min(n - 1, i + 12); this.sr[i] = (d[b * 7 + 1] - d[a * 7 + 1]) / (b - a); } TB.wz = this.wzorzec(); } this.wz = TB.wz; this.tor = (dr.linia ||= liniaPrzejazdu(dr, szczyt)).tor;
    const nowy = (r, typ) => { const k = scena && zrob ? zrob(scena, r.kolor, typ === 'goral') : null; if (k) k.g.rotation.order = 'YXZ'; return { ...r, k, T: KOLARZE[typ], gracz: false, cz: new Float32Array(n) }; };
    this.ja = { ...GRACZ, typ: this.typ.id, cz: new Float32Array(n) }; this.ry = RYWALE.map(r => nowy(r, r.typ));
    this.w = nowy({ ...POMOCNIK, typ: 'wszechstronny' }, 'wszechstronny'); this.w.T = { ...KOLARZE.wszechstronny, mocniej: .8, calosc: 2.4 }; /* na swoje 15 s daje z siebie wszystko */ this.pomocnik = { ...POMOCNIK, zostalo: 3, ciagnie: false, sek: 0, s: 0, off: 0, odpadl: false };
    this.jada = [this.ja, ...this.ry]; this.wsz = [...this.jada, this.w]; this.nowy(4, null);
  }
  // jak szybko zjeżdża przeciętny z rywali: miara, po której widać, czy graczowi trzeba trochę poczekać
  wzorzec() {
    const w = new Float32Array(this.dr.n), T = KOLARZE.wszechstronny, h = .04; let s = this.szczyt, v = 6; for (let t = 0; s < this.dr.n - 2 && t < 1500; t += h) { const i = Math.floor(s), sl = this.dr.d[i * 7 + 8] - this.dr.d[i * 7 + 1], c = this.vb[i] * .84, P = v < c - 1 ? T.tempo * clamp(1 - (v - T.obroty) / 6, 0, 1) : 0; v = Math.max(3, Math.min(c < v ? Math.max(c, v - 6.5 * h) : c, v + (-G * Math.sin(Math.atan(sl)) - .049 + P / v / T.waga - .5 * (T.cda - T.tuck * .6) * v * v / T.waga) * h)); s += v * h; for (let k = i; k <= s && k < w.length; k++) w[k] = v; }
    return w;
  }
  los() { return (this.z = this.z * 16807 % 2147483647) / 2147483647; }
  ok(a, b) { return a + (b - a) * this.los(); }

  // Wyścig zaczyna się w biegu: grupa już jedzie, nogi po godzinach ucieczki. tv = transmisja: rywale na zwykłym poziomie, dopóki nikt nie przejmie kierownicy.
  nowy(s, bike, ziarno = this.ziarno, tv = false) {
    this.nr = ziarno || 1 + Math.floor(Math.random() * 1e6); this.tv = tv; this.tn = this.tO = 0; this.tyka = false; this.lezyT = 0; this.dziennik = []; this.kr = { t: 0, pary: {}, dziury: {}, kolo: {}, lider: null, lidT: 0, km: 4, fin: 0, agr: -1, tun: 0, pel: 0, bomba: false, atak: -99, styk: -99, szer: -1, konc: 0 }; const poz = tv ? 0 : this.poz;
    this.z = 1 + (Math.floor(this.nr) * 7919) % 2147483645; for (let i = 0; i < 5; i++) this.los();
    this.start = s; this.czas = 0; this.premia = null; this.kom = []; this.ostR = -9; this.wyn = null; this.poSzczycie = null; this.zryw = null; this.mocno = 0; this.zHolu = 0; this.klasa = 1.03; /* 1 = gracz zjeżdża jak rywale */ this.ja.typ = this.typ.id; this.byl = {};
    this.slad = { pust: null, kolo: 0, pod: 0, upadki: [], ataki: [], pelne: 0, bomby: [], nogiSz: 1 }; this.tunel = this.dr.tlum?.[0]?.od ?? this.szczyt - 170;
    const L = this.szczyt - s; let st = -1; this.stromo = s + L * .5; for (let i = Math.round(s + L * .42); i < s + L * .62; i++) { let k = 0; for (let q = 0; q < 80; q += 8) k += this.sr[Math.min(this.dr.n - 1, i + q)]; if (k > st) { st = k; this.stromo = i; } }
    // gracz zamyka grupę: z siodła widać całą piątkę, a na wprost do 7 m nikogo; Sartori za nim
    const szyk = { ocampo: [4.4, -1.7], salcedo: [7.4, .1], brandvold: [9.4, -1.4], hoekstra: [11.8, .05], lindner: [14, -1.1], sartori: [-3, -.9] }, dzien = NAST.dzien + this.ok(-.06, .045), v0 = s < this.szczyt ? this.wGrupie(s) : Math.min(this.wz[Math.floor(s)] || 5, 13), ng = s < this.szczyt ? .85 : .6; // raz ucieczka jest mocniejsza, raz słabsza
    for (const r of this.wsz) { const [ds, bok] = szyk[r.id] || [0, 0];
      Object.assign(r, swiezy(), { nogi: ng, s: s + ds, v: v0, off: 1.4 + bok + (r.gracz ? 0 : this.ok(-.1, .1)), fi: 0, vf: 0, atak: false, stojka: false, calosc: false, zCalosc: false, stoi: 0, slaby: false, t: null, tSzczyt: s > this.szczyt ? 0 : null, korba: this.los() * 6, kadencja: 0, moc: 0, tuck: 0, oslona: 0, spadek: 0, miejsce: 1, strata: 0 });
      r.do = Math.floor(r.s); for (let m = 0; m <= r.do; m++) r.cz[m] = (m - r.s) / 5.3; }
    if (bike) { this.ja.s = bike.s; this.ja.off = bike.off; Object.assign(bike, swiezy(), { nogi: ng, v: v0, akt: 1, nadP: 0, kadencja: 80, kolo: null, naKole: null, hol: 0, oslona: s < this.szczyt ? .8 : 0 }); }
    this.pierwszy = this.los() < .6 ? 'ocampo' : 'salcedo'; // kto otwiera zabawę
    for (const r of this.wsz) if (!r.gracz) Object.assign(r, { tryb: 'grupa', ile: this.ok(0, 5), zmianaPo: this.ok(11, 16), strona: 0, tS: 0, cel: null, dno: this.los() < .2 ? 0 : this.ok(.08, .2), forma: r.dol + dzien + this.ok(-.025, .025) + .014 * poz, dl: 0, falaT: 0, fala: 1, luz: r.typ === 'goral' ? this.ok(0, 4) : this.ok(0, 7),
      kryzys: 9, przestrzal: this.los() < r.wpadka ? this.ok(r.id === 'brandvold' ? .35 : .1, .93) : 9, postoj: 0, sprint: this.ok(.15, .4), ustap: 0, odch: this.ok(-.35, .35), wstT: this.ok(5, 25), wst: 0, wTun: false, plan: this.plan(r, L).filter(a => a.s > s + 20), blad: this.los() < .55 ? this.ok(.12, .9) : 9, odp: 0, wP: false, lapany: false, zr: null, tz: null, dyk: 0, przesada: this.los() < (r.typ === 'goral' ? .35 : 0) ? this.ok(.45, 1) : 0 });
    for (const sz of NAST.kryzys) if (this.los() < sz) this.ry[[0, 0, 1, 1, 4][Math.floor(this.los() * 5)]].kryzys = this.ok(.15, .6); // ktoś zwykle płaci za podjazd, czasem dwóch
    Object.assign(this.pomocnik, { zostalo: 3, ciagnie: false, sek: 0, odpadl: false }); Object.assign(this.w, { tryb: 'za', forma: .9, czeka: false });
    this.peloton = { s: s - NAST.peleton * 5.3, v: 5.3, sek: NAST.peleton, zlapal: false }; this.progi = [40, 30, 20, 15, 10, 5]; if (s < this.szczyt) this.mow('start', 1); this.klatka(0, bike, 0, false);
  }
  // Gdzie kto atakuje: zależy od charakteru, a dokładne miejsce co przejazd trochę inne. Trzy sceny podjazdu: pierwszy skok, atak na najbardziej stromym, walka o wejście w tłum.
  plan(r, L) {
    const s = this.start, sz = this.szczyt, tu = this.tunel, skok = this.pierwszy === r.id ? [{ s: s + this.ok(250, 350), dl: this.ok(8, 11) }] : [];
    if (r.id === 'salcedo') return [...skok, { s: this.stromo + this.ok(-30, 40), dl: this.ok(14, 20) }, { s: tu - this.ok(25, 60), dl: 10, calosc: true }];
    if (r.id === 'ocampo') return [...skok, { s: tu - this.ok(60, 130), dl: 15 }, { s: tu - this.ok(5, 30), dl: 9, calosc: true }];
    if (r.id === 'brandvold') return [{ s: sz + this.ok(5, 40), dl: this.ok(9, 14) }];
    if (r.id === 'hoekstra') return [{ s: sz + this.ok(60, 260), dl: this.ok(8, 12) }];
    return [];
  }

  // Jeden krok stały (1/120 s) całego wyścigu razem z rowerem gracza: automat albo klawisze wypełniają `we`. Po nim klatka() już tylko rysuje.
  tyk(bike, we, auto = null) {
    this.tyka = this.swiezo = true; auto?.krok(KROK, bike, this, we); bike.krok(KROK, we); this.tn++; if (bike.upadek && auto) { if ((this.lezyT += KROK) > 1.5) { this.lezyT = 0; this.wstan(bike); } }
    if (this.tn % 2 === 0 || this.ja.t === null && bike.s >= this.dr.meta || this.ja.tSzczyt === null && bike.s >= this.szczyt) this.licz(bike);
  }
  licz(bike) { const h = (this.tn - this.tO) * KROK, t = this.tn * KROK; this.tO = this.tn; if (h <= 0) return; this.zBike(bike); this.krok(h, bike, t); this.sledz(h, bike, t); }
  // po upadku: z powrotem na rower, nogi takie, jakie były
  wstan(bike) { const s = Math.max(4, bike.s); bike.reset(s, .8); bike.v = s < this.szczyt ? 4 : clamp(this.vb[Math.floor(s)] * .65, 5, 11); }
  zBike(bike) { const ja = this.ja; ja.s = bike.s; ja.v = bike.upadek ? 0 : bike.v; ja.off = bike.off; ja.fi = bike.fi; ja.moc = bike.moc; ja.stojka = !!bike.stojka; ja.calosc = !!bike.calosc; for (const k of ['nogi', 'bomba', 'glebia', 'stoi', 'tuck', 'korba', 'kadencja', 'oslona', 'spadek']) ja[k] = bike[k]; ja.slaby = bike.pusto || bike.bomba > 0; }
  // Gracz siada na rower w trakcie transmisji. Drugi oddech: po błędzie automatu ma z czego walczyć. Od tej chwili rywale jadą na jego poziomie.
  przejmij(bike) {
    this.zdarz('przejecie', this.ja, null, this.miejsce); const s = bike.s; this.kom = []; this.byl = {}; this.ostR = this.czas - 6; while (this.progi.length && this.peloton.sek < this.progi[0]) this.progi.shift(); if (s < this.start + 60) this.mow('start', 3); else this.mow(s < this.szczyt - 60 ? 'wejscie_podjazd' : s < this.dr.meta - 1100 ? 'wejscie_zjazd' : 'wejscie_koniec', 3); if (this.tv) { this.tv = false; for (const r of this.ry) r.forma += .014 * this.poz; } bike.sufit = Math.max(bike.sufit, .9); bike.bomba = Math.min(bike.bomba, 1.5); if (bike.nogi < .4) { bike.nogi = .4; bike.pusto = false; }
  }
  // co powie dyrektor przed którą agrafką: kierunek i ciasność z krzywizny drogi, raz na trasę
  droga() {
    if (this.dr.uwagi) return this.dr.uwagi; const dr = this.dr, p = this.q, A = dr.agrafki.filter(a => a > this.szczyt && a < dr.meta), str = a => { let k = 0; for (let s = a - 8; s <= a + 8; s++) k += dr.wez(s, p).k; return k < 0 ? 'l' : 'p'; };
    return dr.uwagi = A.map((a, i) => { let k = 0, w = 9, st = 0, wyj = 9; for (let s = a + 5; s < a + 24; s++) wyj = Math.min(wyj, dr.wez(s, p).hw); for (let s = a - 7; s <= a + 7; s++) { let q = 0; for (let j = -3; j <= 3; j++) q += Math.abs(dr.wez(s + j, p).k) / 7; k = Math.max(k, q); w = Math.min(w, dr.wez(s, p).hw); } for (let s = a - 24; s < a - 4; s++) { let q = 0; for (let j = 0; j < 8; j++) q += dr.wez(s + j, p).spadek / 8; st = Math.min(st, q); } const L = str(a), o1 = (A[i + 1] ?? 1e9) - a, o2 = (A[i + 2] ?? 1e9) - a, przed = i ? a - A[i - 1] : 1e9, spec = o2 < 200 ? '_seria' : o1 < 150 ? '_para' : st < -.15 ? '_stromo' : '';
      return { s: a, wazna: !!spec && !!KOMUNIKATY['droga_' + L + spec], klucz: [spec, w < 2.8 ? '_waska' : '', przed > 400 ? '_prosta' : '', wyj > 2.95 ? '_szeroko' : '', '_ciasna'].map(x => x && 'droga_' + L + x).find(x => KOMUNIKATY[x]) }; });
  }
  oddaj() { this.zdarz('oddanie', this.ja, null, this.miejsce); }

  klatka(dt, bike, czas, jedzie) {
    if (bike) this.zBike(bike);
    if (this.tyka) { if (!bike) {} else if (this.ja.t === null) { if (bike.s >= this.dr.meta) this.licz(bike); } else if (!this.swiezo && jedzie) for (this.zal = Math.min(.2, (this.zal || 0) + dt); this.zal >= KROK * 2; this.zal -= KROK * 2) { this.tn += 2; this.licz(bike); } this.swiezo = false; } // za metą reszta dojeżdża też bez tyk()
    else if (jedzie && dt > 0 && bike) { const n = Math.ceil(dt / .021), h = dt / n; for (let i = 1; i <= n; i++) this.krok(h, bike, czas - dt + h * i); this.sledz(dt, bike, czas); }
    this.pomocnik.s = this.w.s; this.pomocnik.off = this.w.off; if (this.pok) this.pok = false; else this.rysuj(dt, this.wsz, this.ja.s);
  }
  // Powtórka: rysuje rywali i Sartoriego z podanych stanów [{ id, s, off, fi, v, korba, stoi, tuck, moc, atak, slaby }], nie ruszając wyścigu. Kogo nie ma na liście, tego nie widać.
  pokaz(stany, dt = 1 / 60, s = null) { this.pok = true; for (const r of this.wsz) if (r.k) r.k.g.visible = false; this.rysuj(dt, stany.map(q => { const r = this.wsz.find(r => r.id === q.id); return r && r.k ? { ...q, k: r.k } : q; }), s); }
  stany() { return this.wsz.map(({ id, s, off, fi, v, korba, kadencja, stoi, tuck, moc, atak, slaby, oslona }) => ({ id, s, off, fi, v, korba, kadencja, stoi, tuck, moc, atak, slaby, oslona })); }
  rysuj(dt, lista, s0) {
    for (const r of lista) { if (!r.k) continue; const q = this.dr.punkt(r.s, r.off, this.p), g = r.k.g; g.visible = s0 === null || Math.abs(r.s - s0) < 420 && !(r.pomocnik && this.pomocnik.odpadl && r.s < s0 - 60); g.position.set(q.px, q.py, q.pz); g.rotation.set(Math.atan(q.spadek) * .95, -q.th - Math.PI / 2, -r.fi); r.k.klatka(dt, r); }
  }

  krok(h, bike, t) {
    const ja = this.ja, dr = this.dr, w = this.w; this.czas = t;
    // Koło gracza. Strefa: 1 do 7 m za czyimś kołem, łagodnie na brzegach. `kolo` mówi nogom gracza, do kogo się dopasować.
    let kolo = null, os = 0, kto = null; for (const o of this.wsz) { const d = o.s - ja.s, bok = Math.abs(o.off - ja.off); if (o === ja || d <= .5 || d > 9) continue; const x = clamp((d - 1.2) / .8, 0, 1) * clamp((8 - d) / 2.5, 0, 1) * clamp((1.05 - bok) / .35, 0, 1); if (x > os) { os = x; kto = o; }
      if ((bok < .85 || o.tryb === 'zmiana' && bok < 1.9 && d < 5) && !(o === w && w.tryb !== 'ciagnie') && (!kolo || d < kolo.m)) kolo = { v: o.v, m: d }; }
    bike.oslona = clamp(bike.oslona + (os - bike.oslona) * h * 3, 0, 1); bike.kolo = kolo; bike.naKole = os > .4 ? kto.nazwa : bike.oslona < .3 ? null : bike.naKole; bike.naKoleId = os > .4 ? kto.id : bike.naKole ? bike.naKoleId : null;
    this.zHolu += h * bike.hol; bike.hol += ((kto === w && w.tryb === 'ciagnie' ? os : 0) - bike.hol) * Math.min(1, h * 3);
    const T = this.typ, mocny = bike.moc > T.tempo * 1.14 && ja.s < this.szczyt; this.mocno = mocny ? this.mocno + h : 0; ja.atak = this.mocno > .4;
    if ((this.mocno > 1 || bike.hol > .6 && w.tryb === 'ciagnie' && ja.s < this.szczyt) && !(this.zryw?.kto === ja && t - this.zryw.t < 9)) { this.zryw = { kto: ja, t, nr: this.tn + t }; if (t - this.kr.atak > 12) { this.kr.atak = t; this.zdarz('atak', ja); } }
    // gracz sam między grupami to nuda: najbliższy z przodu (jeśli nie atakuje) zostaje jego towarzyszem
    this.kompan = null; if (ja.s < this.szczyt && ja.tSzczyt === null) { let k = null, tuz = false; for (const r of this.ry) { const d = r.s - ja.s; if (d < 0 ? d > -14 : d < 5) tuz = true; if (d > 0 && r.s < this.szczyt && (!k || r.s < k.s)) k = r; } if (!tuz && k && k.s - ja.s < 90) this.kompan = k; }
    for (const r of this.ry) this.jedz(r, h, t, bike); this.winda(h, t, bike);
    // Zderzenie nikogo nie przewraca: z tyłu zwalnia do prędkości rywala, bok w bok delikatnie rozpycha.
    const styk = r => { if (t - this.kr.styk > 5) { this.kr.styk = t; this.zdarz('styk', ja, r); } };
    if (!bike.upadek) for (const r of this.wsz) { if (r === ja) continue; const d = r.s - ja.s; if (Math.abs(d) > 1.8) continue; if (d > 0 && d < 1.75 && Math.abs(r.off - ja.off) < .5 && bike.v > r.v) { if (bike.v > r.v + 1.2) bike.otarcie = Math.max(bike.otarcie, .5), styk(r); bike.v = Math.max(r.v, bike.v - 14 * h); }
      const bok = ja.off - r.off, e = .5 - Math.abs(bok); if (Math.abs(d) < 1.5 && e > 0 && Math.abs(ja.off) < dr.wez(ja.s, this.q).hw) { const m = Math.sign(bok || 1) * Math.min(e, 1.6 * h); bike.x -= Math.sin(this.q.th) * m; bike.z += Math.cos(this.q.th) * m; ja.off += m; bike.otarcie = Math.max(bike.otarcie, .3); if (e > .12) styk(r); } }
    for (const r of this.wsz) { const m = Math.min(dr.n - 1, Math.floor(r.s)); while (r.do < m) r.cz[++r.do] = t; }
    // kto w tym kroku minął premię albo metę, ma czas z dokładnością do setnej
    const kiedy = (r, m) => Math.max(t - h, t - (r.s - m) / Math.max(r.v, 1)), min = (pole, m) => this.jada.filter(r => r[pole] === null && r.s >= m).map(r => (r[pole] = kiedy(r, m), r)).sort((a, b) => a[pole] - b[pole]);
    for (const r of min('tSzczyt', this.szczyt)) { (this.premia ||= []).push({ nazwa: r.nazwa, kolor: r.kolor, gracz: r.gracz }); this.zdarz('premia', r, null, this.premia.length); if (r.gracz) this.naSzczycie(); }
    for (const r of min('t', dr.meta)) { this.zdarz('meta', r, null, this.jada.filter(q => q.t !== null && q.t <= r.t).length); if (r.gracz) this.naMecie(); }
    this.gon(h, t); this.kronika(h, t, bike);
  }

  jedz(r, h, t, bike) {
    const dr = this.dr, p = dr.wez(r.s, this.p), i = Math.min(dr.n - 1, Math.floor(r.s)), T = r.T, ja = this.ja, sl = p.spadek; r.spadek = sl;
    let prz = null, dp = 1e9, tylny = 1e9; for (const o of this.wsz) { if (o === r) continue; const d = o.s - r.s; if (d > 0 && d < dp) { dp = d; prz = o; } else if (d <= 0 && !o.gracz && !o.pomocnik && -d < tylny) tylny = -d; } const zaMna = r.s - ja.s;
    const wdol = r.s > this.szczyt || sl < -.02, przewaga = ja.t === null && r.s > ja.s ? t - this.kiedy(r, ja.s) + this.zHolu * NAST.zyskPomocy : 0; // to, co dała Sartori, ma zostać: rywale nie dociskają dlatego, że gracz się zbliżył
    r.slaby = r.pusto || r.bomba > 0; r.falaT -= h; if (r.falaT <= 0) { r.falaT = this.ok(4, 8); r.fala = this.ok(.975, 1.02); }
    // Komuś, kto wyraźnie odpadł i zjeżdża wolniej od rywali, czołówka trochę odpuszcza; za prowadzącym graczem pościg ryzykuje więcej, ale tylko dopóki ma go w zasięgu (do 16 s).
    const luz = bike.akt > 0 ? clamp((przewaga - r.luz * NAST.luzOd) / NAST.luzDo, 0, 1) * (r.s > this.szczyt ? clamp((NAST.dobry - this.klasa) / .1, 0, 1) : 1) : 0, goni = ja.t === null && r.s < ja.s && this.miejsce === 1 ? clamp(4 - (t - this.kiedy(ja, r.s)) / 4, 0, 1) : 0;
    let nac = 0, limit = 9, vMax = 60, linia, wyprz = false, calosc = false; // nac: 0 swoje tempo, 1 najmocniejsze stukanie
    if (r.t !== null) { vMax = Math.max(4.5, this.vb[i] * .8 - (r.s - dr.meta) * .06); linia = 1.2; }
    else if (wdol) {
      const post = (r.s - this.szczyt) / (dr.meta - this.szczyt), finisz = r.s > dr.meta - 1000; let tem = (r.forma * (1 - NAST.dop * clamp(NAST.dobry - this.klasa, 0, .16)) + NAST.poscig * goni - (post > r.kryzys ? .18 : 0) + (finisz && r.nogi > .2 ? .03 : 0)) * r.fala * (1 - NAST.luz * luz); if (post > r.blad) { r.blad = 9; r.dl = this.ok(2.2, 3.6); } if (r.dl > 0) { r.dl -= h; tem *= .72; }
      // przestrzelona agrafka: szeroko do krawędzi, prawie stop, i od nowa
      if (post > r.przestrzal && this.vb[i] < 8.5) { r.przestrzal = 9; r.postoj = this.ok(2.6, 4.4); r.szer = -Math.sign(p.k || 1); this.zdarz('szeroko', r); if (zaMna > 0 && zaMna < 130) this.mow(KOMUNIKATY['szeroko_' + r.id] ? 'szeroko_' + r.id : 'szeroko', 3); }
      this.atakuj(r, h, t); if (r.atak) tem *= 1.03; vMax = this.vb[i] * tem; if (r.postoj > 0) { r.postoj -= h; vMax = Math.min(vMax, 2.2); }
      if (r.v > vMax - 1) limit = 0; else if (r.nogi > (r.atak || finisz ? 0 : r.sprint + .25 * luz) && r.v < T.obroty + 2) nac = 1; // na ostatnim kilometrze kto ma nogi, ten rusza
      wyprz = true; linia = r.postoj > 0 ? r.szer * (p.hw - .6) : this.tor[Math.min(dr.n - 2, Math.floor(r.s + r.v * .45 + 1))] + r.odch;
    } else {
      this.atakuj(r, h, t); this.reaguj(r, t); vMax = this.vb[i] * .97; const u = (r.s - this.start) / (this.szczyt - this.start), sam = dp > 9 || prz.tryb === 'zmiana'; linia = clamp(1.1 - dr.wez(r.s + 7, this.q).k * 5, -(p.hw - .9), p.hw - .9);
      if (r.tryb === 'atak') { nac = 1; calosc = r.zCalosc; wyprz = true; }
      else if (r.tryb === 'goni') { const d = r.cel.s - r.s; if (r.nogi < r.dno || d > 42 || t - r.odK > 40) r.tryb = 'tempo'; else { nac = d > 2.4 ? clamp((d - 2.4) * .35 + (r.cel.v - r.v) * .8, 0, 1) : 0; calosc = r.cel.calosc && d > 3.5 && r.nogi > .35 && r.typ !== 'zjazdowiec'; wyprz = prz !== r.cel || d > 5; if (d < 4 && !r.cel.atak && t - r.odK > 5) r.tryb = 'tempo'; } }
      else if (r.tryb === 'zmiana') { r.ile += h; if (tylny > 7 && dp > 2.3 && (zaMna > 3 || zaMna < 0) && Math.abs(r.off - prz?.off) < .6 || r.ile > 14) { r.tryb = 'grupa'; r.ile = 0; } if (tylny < 7) linia -= 1.6; else if (zaMna > 0 && zaMna < 3.4) linia = r.off; else if (prz) linia = prz.off; }
      else if (r.tryb === 'grupa') { if (sam) { r.ile += h; if (r.ile > r.zmianaPo && tylny < 5) { r.tryb = 'zmiana'; r.ile = 0; r.zmianaPo = this.ok(11, 16); } } else r.ile = 0; if (r.id === 'lindner' && u > .3 || dp > 14 && dp < 160) r.tryb = 'tempo'; }
      else if (r.tryb === 'tempo') { wyprz = true; // kto ma zapas, dokłada, żeby nie zgubić koła; Lindner jedzie swoje aż do końcówki
        const zapas = r.typ === 'zjazdowiec' ? .5 : r.typ === 'goral' ? .35 : u > .75 ? .4 : 2; if (dp > 3 && dp < 45 && r.nogi > zapas) nac = .3;
        if (r.id === 'lindner' && !r.dyk && zaMna > 2 && zaMna < 25 && t > 30) { r.dyk = 1; this.mow('tempo_lindner', 1); } }
      r.wstT -= h; if (r.wst > 0) r.wst -= h; else if (r.wstT <= 0 && sl > .07) { r.wst = this.ok(3, 6); r.wstT = r.wst + this.ok(14, 28); } // na stromym co jakiś czas wstaje z siodełka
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
  // wspólne dla rywali i Sartoriego: koło przed nosem, moc, opór, hamowanie
  rusz(r, h, vMax, pedal, calosc, limit, chowa, p) {
    const T = r.T, dr = this.dr, sl = p.spadek; let os = 0;
    for (const o of this.wsz) { const d = o.s - r.s; if (o === r || d <= 0 || d > 12) continue; const bok = Math.abs(o.off - r.off); if (bok < 1.05) os = Math.max(os, clamp((8 - d) / 2.5, 0, 1)); if (bok < (o.tryb === 'zmiana' ? .6 : .78)) vMax = Math.min(vMax, Math.max(0, o.v + (d - 2.1 - (sl < -.02 ? o.v * .06 : 0)) * (d < 2.1 ? 2.5 : .9))); }
    r.oslona += (os - r.oslona) * Math.min(1, h * 3); r.tuck += ((chowa && r.v > T.obroty && r.v < vMax - .5 ? 1 : 0) - r.tuck) * Math.min(1, h * 3); if (r.v > vMax) limit = Math.min(limit, clamp(1 - (r.v - vMax) * 3, 0, 1));
    const bylo = r.bomba, P = krecenie(T, r, pedal, calosc, limit, r.oslona, r.v, h); r.calosc = calosc && r.bomba <= 0; r.stojka = r.calosc || r.wst > 0 && r.bomba <= 0 && r.v < 9 && P > T.tempo * .6; r.stoi += ((r.stojka ? 1 : 0) - r.stoi) * Math.min(1, h * 4); if (r.bomba > bylo + 1 && !r.pomocnik) { this.zdarz('bomba', r); const d = r.s - this.ja.s; if (d > -8 && d < 70 && KOMUNIKATY['bomba_' + r.id]) this.mow('bomba_' + r.id, 3); }
    const n = Math.atan(sl), a = -G * Math.sin(n) + Math.min(P / Math.max(r.v, 2.5) / T.waga, 3.2) - .5 * (T.cda - T.tuck * r.tuck) * (1 - OSLONA * r.oslona) * r.v * r.v / T.waga - .049 * Math.cos(n), luzem = r.v + a * h;
    r.v = Math.max(0, luzem > vMax ? Math.max(vMax, r.v - 6.5 * h) : luzem); r.moc = P; r.kadencja += (obroty(r.v, P / T.tempo, r.stojka) - r.kadencja) * Math.min(1, h * 6); r.korba += h * r.kadencja / 60 * Math.PI * 2;
    r.s = Math.min(dr.n - 3, r.s + r.v * h); const fi = Math.atan(r.v * r.v * p.k / G) * .9 + r.vf * .07; r.fi += (clamp(fi, -.8, .8) - r.fi) * Math.min(1, h * 7);
  }
  // z jaką prędkością jedzie w tym miejscu spokojna grupa
  wGrupie(s) { return NAST.grupa / (G * Math.max(.01, this.sr[clamp(Math.floor(s), 0, this.dr.n - 1)]) + .1); }

  atakuj(r, h, t) {
    if (r.atak) { r.zostalo -= h; const dno = r.zCalosc ? 0 : r.dno; if (r.zostalo <= 0 || (r.nogi <= dno && !(r.zCalosc && r.glebia < r.przesada)) || (r.typ === 'goral' && r.s > this.szczyt + 15)) { r.atak = r.zCalosc = false; r.tryb = 'tempo'; } return; }
    const a = r.plan[0]; if (!a || r.s < a.s) return; r.plan.shift(); if (r.nogi < (a.calosc ? .06 : .35) || r.bomba > 0) return;
    // o wejście w tłum na stojąco walczy tylko ten, kto ma jeszcze kogo wyprzedzić albo kogo się bać
    if (a.calosc && this.wsz.some(o => o.s > r.s + 26 && !o.pomocnik)) return;
    this.zdarz('atak', r); r.atak = true; r.tryb = 'atak'; r.zCalosc = !!a.calosc; r.zostalo = a.dl + (a.calosc ? 12 * r.przesada : 0); if (r.s < this.szczyt) { this.zryw = { kto: r, t, nr: this.tn + t + r.s }; if (!a.calosc) this.slad.ataki.push({ nazwa: r.nazwa, s: this.ja.s, nogi: this.ja.nogi, r }); } this.mowAtak(r);
  }
  // cudzy atak: goni, komu pasuje i kto ma z czego; reszta puszcza
  reaguj(r, t) {
    const z = this.zryw; if (!z || z.kto === r || z.nr === r.zr) return; if (r.tz !== z.nr) { r.tz = z.nr; r.zegarT = t + this.ok(.5, 1.3); return; } if (t < r.zegarT || z.kto.s < r.s - 2 && t - z.t < 12) return; r.zr = z.nr; if (r.atak) return;
    const d = z.kto.s - r.s, u = (r.s - this.start) / (this.szczyt - this.start); if (d < -6 || d > 40) return;
    const szansa = z.kto.gracz && r.nogi > .4 ? (r.typ === 'goral' ? .9 : r.id === 'lindner' ? .5 : .35) : r.typ === 'goral' ? (r.nogi > .5 ? .7 : .15) : r.typ === 'zjazdowiec' ? (r.nogi > .6 && u > .72 ? .25 : .08) : .1;
    if (this.los() < szansa) { r.tryb = 'goni'; r.cel = z.kto; r.odK = t; r.dno = this.ok(.15, .4); this.zdarz('kontra', r, z.kto); } else if (r.tryb !== 'zmiana' && (d > 6 || u > .38)) r.tryb = 'tempo';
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
  // Sartori wychodzi przed gracza i ciągnie. Zwraca false, gdy nie może (już ciągnie, nie ma zmian, jest za daleko).
  pomoc(sam = false) {
    const w = this.w, W = this.pomocnik; if (W.odpadl || W.zostalo < 1 || W.ciagnie || w.tryb === 'idzie' || this.ja.t !== null || Math.abs(w.s - this.ja.s) > 45) return false;
    W.zostalo--; W.ciagnie = true; W.sek = NAST.ciagnie; w.tryb = 'idzie'; w.szuka = 0; w.odT = this.czas; this.mow(sam ? 'sartori_wraca' : 'sartori_idzie', 4); this.zdarz('winda_rusza', w, this.ja, W.zostalo); return true;
  }
  winda(h, t, bike) {
    const w = this.w, W = this.pomocnik, ja = this.ja, dr = this.dr, p = dr.wez(w.s, this.p), i = Math.min(dr.n - 1, Math.floor(w.s)), d = w.s - ja.s, wdol = w.s > this.szczyt || p.spadek < -.02, lezy = !!bike.upadek; w.spadek = p.spadek; w.slaby = W.odpadl;
    let v, linia, limit = 9, c = this.vb[i] * (wdol ? clamp(.86 + (this.klasa - 1) * .8, .74, .96) : .97); w.nogi = w.sufit = 1; w.pusto = false; w.glebia = w.bomba = 0;
    if (lezy) { if (W.ciagnie) { W.ciagnie = false; W.zostalo++; w.tryb = 'za'; } w.czeka = W.zostalo > 0; }
    else if (w.czeka) { w.czeka = false; if (Math.abs(d) < 45) this.pomoc(true); }
    const tor = wdol ? this.tor[Math.min(dr.n - 2, Math.floor(w.s + w.v * .45 + 1))] : clamp(.9 - dr.wez(w.s + 7, this.q).k * 5, -(p.hw - .9), p.hw - .9);
    if (W.odpadl) { v = wdol ? c * .8 : 4.2; linia = p.hw - .7; limit = .8; }
    else if (w.tryb === 'idzie') { v = ja.v + clamp((3.6 - d) * 1.3, .8, 3.4); // wychodzi tą stroną, po której jest luźniej, i co chwilę sprawdza, czy nadal
      if ((w.szuka -= h) <= 0) { w.szuka = 1.2; let L = p.hw - .55, P = p.hw - .55; for (const o of this.wsz) { const x = o.s - w.s; if (o === w || x < -1 || x > 7) continue; if (o.off < ja.off + .3) L = Math.min(L, o.off + p.hw - .55); if (o.off > ja.off - .3) P = Math.min(P, p.hw - .55 - o.off); } w.strona = P >= L ? 1 : -1; w.tor = w.strona > 0 ? p.hw - .55 - Math.max(0, P - 1.1) * .6 : -(p.hw - .55) + Math.max(0, L - 1.1) * .6; }
      linia = d < 2.3 ? w.tor : ja.off; if (d > 2.4) { w.tryb = 'ciagnie'; w.tor = w.off; } else if (t - w.odT > 14) { w.tryb = 'za'; w.strona = 0; W.ciagnie = false; W.zostalo++; } }
    else if (w.tryb === 'ciagnie') {
      // tempo ponad własnym gracza, ale nigdy nie odjeżdża: trzyma 3 do 4 m przed jego kołem
      W.sek -= h; const G0 = this.typ.tempo / this.typ.waga * NAST.tempoPomocy * clamp(bike.moc / this.typ.tempo, 1, 1.32), cel = wdol ? 60 : G0 / (G * Math.max(.012, this.sr[i]) + .11); v = Math.min(cel, ja.v + (3.7 - d) * .9 + (wdol ? .3 : .15)); w.tor = mix(w.tor ?? w.off, tor, Math.min(1, h * .8)); linia = w.tor;
      if (W.sek <= 0) { W.sek = 0; W.ciagnie = false; w.tryb = 'schodzi'; w.strona = 0; this.zdarz('winda_koniec', w, ja, W.zostalo); if (W.zostalo === 0) { W.odpadl = true; this.mow('sartori_koniec', 3); } else if (W.zostalo === 1) this.mow('sartori_jedna', 2); }
    } else if (w.tryb === 'schodzi') { v = Math.max(3, ja.v - 1.3); w.strona ||= ja.off > .2 ? -1 : 1; linia = ja.off + w.strona * 1.25; if (d < -2.4) { w.tryb = 'za'; w.strona = 0; } }
    else { // wiezie się za graczem; gdy ktoś już siedzi na tym kole, ustawia się za nim
      const zajete = this.ry.some(r => r.s < ja.s - .6 && r.s > ja.s - 4 && Math.abs(r.off - ja.off) < .9), cel = zajete ? -5.6 : -2.9; v = lezy ? clamp((cel - d) * .8, 0, 6) : ja.v + (cel - d) * .6; linia = d > -1.5 ? ja.off + (w.off > ja.off ? 1.2 : -1.2) : Math.abs(d) < 12 ? ja.off : tor;
      if (d < -140 && !lezy) { W.odpadl = true; this.mow('sartori_odpadl', 2); }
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
    for (const r of this.ry) if (r.t === null && r.s < P.s + 2) { if (!r.wP) { r.wP = true; if (P.sek > 2 && !r.lapany) { r.lapany = true; if (!(this.byl.lapie > this.czas - 120)) { this.byl.lapie = this.czas; this.mow('peleton_lapie', 1); }; } } r.s = P.s + 2; r.v = Math.max(r.v, P.v); } else if (r.s > P.s + 12) r.wP = false;
  }
  // kiedy kolarz mijał metr s
  kiedy(r, s) { const i = Math.floor(s); if (i < 0) return (s - r.cz[0]) / 5.3; return i + 1 > r.do ? (r.t !== null && s >= this.dr.meta ? r.t : this.czas) : mix(r.cz[i], r.cz[i + 1], s - i); }

  // --- dziennik: co się dzieje w wyścigu, dla realizatora, komentatorów i grafiki ---
  zdarz(co, kto = null, komu = null, ile = null, s = null) { const id = r => r === null || typeof r === 'string' ? r : r.id; this.dziennik.push({ t: Math.round(this.czas * 100) / 100, s: Math.round((s ?? (kto?.s ?? this.ja.s)) * 10) / 10, co, kto: id(kto), komu: id(komu), ile: typeof ile === 'number' ? Math.round(ile * 10) / 10 : ile }); }
  kronika(h, t, bike) {
    const K = this.kr, ja = this.ja, dr = this.dr, me = dr.meta;
    if (bike.upadek) { if (!K.lezy) this.zdarz('gleba', ja); K.lezy = true; } else K.lezy = false; const bo = bike.bomba > 0; if (bo && !K.bomba) this.zdarz('bomba', ja); K.bomba = bo;
    const A = dr.agrafki; while (A[K.agr + 1] !== undefined && ja.s >= A[K.agr + 1]) { K.agr++; if (A[K.agr] >= this.start && A[K.agr] <= me) this.zdarz('agrafka', ja, null, K.agr + 1); }
    if (K.szer !== K.agr && K.agr >= 0 && ja.s > this.szczyt && Math.abs(ja.s - A[K.agr]) < 16 && Math.abs(ja.off) > dr.wez(ja.s, this.q).hw - .15) { K.szer = K.agr; this.zdarz('szeroko', ja); }
    if (dr.tlum?.length) for (const r of this.jada) if (!r.wTun && r.s >= this.tunel) { r.wTun = true; if (r.s < this.tunel + 30) this.zdarz('tunel', r, null, ++K.tun); }
    if (ja.s > me - 1000 && ja.t === null) { K.konc = bike.moc > this.typ.tempo * 1.14 ? K.konc + h : 0; if (K.konc > 1.2 && t - K.atak > 15) { K.atak = t; this.zdarz('atak', ja); } }
    if ((K.t -= h) > 0) return; K.t = .1; const kol = [...this.jada].sort((a, b) => (a.t ?? 1e9) - (b.t ?? 1e9) || b.s - a.s), L = kol[0], pod = s => s < this.szczyt, rot = (a, b) => pod(a.s) && !a.gracz && !b.gracz && (a.tryb === 'grupa' || a.tryb === 'zmiana') && (b.tryb === 'grupa' || b.tryb === 'zmiana');
    if (L.t === null) { while (K.km > 1 && L.s >= me - (K.km - 1) * 1000) this.zdarz('km', L, null, --K.km); if (!K.fin && L.s >= me - 300) { K.fin = 1; this.zdarz('finisz', L); } }
    if (K.lider === null) K.lider = L.id; else if (L.id !== K.lider) { if ((K.lidT += .1) > 1) { const b = this.jada.find(r => r.id === K.lider); if (!rot(L, b)) this.zdarz('zmiana_lidera', L, b); K.lider = L.id; } } else K.lidT = 0;
    for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) { const a = this.jada[i], b = this.jada[j], k = a.id + ' ' + b.id, P = K.pary[k] ||= { z: a.s >= b.s ? 1 : -1, t: 0, o: -99 }; if (a.t !== null || b.t !== null) continue; const d = a.s - b.s;
      if (Math.sign(d) !== P.z && Math.abs(d) > (pod(a.s) ? 2.2 : 1.5)) { if ((P.t += .1) > .6) { P.z = Math.sign(d); P.t = 0; const x = d > 0 ? a : b, y = d > 0 ? b : a; if (!rot(x, y) && t - P.o > 5) { P.o = t; this.zdarz('wyprzedzenie', x, y); } } } else P.t = 0; }
    for (let i = 1; i < 6; i++) { const a = kol[i - 1], b = kol[i]; if (a.t !== null || b.t !== null) continue; const g = t - this.kiedy(a, b.s), k = a.id + ' ' + b.id, D = K.dziury, n = [2, 4, 7, 12, 20].filter(x => g >= x).length;
      if (D[k] === undefined) D[k] = n; else if (n > D[k]) { D[k] = n; const odp = pod(b.s) && n === 1 && !(this.zryw && this.zryw.kto === a && t - this.zryw.t < 25); this.zdarz(odp ? 'odpada' : 'dziura', odp ? b : a, odp ? a : b, g); } else if (g < .7 && D[k] > 0) { D[k] = 0; if (g > 0) this.zdarz('doskok', b, a); }
      const C = K.kolo; if (a.s - b.s > 1.2 && a.s - b.s < 5.5 && Math.abs(a.off - b.off) < .8) { C[k] = (C[k] || 0) + .1; if (C[k] > 5 && t - (C[b.id] ?? -99) > 45 && !rot(a, b)) { C[b.id] = t; this.zdarz('na_kole', b, a); } } else C[k] = 0; }
    const pp = [40, 30, 20, 15, 10, 5, .5].filter(x => this.peloton.sek <= x).length; if (pp > K.pel && ja.t === null) { this.zdarz('peleton', null, null, Math.round(this.peloton.sek)); K.pel = pp; }
  }

  // --- dla ekranu ---
  tabela() {
    const t = [...this.jada].sort((a, b) => (a.t ?? 1e9) - (b.t ?? 1e9) || b.s - a.s), p = t[0];
    t.forEach((r, i) => { r.miejsce = i + 1; r.strata = i === 0 ? 0 : r.t !== null ? r.t - p.t : Math.max(0, this.czas - this.kiedy(p, Math.min(r.s, this.dr.meta))); }); return t;
  }
  get miejsce() { const a = this.ja; let m = 1; for (const r of this.ry) if (a.t !== null ? r.t !== null && r.t < a.t : r.t !== null || r.s > a.s) m++; return m; }
  obok(kier) { const a = this.ja; let n = null, d0 = 1e9; for (const r of this.ry) { const d = (r.s - a.s) * kier; if (d > 0 && d < d0) { d0 = d; n = r; } } return n && { id: n.id, nazwa: n.nazwa, kolor: n.kolor, m: d0, sek: Math.max(0, this.czas - (kier > 0 ? this.kiedy(n, a.s) : this.kiedy(a, n.s))) }; }
  get przod() { return this.obok(1); }
  get tyl() { return this.obok(-1); }

  // --- radio ---
  mow(klucz, waga = 1) { if (!KOMUNIKATY[klucz] || this.ja.t !== null && !klucz.startsWith('meta')) return; const t = klucz.split('_')[0]; this.kom = this.kom.filter(k => k.waga > waga || k.t !== t && waga < 3); this.kom.push({ t, klucz, tekst: KOMUNIKATY[klucz], waga, o: this.czas }); }
  // najwyżej jedno zdanie na 8 s; w zakrętach zjazdu i zaraz za przełęczą cisza. Zapowiedź drogi ma sens tylko na czas albo wcale.
  radio() {
    this.kom = this.kom.filter(k => this.czas - k.o < (k.t === 'droga' ? 1 : 2.5 + k.waga * 2)); const k = this.kom.find(k => k.t === 'droga') || this.kom[0], ja = this.ja, cz = this.czas - this.ostR; if (!k || cz < (k.t === 'meta' ? 0 : k.t === 'droga' ? 4 : k.waga > 3 ? 3.5 : k.waga > 2 ? 5 : k.waga > 1 ? 8 : 10)) return null;
    if (k.t !== 'droga' && k.t !== 'atak' && ja.t === null && k.waga < 4 && ja.s > this.szczyt && (this.poSzczycie && this.czas < this.poSzczycie || Math.abs(ja.fi) > .3 || this.vb[Math.min(this.dr.n - 1, Math.floor(ja.s + ja.v))] < ja.v * 1.1)) return null;
    this.kom.splice(this.kom.indexOf(k), 1); this.ostR = this.czas; return { t: k.t, klucz: k.klucz, tekst: k.tekst };
  }
  mowAtak(r) {
    const d = r.s - this.ja.s; if (r.s > this.szczyt) { if (d > -12 && d < 60) this.mow('atak_' + r.id, 3); return; } if (d < -15 || d > 60 || r.zCalosc) return;
    const ile = this.slad.ataki.filter(a => a.nazwa === r.nazwa).length; this.mow(d > 30 || this.ja.nogi < .35 ? 'pusc_nogi' : this.typ.id === 'zjazdowiec' && this.szczyt - r.s < 350 ? 'pusc_dol' : ile > 1 && KOMUNIKATY[`atak_${r.id}_2`] ? `atak_${r.id}_2` : 'atak_' + r.id, 2);
  }
  naSzczycie() {
    const m = this.premia.length; this.slad.nogiSz = this.ja.nogi; this.mow(m === 1 ? 'premia_1' : m === 2 ? 'premia_2' : 'premia_dalej', 4); this.poSzczycie = this.czas + 13;
  }
  naMecie() { const m = this.miejsce; this.kom = []; this.mow(m < 4 ? 'meta_' + m : 'meta_dalej', 4); }
  // rzeczy, które warto zauważyć: komunikaty i materiał na analizę po mecie
  sledz(dt, bike, czas) {
    const ja = this.ja, S = this.slad, b = this.byl, sz = this.szczyt, me = this.dr.meta, W = this.pomocnik; if (ja.t !== null) return; const s = ja.s, m = this.miejsce, p = this.przod, t = this.tyl, raz = (k, waga = 1, co = 1e9) => { if (czas - (b[k] ?? -1e9) < co) return false; b[k] = czas; this.mow(k, waga); return true; }, dlugo = (n, tak) => (b[n] = tak ? (b[n] || 0) + dt : 0);
    if (bike.upadek && !b.lezy) { S.upadki.push(s); this.mow(S.upadki.length > 1 ? 'upadek_2' : 'upadek', 3); } b.lezy = !!bike.upadek;
    if (bike.glebia > .12) raz('glebia', 4, 60); if (bike.bomba > 1 && !(b.bylaB > 1)) { S.bomby.push(s); this.mow('bomba_ja', 3); } b.bylaB = bike.bomba;
    // kto wiezie się na kole gracza
    let nk = null; for (const r of this.ry) { const d = s - r.s; if (d > 1.2 && d < 5.5 && Math.abs(r.off - ja.off) < .8) nk = r; } b.wieziony = nk && nk.id === b.kto ? (b.wieziony || 0) + dt : 0; b.kto = nk ? nk.id : null;
    if (s < sz) { S.pod += dt; if (bike.oslona > .5) S.kolo += dt; const tu = this.tunel, tl = this.dr.tlum?.length;
      if (b.wieziony > 6 && !(b['k_' + nk.id] > czas - 70)) { b['k_' + nk.id] = czas; this.mow('kolo_' + nk.id, 1); } if (b.wieziony > 10 && m === 1 && !this.mocno && s < tu - 120) raz('ciagniesz', 1, 60);
      if (S.pust === null && (bike.pusto || bike.glebia > 0)) S.pust = { s, t: czas }; if (bike.pusto && !this.mocno) raz('nogi_puste', 2, 80);
      if (this.mocno > 9) { if (t && t.sek > 1.2 && m === 1) raz('sam_z_przodu', 2); else if (nk) raz('odpowiedz', 2, 40); }
      if (dlugo('tylT', m > 4 && ja.nogi > .5 && s > this.start + 150 && s < tu - 330) > 14) raz('z_tylu', 1);
      if (czas > 45 && s < tu - 330 && ja.nogi > .95 && this.mocno === 0) raz('nogi_sa'); if (W.zostalo === 3 && czas > 28 && s < sz - 200) raz('sartori_masz', 1); if (dlugo('gubi', this.w.tryb === 'ciagnie' && this.w.s - s > 8) > 1.5) raz('sartori_gubisz', 3, 40);
      for (const r of this.ry) { const a = r.plan[0]; if (a && !r.uw && !a.calosc && KOMUNIKATY['uwaga_' + r.id] && a.s - r.s > 14 && a.s - r.s < 40 && Math.abs(r.s - s) < 30 && czas > 20) { r.uw = 1; this.mow('uwaga_' + r.id, 1); } }
      if (s > sz - 500 && s < sz - 450) raz('szczyt_500'); if (this.ry.filter(r => r.slaby && r.s > s - 12 && r.s < s + 40).length > 1 && ja.nogi > .35 && s > this.start + 200) raz('szansa', 4);
      if (tl) { if (s > tu - 300 && s < tu - 180 && m > 2) raz('tunel_300', 2); if (s > tu - 125 && s < tu - 70 && m > 1) raz(this.typ.id === 'zjazdowiec' || ja.nogi < .3 ? 'tunel_kolo' : 'tunel_100', 3); if (s > tu - 55 && s < tu - 10 && m > 1 && m < 5 && ja.nogi > .25 && this.typ.id !== 'zjazdowiec') raz('tunel_teraz', 4); if (s > tu + 15 && s < sz - 60) raz(m === 1 ? 'tunel_pierwszy' : 'tunel_dalej', m === 1 ? 3 : 1); }
      if (s > sz - 105 && m < 4 && ja.nogi > .1) raz('sto', 2);
      for (const r of this.ry) if (!r.odp && r.s < s - 15 && r.s > s - 60 && r.v < ja.v && czas > 25) { r.odp = 1; this.mow('odpada_' + r.id, 1); } }
    else { if (ja.nogi > .85) S.pelne += dt; const U = this.droga(), lk = m === 1 ? -(t?.sek ?? 0) : this.luka(s);
      // zapowiedź agrafki, zanim trzeba zacząć hamować: najwyżej co druga, chyba że jest w niej coś szczególnego
      while (U[b.nU || 0] && U[b.nU || 0].s < s + 12) b.nU = (b.nU || 0) + 1; const u = U[b.nU || 0], doH = u ? (u.s - 24 - s) / Math.max(4, bike.v) : 9; if (u && doH < 3.4 && doH > 1.4 && b.byU !== u.s) { b.byU = u.s; const od = u.s - (b.mowU || 0); if (u.wazna && od > 130 || od > 200 && (b.licz = (b.licz ?? this.nr % 3) - 1) < 0) { b.mowU = u.s; b.licz = 1 + (this.nr + b.nU) % 2; this.mow(u.klucz, 2); } }
      if (this.kr.szer !== b.szer) { if (b.szer !== undefined && this.kr.szer >= 0 && ja.v > 7) raz('za_szybko', 1, 100); b.szer = this.kr.szer; } if (dlugo('prosto', bike.v > 10.5 && bike.tuck < .2 && Math.abs(bike.fi) < .15 && doH > 4.5) > 1.4) raz('nisko', 2, 130);
      // różnice: pierwsza po szczycie, potem tylko gdy coś się zmieniło
      const roz = () => { const a = Math.abs(lk), P = lk > 0 ? [3, 5, 10, 15, 20, 30] : [3, 5, 10, 15]; if (a < 2.3) return; const n = P.reduce((x, y) => Math.abs(y - a) < Math.abs(x - a) ? y : x); if (lk > 0 && b.lk - lk > 2.5) { if (raz('odrabiasz', 1, 90)) { b.lk = lk; b.lkT = czas; } return; } if (n === b.lkN && lk > 0 === b.lkZ) return; b.lkN = n; b.lkZ = lk > 0; b.lk = lk; b.lkT = czas; this.mow((lk > 0 ? 'strata_' : 'przewaga_') + n, 2); };
      if (this.poSzczycie) { if (czas > this.poSzczycie) { this.poSzczycie = null; roz(); } } else if (s > sz + 300 && czas - (b.lkT ?? czas - 30) > 38 && s < me - 600) roz();
      const T = r => r && this.jada.find(q => q.id === r.id), P = T(p), O = T(t); if (dlugo('zaKims', p && p.sek < 1.6 && P.id === b.ktoP) > 4 && s < me - 500) raz('przed_' + P.id, 1); b.ktoP = P?.id; if (dlugo('plecyT', t && t.sek < .9 && s > sz + 200 && s < me - 400) > 1.5 && !(b.plecy > czas - 60)) { b.plecy = czas; const k = 'za_' + O.id; raz(KOMUNIKATY[k] ? k : 'za_kims', 1, 1e9); }
      if (m < (b.m || m) && b.mT > 1.2 && t && t.sek < 1.5) { raz('miniety', 1, 150); b.m = m; b.mT = 0; } if (b.m === undefined || m >= b.m) { b.m = m; b.mT = 0; } else b.mT = (b.mT || 0) + dt;
      const ry = this.ry.filter(r => r.t === null && r.s > s + 25 && r.s < s + 130).sort((a, c) => a.s - c.s); if (ry[1] && ry[1].s - ry[0].s < 14 && s < me - 700) raz('dwoch', 1);
      if (s > me - 3000 && s < me - 2950) raz('km_3'); if (s > me - 2000 && s < me - 1950) raz('km_2'); if (s > me - 1000 && s < me - 900) raz(m === 1 ? 'km_1_przod' : 'km_1_tyl', 3);
      const blP = p && p.sek < 1.2, blT = t && t.sek < 3; if (s > me - 440 && s < me - 300 && blP) raz('finisz_czekaj', 4); if (s > me - 300) { if (m === 1 && blT) { if (s < me - 250 && !b.finisz_teraz) raz('finisz_przod', 4); } else if (blP) { if (s > me - NAST.wyjdz) raz('finisz_teraz', 4); } else if (!blT && !b.finisz_przod && !b.finisz_teraz) raz('finisz_sam', 3); }
      if (dlugo('pr', m === 1 && lk > -2.5) > 2.5 && czas > ja.tSzczyt + 20 && s < me - 1000) raz('prowadzisz', 2, 120); }
    { let q = null; while (this.progi.length && this.peloton.sek < this.progi[0]) q = this.progi.shift(); if (q && q < NAST.peleton) this.mow('peleton_' + q, q > 10 ? 1 : 2); }
    if (s > sz + 30) this.klasa += (clamp(bike.v / this.wz[Math.min(this.dr.n - 1, Math.floor(s))], 0, 1.4) - this.klasa) * Math.min(1, dt / 25); if (this.tv) this.klasa = Math.max(this.klasa, 1); // w transmisji nikt na nikogo nie czeka
  }

  // --- przewijanie i wersja z telewizji ---
  // zapis całego stanu w danej chwili (bez historii czasów: ta jest wspólna dla całego przejazdu)
  zrzut(bike, auto) { const wolne = (o, bez) => Object.fromEntries(Object.entries(o).filter(([k]) => !bez.includes(k)).map(([k, v]) => [k, kop(v)])); return { t: this.tn, s: bike.s, W: Object.fromEntries(STAN.map(k => [k, kop(this[k])])), P: { ...this.pomocnik }, dz: this.dziennik.length, K: this.wsz.map(r => wolne(r, ['k', 'T', 'cz'])), B: wolne(bike, ['dr', 'p', 'typ', 'scena']), A: auto ? wolne(auto, ['dr', 'p', 'q', 'tor', 'kt', 'v', 'prz']) : null }; }
  wczytaj(Z, zr, bike, auto) {
    const od = o => o === null || typeof o !== 'object' ? o : o['@'] ? this.wsz.find(r => r.id === o['@']) : Array.isArray(o) ? o.map(od) : Object.fromEntries(Object.entries(o).map(([k, v]) => [k, od(v)]));
    for (const k of STAN) this[k] = od(Z.W[k]); Object.assign(this.pomocnik, Z.P); this.wyn = null; this.dziennik = zr.dziennik.slice(0, Z.dz); this.wsz.forEach((r, i) => { Object.assign(r, od(Z.K[i])); if (r.cz !== zr.cz[i]) r.cz.set(zr.cz[i]); }); Object.assign(bike, od(Z.B)); if (auto && Z.A) Object.assign(auto, od(Z.A)); this.tyka = true;
  }
  // Ten etap bez gracza: cały przejazd z automatem, w tle, po kawałku. Zapamiętany, więc przewijanie jest potem natychmiastowe.
  wersjaTv(ziarno = this.nr, typ = this.typ, kawalek = 5) {
    const T = typeof typ === 'string' ? KOLARZE[typ] : typ, klucz = ziarno + T.id, M = this.wersje ||= new Map(); if (M.has(klucz)) return M.get(klucz);
    const praca = async () => {
      const w = new Wyscig(this.dr, null, { id: 'tv', szczyt: this.szczyt, typ: T }), b = new Rower(this.dr, T), a = new Autopilot(this.dr, { szczyt: this.szczyt, ziarno, typ: T }), we = { skret: 0, przod: 0, tyl: 0, pedal: 0, tuck: false, calosc: false }, Z = [], s0 = this.start; b.reset(s0); w.nowy(s0, b, ziarno, true); Z.push(w.zrzut(b, a)); let ost = 0, t0 = performance.now();
      const oddech = async () => { if (kawalek && w.tn % 60 === 0 && performance.now() - t0 > kawalek) { await new Promise(o => setTimeout(o)); t0 = performance.now(); } };
      while (w.ja.t === null && w.tn < 120 * 1000) { w.tyk(b, we, a); if (w.tn - ost >= 1200) { ost = w.tn; Z.push(w.zrzut(b, a)); } if (w.tn % 60 === 0) await oddech(); }
      while (w.jada.some(r => r.t === null) && w.tn < 120 * 1100) { w.dalej(b); if (w.tn % 60 === 0) await oddech(); }
      const q = w.wynik(); return { miejsce: q.miejsce, strata: q.strata, blad: a.blad, tab: q.tabela, premiaMiejsce: q.premiaMiejsce, dziennik: w.dziennik, zrzuty: Z, cz: w.wsz.map(r => r.cz), ziarno, typ: T.id };
    }; const o = praca(); M.set(klucz, o); if (M.size > 3) M.delete(M.keys().next().value); return o;
  }
  // za metą: gracz toczy się dalej sam, reszta dojeżdża
  dalej(bike) { this.tn += 2; bike.v = Math.max(3, bike.v - .04); bike.s = Math.min(this.dr.n - 40, bike.s + bike.v / 60); this.licz(bike); }
  // Ustawia transmisję w miejscu s (rozdziały). Bez policzonej wersji liczy ją najpierw; zwraca obietnicę.
  async przewin(s, bike, auto, ziarno = this.nr) {
    const V = await this.wersjaTv(ziarno, this.typ), Z = [...V.zrzuty].reverse().find(z => z.s <= s) || V.zrzuty[0], we = { skret: 0, przod: 0, tyl: 0, pedal: 0, tuck: false, calosc: false }; auto.nowy(ziarno, this.typ); this.wczytaj(Z, V, bike, auto); while (bike.s < s && this.ja.t === null) this.tyk(bike, we, auto); return this;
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
    if (this.miejsce === 1) return lSz < -2 ? `Etap wygrany na podjeździe: ${sekundy(-lSz)} przewagi na szczycie i nikt już nie doszedł.` : lSz > 1.5 ? `Na szczycie ${sekundy(lSz)} straty, odrobione w dół. Siły dobrze rozłożone.` : 'Na szczycie wszyscy razem. Etap rozstrzygnięty na hamowaniach.';
    if (S.bomby.length && od(S.bomby[0]) > 40) { const d = lSz - this.luka(S.bomby[0]); if (d > 1) K.push([d + 2, `Odcięcie ${od(S.bomby[0])} m przed szczytem kosztuje ${sekundy(d)}. Pełny wysiłek ma sens dopiero w zwężeniu.`]); }
    if (S.pust && od(S.pust.s) > 50) { const d = lSz - this.luka(S.pust.s); if (d > 1) K.push([d + 1.5, `Rezerwa kończy się ${od(S.pust.s)} m przed szczytem i stamtąd bierze się ${sekundy(d)} straty. Ten sam atak, tylko później.`]); }
    for (const a of S.ataki) { const g = s => this.kiedy(this.ja, s) - this.kiedy(a.r, s), d = g(Math.min(sz, a.s + 170)) - g(a.s); if (d > 2.5) K.push([d, `${a.nazwa} odjeżdża ${od(a.s)} m przed szczytem i zyskuje ${sekundy(d)}. ` + (zost > 1 ? 'To był moment na zmianę Sartoriego.' : a.nogi > .5 ? 'Siły były, zabrakło reakcji.' : 'Zabrakło nóg, wcześniej trzeba je oszczędzać na kole.')]); }
    if (S.nogiSz > .7 && lSz > 2) K.push([lSz * .7, `Na szczycie rezerwa prawie pełna i ${sekundy(lSz)} straty. Trzeba ją zużyć na ostatnich ${this.typ.id === 'zjazdowiec' ? 200 : 300} m podjazdu.`]);
    if (S.kolo < S.pod * .25 && lSz > 2) K.push([lSz * .6, 'Prawie cały podjazd bez osłony. Na kole to samo tempo kosztuje wyraźnie mniej.']);
    for (const u of S.upadki) { const d = this.luka(Math.min(me - 1, u + 80)) - this.luka(Math.max(0, u - 5)); K.push([d, `Upadek ${u > sz ? `w agrafce ${this.agrafka(u)}` : 'na podjeździe'} kosztuje ${sekundy(d)}. Bez niego jest walka w czołówce.`]); }
    if (S.pelne > 80 && lMe > lSz + 2) K.push([(lMe - lSz) * .6, `Na zjeździe rezerwa pełna przez ${Math.round(S.pelne / 10) * 10} s. Trzeba dokręcać na wyjściach z agrafek.`]);
    let gdzie = 0, ile = 0; for (let s = sz + 20; s < me - 260; s += 40) { const d = this.luka(s + 250) - this.luka(s); if (d > ile) { ile = d; gdzie = s + 125; } } if (ile > 1) K.push([ile, `Najwięcej, ${sekundy(ile)}, zostaje w agrafce ${this.agrafka(gdzie)}. Hamulec tam mocniej, ale krócej.`]);
    K.sort((a, b) => b[0] - a[0]); return (lMe < 2 ? `Do zwycięstwa brakuje ${sekundy(lMe)}. ` : '') + (K.length ? K[0][1] : 'Równy przejazd. O wyniku decyduje jeden dobrze wybrany atak.');
  }
}
