// Oprawa transmisji TRAGUARDO TV. Stale widać tylko znak stacji i cienki pasek u góry; podpisy, premia, radio i profil wjeżdżają na kilka sekund, zawsze po jednym.
// Każda grafika wjeżdża rysowana (kreska, nagłówek, treść), a schodzi szybko i po prostu gaśnie. Akcent jest jeden, róż: to, na co patrzy kamera.
import { osoba, TY, roznica, kolor, druzyna } from './obsada.js';
import { tabela, hms, BAZA, GRUPY, przebieg } from './ekran.js';
import { TRASA, PRZELECZE, KROTKO, DL, MIEJSCA, kmEtapu, czasDo, godzina, START } from './plan.js';
const $ = q => document.querySelector(q), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), gl = u => (u = clamp(u, 0, 1), u * u * (3 - 2 * u)), lb = (x, m = 1) => x.toFixed(m).replace('.', ','), napisz = (e, t) => { if (e.textContent !== t) e.textContent = t; };
const el = (n, k, t) => { const e = document.createElement(n); if (k) e.className = k; if (t != null) e.textContent = t; return e; };
const HC = [20, 15, 12], NA_PRAWO = ['Gavia', 'Mortirolo', 'Stelvio', 'Edolo'], POD = ['Ponte di Legno', 'Aprica'];
// co, jakim słowem i jak ważne: wyższe wchodzi w miejsce niższego
const SLOWA = { atak: ['Atak', 5], kontra: ['Odpowiada', 3], odpada: ['Traci kontakt', 4], bomba: ['Bez sił', 4], winda_rusza: ['Daje zmianę', 3], szeroko: ['Szeroko w agrafce', 4], gleba: ['Upadek', 6], zmiana_lidera: ['Na czele', 3], doskok: ['Dojechał', 2], puscil: ['Puszcza koło', 3], ucieczka: ['Ucieczka', 5], zlapani: ['Koniec ucieczki', 5] };
// to, co dzieje się z całą grupą, dostaje podpis bez nazwiska
const GRUPOWE = { zwezenie: z => { const d = druzyna(z.kto?.id ?? z.kto); return z.ile ? ['W zwężeniu', `73 na ${z.ile}. miejscu`, 5] : ['Zwężenie', d ? d.nazwa : 'Dalej jeden pas', 5, d, d && 'na czele']; }, pociag: z => { const d = druzyna(z.kto); return d && ['Na czele', d.nazwa, 2, d]; }, odcieci: z => ['Dziura w grupie', z.ile ? Math.round(z.ile) + ' m' : 'grupa się dzieli', 4], rampa: z => ['Rampa', Math.round(z.ile) + '%', 4], roznica: z => z.ile > 0 && ['Przewaga ucieczki', roznica(z.ile), 2] };
const PO_BLEDZIE = { wczesnie: 'atak za wcześnie', tunel: 'za daleko przed zwężeniem', zjazd: 'strata na hamowaniach', finisz: 'finisz za wcześnie' };
// radio drużyn jako cytat, najwyżej dwa razy w wyścigu
const RADIO = {
  atak: { salcedo: ['ty', 'Kuba, Salcedo pojechał. Nie skacz, siedź na kole.'], ocampo: ['ty', 'Ocampo poszedł. Czekaj, Kuba, czekaj na Sartoriego.'], brandvold: ['brandvold', 'Dobrze, teraz mocno. Masz trzy sekundy.'] },
  odpada: { hoekstra: ['hoekstra', 'Swoim tempem. Na zjeździe do nich wrócisz.'], lindner: ['lindner', 'Trzymaj trzysta osiemdziesiąt watów, nie więcej.'] },
  premia: { salcedo: ['salcedo', 'Punkty mamy. Teraz spokojnie, czternaście agrafek.'], brandvold: ['brandvold', 'Jesteś na szczycie. W dół nikt cię nie dogoni.'] },
};
const HTML = `<div id="tv-mapa"><div class="m"><img alt=""><svg viewBox="0 0 1000 1000"><path pathLength="1"/><path pathLength="1"/></svg></div><div class="p"></div><div class="nag"><p>Etap 17</p><p><b>Ponte di Legno, Passo dello Stelvio</b></p><p>${Math.round(DL)} km, trzy przełęcze</p></div></div>
<div id="tv-znak"><i class="logo"></i><b>TV</b><p><em>NA ŻYWO</em><time></time></p></div>
<div id="tv-pas"><svg class="zn" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22"/><path d="M12 34h18a4.6 4.6 0 0 0 0-9.2H19a4.6 4.6 0 0 1 0-9.2h7"/><path d="M26 15.6h9"/></svg><div><ol></ol><i class="ramka"></i><div id="tv-rzad"><p id="tv-szczyt"></p><p id="tv-tempo"><i></i><span></span></p><p id="tv-gdzie"><i class="moj">73</i><span></span></p></div></div></div>
<div id="tv-podpis"><i class="kr"></i><b class="nag"><span></span></b><p class="gr"><i></i><b></b><span></span></p><ol></ol></div>
<div id="tv-cytat"><svg viewBox="0 0 44 32" aria-hidden="true"><path d="M8 0h12l-6 32H0zM32 0h12l-6 32H24z"/></svg><p class="t"></p><p class="k"><b></b>radio drużyny</p></div>
<ol id="tv-wyniki"></ol>
<nav id="tv-profil" aria-label="Rozdziały transmisji"><svg viewBox="0 0 1000 100" preserveAspectRatio="none"><path/><path/><line/><line/></svg><div class="kto"></div><div class="roz"><button data-r="podjazd"><kbd>1</kbd>Podjazd</button><button data-r="zjazd"><kbd>2</kbd>Zjazd</button><button data-r="koniec"><kbd>3</kbd>Ostatni kilometr</button></div></nav>
<div id="tv-rog"><div id="tv-zeg"><p class="v"><svg viewBox="0 0 70 70"><path class="tor" d="M13.1 56.9A31 31 0 1 1 56.9 56.9"/><path class="luk" pathLength="100" d="M13.1 56.9A31 31 0 1 1 56.9 56.9"/></svg><b></b><small>km/h</small></p><p class="n"><svg viewBox="0 0 70 70"><circle class="tor" cx="35" cy="35" r="31"/><g clip-path="url(#tv-kolo)"><path class="stok" d="M-40 0H40V60H-40Z"/></g><clipPath id="tv-kolo"><circle cx="35" cy="35" r="30"/></clipPath></svg><b></b><small>%</small></p></div><div id="tv-wejdz"><p></p><button><kbd>SPACJA</kbd><span>wchodzę</span></button></div></div>
<button id="tv-oddaj"><kbd>T</kbd>wracam do transmisji</button>`;

const wielka = t => t ? t[0].toUpperCase() + t.slice(1) : '';
// mała koszulka drużyny: góra, pas akcentu, spodenki
const koszulka = (e, d) => { e.hidden = !d; if (d && e.dz !== d.skrot) { e.dz = d.skrot; const [a, b, c] = d.kolory.map(kolor); e.style.background = `linear-gradient(${a} 46%,${c} 0 60%,${b} 0)`; } };
const wybranyAkt = i => document.querySelectorAll('#akty button').forEach((b, j) => { b.classList.toggle('jest', j === i); b.classList.toggle('przed', j < i); b.setAttribute('aria-pressed', j === i); });

export class Studio {
  // a: { wejdz, wlacz, oddaj, rozdzial, zmienKolarza, skrot? }, o: { dr, start, szczyt, meta, T }
  constructor(a, o = {}) {
    this.a = a; this.ustaw(o); const e = this.e = el('div', 'wy'); e.id = 'tv'; e.innerHTML = HTML; document.body.insertBefore(e, $('#start')); const q = s => e.querySelector(s);
    this.czas = q('time'); this.zywo = q('#tv-znak em'); this.pas = q('#tv-pas ol'); this.ram = q('#tv-pas .ramka'); this.sz = q('#tv-szczyt'); this.tem = q('#tv-tempo'); this.gdz = q('#tv-gdzie'); this.pod = q('#tv-podpis'); this.cyt = q('#tv-cytat'); this.wyn = q('#tv-wyniki'); this.prof = q('#tv-profil'); this.zg = q('#tv-zeg'); this.mp = q('#tv-mapa'); this.wej = q('#tv-wejdz'); this.odd = q('#tv-oddaj');
    this.t = null; this.zeg = this.cz = 0; this.kol = []; this.bylo = {}; this.pokaz = null; this.mysz = -9; this.nastProf = 60; this.odst = 0; this.nowyWyscig(); e.dataset.akt = this.akt + 1; wybranyAkt(this.akt); this.mapaStart(q);
    if (this.dr) this.profil();
    q('#tv-wejdz button').addEventListener('click', () => a.wejdz?.()); this.odd.addEventListener('click', () => a.oddaj?.()); $('#wlacz')?.addEventListener('click', () => a.wlacz?.()); $('#p-tv')?.addEventListener('click', () => { $('#pauza').classList.remove('jest'); a.oddaj?.(); });
    const sk = $('#wm-skrot'); if (sk) { sk.hidden = !a.skrot; sk.addEventListener('click', () => a.skrot?.()); }
    this.prof.addEventListener('click', ev => { const b = ev.target.closest('button'); if (b) { b.blur(); this.rozdzial(b.dataset.r); } }); this.mp.addEventListener('pointerdown', () => { if (this.mapT !== null) this.mapT = Math.max(this.mapT, 5.5); });
    addEventListener('keydown', ev => { if (this.t === 'tv' && !ev.repeat && ev.target.tagName !== 'INPUT') { const r = { 1: 'podjazd', 2: 'zjazd', 3: 'koniec' }[ev.key]; if (r && this.akt === 2) this.rozdzial(r); } });
    for (const n of ['pointermove', 'pointerdown']) addEventListener(n, () => { this.mysz = this.zeg; }, { passive: true });
  }
  ustaw(o) { Object.assign(this, { dr: o.dr, start: o.start ?? 0, szczyt: o.szczyt, meta: o.meta ?? o.dr?.meta, akt: o.akt ?? 2 }); this.prz = PRZELECZE[this.akt]; if (this.e) this.e.dataset.akt = this.akt + 1; }
  // następna przełęcz: ta sama grafika, nowa droga
  przesiadka(o) { this.tv = o; this.ustaw(o); this.sprzatnij(); this.nowyWyscig(); this.pas.textContent = ''; if (this.dr) this.profil(); wybranyAkt(this.akt); }
  // gdzie na tej przełęczy skończył numer 73 z transmisji: wyścig ma to już policzone, trzeba zapytać, zanim zniknie razem z górą
  zTv() { const w = this.wysc, i = this.akt, H = this.hisTv ||= []; H[i] = null; w?.wersje?.get?.(w.nr + w.typ?.id)?.then?.(v => { if (v?.miejsce) H[i] = { akt: i, miejsce: v.miejsce }; }).catch?.(() => 0); }
  km(s) { return kmEtapu(this.akt, s, this.meta); }
  // przewijany wyścig sypie wydarzeniami hurtem i żadne nie dotyczy już tego, co widać; kto ogląda od szczytu, dostaje wynik premii
  async rozdzial(r) { this.mysz = -9; this.sprzatnij(); this.nowyWyscig(); this.skok = r; try { await this.a.rozdzial?.(r); } finally { this.skok = null; this.odPremii = r === 'zjazd' ? 2 : null; } }
  nowyWyscig() { this.mety = []; this.wyn.textContent = ''; this.radia = 0; this.ostRadio = -30; this.e.classList.remove('zegar'); }
  sprzatnij() { this.kol.length = 0; this.pokaz = null; this.odPremii = null; this.gr = this.G = this.duz = this.uj = null; this.bylo = {}; this.mapT = null; this.e.classList.remove('mapa'); for (const x of [this.pod, this.cyt, this.prof, this.mp, this.zg]) x.classList.remove('jest'); this.zwykle(); }
  zwykle() { this.blad = 0; this.wej.classList.remove('blad'); napisz(this.wej.firstChild, ''); }

  tryb(t) {
    const byl = this.t, B = document.body.classList; this.t = t; this.e.dataset.t = t; this.odst = 0; clearTimeout(this.tW); B.toggle('wjazd', t === 'jazda'); if (t === 'jazda') this.tW = setTimeout(() => B.remove('wjazd'), 1700);
    B.toggle('ztv', t === 'meta' && byl === 'tv'); if (t === 'przewijanie') this.zTv(); if (t === 'zapowiedz') this.nowyWyscig(); // kto oglądał do końca, widzi najpierw kolejnych na mecie, a tablicę z wynikami po chwili
    napisz(this.zywo, t === 'powtorka' ? 'POWTÓRKA' : t === 'przewijanie' ? 'SKRÓT' : 'NA ŻYWO'); if (t !== byl && !(t === 'meta' && byl === 'tv')) this.sprzatnij(); this.odd.classList.toggle('jest', t === 'jazda'); if (t === 'jazda') this.tOdd = 6;
    if (t === 'tv' && byl === 'zapowiedz' && this.obraz.naturalWidth && !matchMedia('(prefers-reduced-motion: reduce)').matches) { this.mapT = 0; this.e.classList.add('mapa'); this.pokaz = { e: this.mp, ile: 99, pri: 9 }; this.mapa(0); this.mp.classList.add('jest'); } else if (t === 'tv') this.odst = 1.6;
  }

  zdarzenie(z) {
    const { co, kto } = z; if (co === 'meta' && kto && (this.t === 'tv' || this.t === 'meta')) this.naMecie(osoba(kto), z.t);
    if (this.t !== 'tv' || this.skok) return; if (co === 'blad') { this.pokazBlad(z.kto, z); return; } if (co === 'przejecie' || co === 'oddanie') return;
    const r = RADIO[co]?.[kto && osoba(kto).id]; if (r && this.radia < 2 && this.zeg - this.ostRadio > 55 && (co !== 'premia' || z.ile === 1)) { this.radia++; this.ostRadio = this.zeg; this.dodaj({ typ: 'cytat', r, pri: 3.5, ile: 6.5, wazne: 14 }); }
    if (co === 'premia') { if (z.ile === 1) this.odPremii = 0; return; } if (co === 'km' || co === 'peleton') { if (co === 'km') this.nastProf = Math.min(this.nastProf, this.zeg + 1.2); return; }
    if (co === 'decyzja') { const d = this.dec, w = d?.[z.komu]; if (w?.nazwa) this.dodaj({ typ: 'podpis', nag: wielka(w.nazwa), L: [TY], pri: 5.5, ile: 5, wazne: 5 }); return; }
    if (GRUPOWE[co]) { const g = GRUPOWE[co](z), k = g && co + g[1], ost = this.bylo[k]; if (!g || ost && this.zeg - ost < 45) return; this.bylo[k] = this.zeg; this.dodaj({ typ: 'podpis', nag: g[0], tekst: g[1], druz: g[3], dop: g[4], L: [], pri: g[2], ile: 5, wazne: 6 }); return; }
    const s = SLOWA[co]; if (!s || !kto) return; if (/^k\d+$/.test(kto?.id ?? kto)) return; if (Array.isArray(kto)) { this.dodaj({ typ: 'podpis', nag: s[0], L: kto.slice(0, 4).map(osoba), pri: s[1], ile: 6.5, wazne: 7 }); return; } const o = osoba(kto), ost = this.bylo[o.id + co]; if (ost && this.zeg - ost < 20) return; this.bylo[o.id + co] = this.zeg; this.dodaj({ typ: 'podpis', nag: s[0], L: [o], pri: s[1] + (o.gracz ? .5 : 0), ile: 5, wazne: 5 });
  }
  pokazBlad(rodzaj, z = {}) {
    const d = Math.round(((rodzaj === 'finisz' ? this.meta : this.szczyt) - (z.s ?? this.s ?? 0)) / 10) * 10, m = this.m || ''; const T = { wczesnie: `Zaręba atakuje ${d > 0 ? d + ' m przed szczytem' : 'na zjeździe'}. Za wcześnie.`, tunel: `Zaręba jest ${m}. przed zwężeniem. Za daleko.`, zjazd: 'Zaręba hamuje za długo i traci koło.', finisz: `Zaręba rusza ${d} m przed metą. Za wcześnie.` };
    napisz(this.wej.firstChild, T[rodzaj] || 'Zaręba traci.'); this.wej.classList.add('blad'); this.blad = 9;
  }
  dodaj(x) { x.od = this.zeg; this.kol.push(x); this.kol.sort((a, b) => b.pri - a.pri); if (this.pokaz && x.pri > this.pokaz.pri + 1) this.schowaj(.35); }
  schowaj(przerwa = 1.4) { this.pokaz?.e.classList.remove('jest'); this.pokaz = null; this.odst = przerwa; }

  // ujecie: { rodzaj, kto, ciecie, t } od realizatora
  klatka(dt, wys, bike, dr, ujecie) {
    this.zeg += dt; this.s = bike.s; this.wysc = wys; if (wys.decyzja) this.dec = wys.decyzja; if (this.tOdd > 0 && (this.tOdd -= dt) <= 0) this.odd.classList.remove('jest'); const t = this.t; if (t !== 'tv' && t !== 'zapowiedz' && t !== 'powtorka' && t !== 'meta') return;
    if (this.mapT !== null) this.mapa(dt); else if (t === 'tv') this.kolejka(dt, wys, bike, ujecie); if (t === 'tv') { if (this.blad > 0 && (this.blad -= dt) <= 0) this.zwykle(); this.zegary(wys, bike, ujecie); }
    if ((this.cz -= dt) > 0) return; this.cz = .25; const me = this.meta ?? dr.meta, cz = this.czolo(wys, bike), d = Math.max(0, (DL - this.km(cz)) * 1000); napisz(this.czas, godzina(START + czasDo(this.prz.grane[0]) + (wys.czas || 0))); this.m = wys.miejsce;
    if (t === 'zapowiedz') { napisz($('#z-stan'), this.zapowiedz(d / 1000, wys)); return; } if (t === 'powtorka') return;
    if (this.mety.length) { this.stoper(wys); return; } if (t === 'meta') return; this.doMety = d >= 1000 ? (d >= 2e4 ? String(Math.round(d / 1000)) : lb(d / 1000)) + ' km' : Math.round(d / 10) * 10 + ' m'; const sz = this.akt === 2 ? this.szczyt - cz : (this.prz.do - this.km(cz)) * 1000; this.sz.classList.toggle('jest', sz > 0); if (sz > 0) napisz(this.sz, `do szczytu ${sz >= 1000 ? lb(sz / 1000) + ' km' : Math.round(sz / 10) * 10 + ' m'}`);
    this.rzad(wys, bike); if (this.akt < 2 && wys.grupy?.length) this.duze(wys); else { this.duz = null; this.grupy(wys); } this.ramka(ujecie); if (this.prof.classList.contains('jest')) this.znaczniki(wys, bike);
  }
  zapowiedz(km, wys) { const G = wys.grupy || [], u = G.find(g => g.id === 'ucieczka'), n = G.reduce((a, g) => a + (g.ile || 0), 0), km_ = km > 20 ? Math.round(km) : lb(km); if (!G.length) return this.akt === 2 ? `${km_} km do mety. Sześciu w ucieczce, peleton ${Math.round(wys.peloton?.sek || 0)} sekund za nimi.` : `${km_} km do mety. ${KROTKO[this.akt]}, ${this.prz.maks}% przed Tobą.`; return u && G.length > 1 ? `${km_} km do mety. ${u.ile || 'Kilku'} w ucieczce, ${GRUPY[G[1].id]?.toLowerCase() || 'reszta'} ${roznica(G[1].strata)} za nimi.` : `${km_} km do mety. ${n ? n + ' w peletonie' : 'Peleton razem'}, ${lb((this.prz.do - this.km(this.start)))} km do szczytu.`; }
  czolo(wys, bike) { let s = bike.s; if (this.akt < 2 && wys.grupy?.length) s = Math.max(s, wys.grupy[0].s || 0); for (const r of wys.jada || []) if (!r.gracz) s = Math.max(s, r.s); return s; }

  // jedna rzecz naraz: premia, zdarzenie, radio, kto jest w kadrze albo profil
  kolejka(dt, wys, bike, u) {
    const p = this.pokaz; if (p && (p.ile -= dt) <= 0) this.schowaj(); this.odst -= dt; if (this.mety.length) { if (this.pokaz) this.schowaj(); return; }
    const mysz = this.zeg - this.mysz < 3.2; if (mysz && this.pokaz?.e !== this.prof && (!this.pokaz || this.pokaz.pri < 9)) { this.schowaj(0); this.znaczniki(wys, bike); this.wlacz(this.prof, { ile: 3, pri: 8 }); } if (mysz && this.pokaz?.e === this.prof) this.pokaz.ile = Math.max(this.pokaz.ile, .5);
    if (this.odPremii != null && (this.odPremii += dt) > .5) { const L = wys.jada.filter(r => r.tSzczyt != null).sort((a, b) => a.tSzczyt - b.tSzczyt).slice(0, 3); if (L.length === 3 || this.odPremii > 5) { this.odPremii = null; if (L.length) this.dodaj({ typ: 'podpis', nag: 'Premia górska HC, Stelvio', L: L.map(osoba), dane: L.map((_, i) => HC[i] + ' pkt'), pri: 7, ile: 7.5, wazne: 9 }); } }
    if (u?.ciecie) this.uj = { kto: u.kto?.id ?? u.kto, t: 0, rodzaj: u.rodzaj }; if (this.uj) this.uj.t += dt;
    if (this.pokaz || this.odst > 0) return; this.kol = this.kol.filter(x => this.zeg - x.od < x.wazne); const x = this.kol.shift(); if (x) { if (x.typ === 'cytat') this.cytat(x); else this.podpis(x); return; }
    if (this.uj?.kto && this.uj.kto !== 'peleton' && this.uj.t > .9 && this.uj.t < 3 && (this.G || this.duz)) this.zKadru(this.uj); if (!this.pokaz && this.zeg > this.nastProf) { this.nastProf = this.zeg + 80; this.znaczniki(wys, bike); this.wlacz(this.prof, { ile: 7, pri: 2 }); }
  }
  wlacz(e, x) { this.pokaz = { ...x, e }; e.classList.add('jest'); }
  // z helikoptera widać grupę, więc podpis wymienia ją całą; z motocykla tego, za kim kamera jedzie
  zKadru(uj) {
    if (this.duz) { this.zKadruDuze(uj); return; } const o = osoba(uj.kto), n = this.G.findIndex(g => g.some(r => osoba(r).id === o.id)); if (n < 0) return; const g = this.G[n], lot = uj.rodzaj === 'heli', klucz = lot ? 'g' + g.map(r => osoba(r).id).sort().join() : 'u' + o.id, ost = this.bylo[klucz]; if (ost && this.zeg - ost < (lot ? 70 : 28) || lot && (g.length > 4 || this.G.length === 1)) return; this.bylo[klucz] = this.zeg;
    this.podpis({ nag: n === 0 ? (this.G.length === 1 ? 'Ucieczka' : 'Czoło wyścigu') : n === 1 ? 'Pościg' : 'Strata ' + roznica(this.kiedy(this.G[0][0], g[0])), L: lot ? g.map(osoba) : [o], ile: lot ? 6 : 5, pri: 1 });
  }
  // powtórka: co widać i kto to zrobił
  chwila(z) {
    if (!z || z === this.chw) return; this.chw = z; const N = { finisz: 'Finisz', premia: 'Premia górska', atak: 'Atak', wyprzedzenie: 'Wyprzedzenie', szeroko: 'Szeroko w zakręcie', styk: 'Kontakt', gleba: 'Upadek', kontra: 'Kontra', doskok: 'Doskok', odpada: 'Odpada' };
    this.pokaz?.e.classList.remove('jest'); this.podpis({ nag: N[z.co] || 'Powtórka', L: [z.co === 'finisz' && this.mety[0]?.o || osoba(z.kto)], ile: 9, pri: 5 });
  }
  podpis(x) {
    const e = this.pod, ol = e.querySelector('ol'), g = e.querySelector('.gr'); napisz(e.querySelector('.nag span'), x.nag); g.hidden = !x.tekst; if (x.tekst) { napisz(g.children[1], x.tekst); napisz(g.children[2], x.dop || ''); koszulka(g.children[0], x.druz); } ol.textContent = ''; x.L.forEach((o, i) => { const li = el('li', o.gracz ? 'moj' : ''); li.style.setProperty('--i', i); li.append(el('b', '', x.dane ? i + 1 : o.nr), el('span', '', o.nazwisko), el('i', 'fl ' + o.kraj), el('em', '', o.skrot)); if (x.dane) li.append(el('u', '', x.dane[i])); ol.append(li); }); this.wlacz(e, x);
  }
  cytat(x) { const [kto, t] = x.r; napisz(this.cyt.querySelector('.t'), t); napisz(this.cyt.querySelector('.k b'), osoba(kto).druzyna); this.wlacz(this.cyt, x); }

  // Zegary: prędkość i nachylenie tego, kogo pokazuje kamera. Tylko z bliska, a na stromym dopiero po chwili drugi.
  zegary(wys, bike, u) {
    const id = u?.kto?.id ?? u?.kto, z = this.zg, jest = this.mapT === null && !this.mety.length && id && id !== 'peleton' && u.rodzaj !== 'heli' && u.t > 1; z.classList.toggle('jest', !!jest); if (!jest || (this.czZ = (this.czZ ?? 0) + 1) % 12) return; const o = osoba(id), r = o.gracz ? bike : (wys.wsz || wys.jada).find(x => osoba(x).id === o.id); if (!r) return;
    const v = Math.round(r.v * 3.6), n = Math.round((r.spadek ?? this.nachylenie(r.s)) * 100), [a, b] = z.children; napisz(a.children[1], String(v)); a.querySelector('.luk').style.strokeDashoffset = 100 - clamp(v / 90, 0, 1) * 100; napisz(b.children[1], String(n).replace('-', '\u2212')); b.querySelector('.stok').style.transform = `translate(35px,44px) rotate(${clamp(-n * 1.5, -24, 24)}deg)`; b.classList.toggle('jest', Math.abs(n) >= 4 && u.t > 1.8);
  }
  nachylenie(s) { const y = q => this.dr.wez(clamp(q, 0, this.meta), {}).y; return (y(s + 4) - y(s - 4)) / 8; }

  // Grupy: kto jedzie dalej niż 1,2 s od poprzednika, ten jest już w następnej. Zmiana składu musi się utrzymać, zanim trafi na ekran.
  grupy(wys) {
    const cz = wys.czas || 0, kiedy = this.kiedy = (a, b) => a.t != null && b.t != null ? b.t - a.t : Math.max(0, cz - wys.kiedy(a, b.s)), L = [...wys.jada].sort((a, b) => (a.t ?? 1e9) - (b.t ?? 1e9) || b.s - a.s), G = []; for (const r of L) { const g = G[G.length - 1], ost = g?.[g.length - 1]; if (g && kiedy(ost, r) < 1.2) g.push(r); else G.push([r]); }
    while (G.length > 3) { const o = G.pop(); G[G.length - 1].push(...o); }
    const klucz = G.map(g => g.map(r => osoba(r).id).sort().join()).join('|'); this.stab = klucz === this.kand ? this.stab + 1 : 0; this.kand = klucz; if (klucz !== this.gr && (this.gr == null || this.stab >= 5)) { this.gr = klucz; this.uklad(G); }
    if (klucz === this.gr) this.G = G; const li = this.pas.children, p = wys.peloton; if (!li.length) return; napisz(li[0].querySelector('b'), this.doMety); this.G.forEach((g, i) => { if (i && li[i]) napisz(li[i].querySelector('b'), roznica(kiedy(this.G[0][0], g[0]))); }); const w = li[li.length - 1]; w.classList.toggle('blisko', p.zlapal || p.sek < 12); napisz(w.querySelector('b'), p.zlapal ? 'razem' : roznica(p.sek));
  }
  // Akty z całym peletonem: ucieczka, faworyci, peleton. Zamiast rzędu koszulek liczba kolarzy, w małych grupach koszulki.
  duze(wys) {
    const G = wys.grupy.filter(g => g.ile > 0 || g.kto?.length).slice(0, matchMedia('(max-width:500px)').matches ? 3 : 4), klucz = G.map(g => g.id + (g.kto || []).join()).join('|') + wys.wGrupieGracza; this.duz = G; this.stab = klucz === this.kand ? this.stab + 1 : 0; this.kand = klucz;
    if (klucz !== this.gr && (this.gr == null || this.stab >= 3)) { this.gr = klucz; G.forEach((g, i) => { const maly = (g.kto?.length || 0) >= (g.ile || 0) && g.ile <= 7, moja = g.id === wys.wGrupieGracza; this.komorka(i, '', maly ? g.kto.map(id => { const o = osoba(id); return o.gracz ? { gracz: true } : { kolor: druzyna(o.druzyna)?.kolory[0] }; }) : moja ? [{ gracz: true }] : []); }); while (this.pas.children.length > G.length) this.pas.lastChild.remove(); }
    if (klucz === this.gr) G.forEach((g, i) => { const li = this.pas.children[i]; if (!li) return; napisz(li.firstChild, `${g.nazwa || GRUPY[g.id] || ''}${g.ile ? ' ' + g.ile : ''}`); napisz(li.querySelector('b'), i ? roznica(g.strata) : this.doMety); });
  }
  // pod paskiem: ile do szczytu, kto pracuje na czele, gdzie w tłumie jedzie 73
  rzad(wys, bike) {
    const G = wys.grupy || [], moja = G.find(g => g.id === wys.wGrupieGracza), d = moja && moja.prowadzi != null && moja.prowadzi >= 0 ? druzyna(moja.prowadzi) : null, n = wys.tlum ? wys.wszystkich ?? G.reduce((a, g) => a + (g.ile || 0), 0) : 0; this.tem.classList.toggle('jest', !!d); if (d) { koszulka(this.tem.firstChild, d); napisz(this.tem.lastChild, d.nazwa); }
    const p = wys.pozycja; this.gdz.classList.toggle('jest', !!(p && n > 12)); if (p && n > 12) napisz(this.gdz.lastChild, `${p}. z ${n}`);
  }
  zKadruDuze(uj) {
    const o = osoba(uj.kto), g = this.duz.find(g => g.id === uj.kto || (g.kto || []).some(k => osoba(k).id === o.id) || o.gracz && g.id === this.wysc?.wGrupieGracza), lot = uj.rodzaj === 'heli'; if (!g) return; const klucz = lot ? 'g' + g.id : 'u' + o.id, ost = this.bylo[klucz]; if (ost && this.zeg - ost < (lot ? 70 : 28)) return; this.bylo[klucz] = this.zeg; const nag = g.nazwa || GRUPY[g.id] || '', d = g.prowadzi != null && g.prowadzi >= 0 ? druzyna(g.prowadzi) : null;
    if (lot && (g.ile || 0) <= 5 && g.kto?.length) this.podpis({ nag, L: g.kto.map(osoba), ile: 6, pri: 1 }); else if (lot) this.podpis({ nag, tekst: `${g.ile} kolarzy`, dop: d ? 'prowadzi ' + d.nazwa : '', druz: d, L: [], ile: 6, pri: 1 }); else if (o.nr) this.podpis({ nag, L: [o], ile: 5, pri: 1 });
  }
  komorka(i, nazwa, g = []) {
    let li = this.pas.children[i]; if (!li) { li = el('li'); li.append(el('small'), el('p')); li.lastChild.append(el('b'), el('span')); this.pas.append(li); } napisz(li.firstChild, nazwa); const k = li.lastChild.lastChild; k.textContent = ''; for (const r of g) { const x = el('i', r.gracz ? 'moj' : '', r.gracz ? '73' : null); if (!r.gracz) x.style.background = kolor(r.kolor); k.append(x); } return li;
  }
  uklad(G) {
    G.forEach((g, i) => this.komorka(i, i === 0 ? (G.length === 1 ? 'Ucieczka' : g.length === 1 ? osoba(g[0]).nazwisko : 'Czoło wyścigu') : g.length === 1 ? osoba(g[0]).nazwisko : i === 1 ? 'Pościg' : 'Dalej', g)); this.komorka(G.length, 'Peleton'); while (this.pas.children.length > G.length + 1) this.pas.lastChild.remove();
  }
  // obwódka przesuwa się na grupę, którą pokazuje kamera
  ramka(u) {
    const id = u?.kto?.id ?? u?.kto, L = this.pas.children, n = !id ? -1 : this.wysc?.grupy?.length && this.duz ? this.duz.findIndex(g => g.id === id || (g.kto || []).some(k => osoba(k).id === osoba(id).id) || osoba(id).gracz && g.id === this.wysc.wGrupieGracza) : id === 'peleton' ? L.length - 1 : (this.G || []).findIndex(g => g.some(r => osoba(r).id === osoba(id).id)), c = L[n]?.lastChild, s = this.ram.style; s.opacity = c ? 1 : 0; if (c) { s.left = c.offsetLeft + 'px'; s.top = c.offsetTop + 'px'; s.width = c.offsetWidth + 'px'; s.height = c.offsetHeight + 'px'; }
  }

  // Pierwszy na mecie zamienia pasek w zegar: jego czas i biegnąca strata. Następni dopisują się do wyników.
  naMecie(o, t) {
    if (this.mety.some(m => m.o === o)) return; if (!this.mety.length) { this.e.classList.add('zegar'); this.gr = null; this.pas.textContent = ''; napisz(this.komorka(0, 'Czas zwycięzcy').querySelector('b'), hms(BAZA + t)); this.komorka(1, 'Strata'); this.ram.style.opacity = 0; for (const x of [this.sz, this.tem, this.gdz]) x.classList.remove('jest'); }
    const n = this.mety.push({ o, t }), li = el('li', o.gracz ? 'moj' : ''); li.append(el('b', '', n), el('span', '', o.nazwisko), el('i', 'fl ' + o.kraj), el('em', '', o.skrot), el('u', '', n === 1 ? hms(BAZA + t) : '+' + roznica(t - this.mety[0].t))); this.wyn.append(li);
  }
  stoper(wys) { const w = this.pas.children[1]; if (w) napisz(w.querySelector('b'), '+' + roznica(Math.max(0, wys.czas - this.mety[0].t)).replace(/^(\d),\d$/, '0:0$1')); }

  // Otwarcie: prawdziwa pętla z Bormio na zdjęciu satelitarnym. Trasa się rysuje, kamera się oddala, a na końcu spada na przełęcz, tam gdzie zaczyna helikopter.
  mapaStart(q) {
    this.obraz = q('#tv-mapa img'); this.obraz.src = 't/mapa.webp'; this.mapEl = q('#tv-mapa .m'); this.trasa = [...this.mp.querySelectorAll('path')]; for (const p of this.trasa) p.setAttribute('d', TRASA); this.mapT = null; const w = q('#tv-mapa .p'); this.punkty = MIEJSCA.map(({ n, x, y, f }) => { const i = KROTKO.indexOf(n), s = el('span', (POD.includes(n) ? 'd' : NA_PRAWO.includes(n) ? 'p' : 'l') + (i < 0 ? ' mala' : '')); s.append(el('b', '', n)); if (i >= 0) s.append(el('em', '', PRZELECZE[i].wys + ' m')); if (n === 'Stelvio') s.append(el('u', '', 'HC')); w.append(s); return { s, x, y, f, n }; });
    const q2 = TRASA.slice(1).split(' ').map(p => p.split(',').map(Number)), mm = i => [Math.min(...q2.map(p => p[i])), Math.max(...q2.map(p => p[i]))]; this.kadr = { x: mm(0), y: mm(1) };
  }
  mapa(dt) {
    const t = this.mapT += dt; if (t > 6.3) { this.mapT = null; this.e.classList.remove('mapa'); this.schowaj(1.2); return; } const W = innerWidth, H = innerHeight, f = clamp((t - .35) / 4.1, 0, 1), pr = f * .55 + gl(f) * .45, { x: [x0, x1], y: [y0, y1] } = this.kadr, pion = W < H, sx = pion ? (x0 + x1) / 2 + 12 : H < 460 ? 500 : 450, sy = (y0 + y1) / 2 + (pion ? 20 : H < 460 ? -7 : 8), dol = Math.max(W / 2 / Math.min(sx, 1000 - sx), H / 2 / Math.min(sy, 1000 - sy)), k1 = Math.max(dol, Math.min(W / (x1 - x0 + (pion ? 165 : 180)), H / (y1 - y0 + 125))) * 1.01, z = W < H ? gl(t / 3.2) : gl(t / 4.6), nur = clamp((t - 5.5) / .8, 0, 1) ** 2;
    const gd = this.trasa[0].getPointAtLength(pr * (this.dl ||= this.trasa[0].getTotalLength())), st = this.punkty.find(p => p.n === KROTKO[this.akt]), k = k1 * Math.pow(W < H ? 1.35 : 2.1, 1 - z) * Math.pow(5, nur); let cx = gd.x + (sx - gd.x) * z, cy = gd.y + (sy - gd.y) * z; cx += (st.x - cx) * Math.sqrt(nur); cy += (st.y - cy) * Math.sqrt(nur); cx = clamp(cx, W / 2 / k, 1000 - W / 2 / k); cy = clamp(cy, H / 2 / k, 1000 - H / 2 / k);
    this.mapEl.style.transform = `translate(${(W / 2 - cx * k).toFixed(1)}px,${(H / 2 - cy * k).toFixed(1)}px) scale(${(k / 1.6).toFixed(4)})`; this.trasa.forEach((p, i) => { p.style.strokeWidth = (i ? 3.6 : 7) / k; p.style.strokeDashoffset = 1 - pr; }); for (const p of this.punkty) { p.s.classList.toggle('jest', pr >= p.f - .004 && nur < .2); p.s.style.transform = `translate(${((p.x - cx) * k + W / 2).toFixed(1)}px,${((p.y - cy) * k + H / 2).toFixed(1)}px)`; }
    this.mp.classList.toggle('koniec', t > 5.5); if (t > 5.85) this.mp.classList.remove('jest');
  }

  // Profil końcówki: ta sama rzeźba, po której jadą. Na nim rozdziały.
  profil() {
    const a = this.start, b = this.meta, n = 200, Y = Array.from({ length: n + 1 }, (_, i) => this.dr.wez(a + (b - a) * i / n, {}).y), lo = Math.min(...Y), hi = Math.max(...Y), y = this.wys = v => 92 - (v - lo) / (hi - lo) * 74, L = Y.map((v, i) => `${(i / n * 1000).toFixed(1)},${y(v).toFixed(1)}`).join(' L'), [p, q] = this.prof.querySelectorAll('path'), x = s => (s - a) / (b - a) * 1000; p.setAttribute('d', `M${L} L1000,100 L0,100Z`); q.setAttribute('d', 'M' + L);
    const gr = [this.szczyt, b - 1000]; this.prof.querySelectorAll('line').forEach((l, i) => { l.setAttribute('x1', x(gr[i])); l.setAttribute('x2', x(gr[i])); l.setAttribute('y1', 0); l.setAttribute('y2', 100); }); this.prof.style.setProperty('--a', x(gr[0]) / 10 + '%'); this.prof.style.setProperty('--b', x(gr[1]) / 10 + '%');
  }
  znaczniki(wys, bike) {
    const k = this.prof.querySelector('.kto'), L = [...(wys.jada || []).filter(r => !r.gracz), { peleton: 1, s: wys.peloton?.s ?? 0 }, { gracz: 1, s: bike.s }]; while (k.children.length < L.length) k.append(el('i')); const a = this.start, b = this.meta;
    L.forEach((r, i) => { const e = k.children[i], f = clamp((r.s - a) / (b - a), 0, 1), y = this.wys ? this.wys(this.dr.wez(clamp(r.s, a, b - 1), {}).y) : 50; e.className = r.gracz ? 'moj' : r.peleton ? 'pel' : ''; if (!r.gracz && !r.peleton) e.style.background = kolor(r.kolor); napisz(e, r.gracz ? '73' : ''); e.style.left = clamp(f * 100, 1.2, 98.8) + '%'; e.style.top = y + '%'; });
    const s = bike.s, r = s < this.szczyt ? 0 : s < b - 1000 ? 1 : 2; this.prof.querySelectorAll('button').forEach((e, i) => e.classList.toggle('teraz', i === r));
  }

  // Wynik z transmisji kontra przejazd gracza. ile: jaka część końcówki była w siodle (0..1).
  wynik(wynik, tv, ile = 1) {
    const e = $('#wmeta'), widz = ile < .03; e.classList.toggle('por', !!tv); e.classList.toggle('widz', widz); napisz($('#wm-rew'), widz ? 'Wchodzę' : 'Jeszcze raz'); if (tv) { const b = tv.blad?.rodzaj || tv.blad; napisz(e.querySelector('.tv b'), tv.miejsce + '.'); napisz(e.querySelector('.tv span'), tv.miejsce === 1 ? 'zwycięstwo' : ['+' + roznica(tv.strata), PO_BLEDZIE[b]].filter(Boolean).join(', ')); }
    tabela(wynik, widz ? null : tv?.tab); przebieg(wynik, widz ? null : { historia: (this.hisTv || []).filter(Boolean) }, this.wysc?.stan, this.tv?.zdjecia); napisz($('#wm-ile'), ile < .97 && !widz ? `W siodle ${lb(ile * (this.meta - this.start) / 1000)} z ${lb((this.meta - this.start) / 1000)} km końcówki, reszta jak w transmisji.` : '');
  }
}
