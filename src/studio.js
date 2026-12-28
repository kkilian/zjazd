// Grafika transmisji TRAGUARDO TV. Stale widać tylko znak stacji, dystans i różnice; pasek z nazwiskiem, premia i profil wjeżdżają na kilka sekund, zawsze po jednym.
// Róż znaczy na ekranie jedno: numer 73.
import { osoba, nazwisko, domyslne, roznica, kolor } from './obsada.js';
import { tabela } from './ekran.js';
const $ = q => document.querySelector(q), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lb = (x, m = 1) => x.toFixed(m).replace('.', ','), napisz = (e, t) => { if (e.textContent !== t) e.textContent = t; };
const GODZINA = 16 * 60 + 41, HC = [20, 15, 12, 10, 8, 6], SVG = 'http://www.w3.org/2000/svg';
// co, jakim słowem i jak ważne: wyższe wchodzi w miejsce niższego
const SLOWA = { atak: ['Atak', 5], kontra: ['Odpowiada', 3], odpada: ['Traci kontakt', 4], bomba: ['Odcięło go', 4], sartori_rusza: ['Daje zmianę', 3], winda_rusza: ['Daje zmianę', 3], szeroko: ['Szeroko', 4], gleba: ['Upadek', 6], zmiana_lidera: ['Na czele', 3], doskok: ['Dojechał', 2] };
const PO_BLEDZIE = { wczesnie: 'atak za wcześnie', tunel: 'za daleko przed zwężeniem', zjazd: 'strata na hamowaniach', finisz: 'finisz za wcześnie' };
const HTML = `<div id="tv-znak"><p><i class="logo"></i><b>TV</b></p><p><em>NA ŻYWO</em><time></time></p></div>
<div id="tv-gora"><p id="tv-km"><i></i><b></b><span>do mety</span></p><ol id="tv-wieza"></ol></div>
<div id="tv-pasek"><b class="nr"></b><div><p class="naz"></p><p class="dr"><span></span><em></em></p></div><p class="dane"><b></b><span></span></p><strong></strong></div>
<div id="tv-premia"><header><b>HC</b><p>Passo dello Stelvio<span>premia górska, 2757 m</span></p></header><ol></ol></div>
<nav id="tv-profil" aria-label="Rozdziały transmisji"><svg viewBox="0 0 1000 100" preserveAspectRatio="none"><path/><path/><line/><line/></svg><div class="kto"></div><div class="roz"><button data-r="podjazd"><kbd>1</kbd>Podjazd</button><button data-r="zjazd"><kbd>2</kbd>Zjazd</button><button data-r="koniec"><kbd>3</kbd>Ostatni kilometr</button></div></nav>
<div id="tv-plansza"><p>Etap 17</p><h2>Passo dello Stelvio</h2><p>168 km, trzy przełęcze, meta 4,4 km za szczytem</p><div class="etap"><svg viewBox="0 0 1680 240" preserveAspectRatio="none"><path/><path/><path/></svg><span style="left:15.5%"><b>Gavia</b>2621 m</span><span style="left:50%"><b>Mortirolo</b>1852 m</span><span style="left:97.4%" class="hc"><b>Stelvio</b>2757 m</span></div></div>
<div id="tv-wejdz"><p></p><button><kbd>SPACJA</kbd><span>wchodzę</span></button></div><button id="tv-oddaj"><kbd>T</kbd>wracam do transmisji</button>`;

export class Studio {
  // a: { wejdz, wlacz, oddaj, rozdzial, zmienKolarza, skrot? }, o: { dr, start, szczyt, meta, T }
  constructor(a, o = {}) {
    this.a = a; Object.assign(this, { dr: o.dr, start: o.start ?? 0, szczyt: o.szczyt, meta: o.meta ?? o.dr?.meta, S: o.T?.S || 1 }); const e = this.e = document.createElement('div'); e.id = 'tv'; e.className = 'wy'; e.innerHTML = HTML; document.body.insertBefore(e, $('#start')); const q = s => e.querySelector(s);
    this.czas = q('time'); this.zywo = q('#tv-znak em'); this.km = q('#tv-km'); this.kmB = q('#tv-km b'); this.wieza = q('#tv-wieza'); this.pas = q('#tv-pasek'); this.pr = q('#tv-premia'); this.prof = q('#tv-profil'); this.pl = q('#tv-plansza'); this.wej = q('#tv-wejdz'); this.odd = q('#tv-oddaj');
    this.t = null; this.zeg = this.cz = 0; this.kol = []; this.gr = null; this.bylo = {}; this.pokaz = null; this.mysz = -9; this.nastProf = 45; this.odst = 0;
    for (const [i, d] of [...document.querySelectorAll('#etap path')].map(p => p.getAttribute('d')).entries()) this.pl.querySelectorAll('path')[i].setAttribute('d', d);
    if (this.dr) this.profil();
    q('#tv-wejdz button').addEventListener('click', () => a.wejdz?.()); this.odd.addEventListener('click', () => a.oddaj?.()); $('#wlacz')?.addEventListener('click', () => a.wlacz?.()); $('#p-tv')?.addEventListener('click', () => { $('#pauza').classList.remove('jest'); a.oddaj?.(); });
    const sk = $('#wm-skrot'); if (sk) { sk.hidden = !a.skrot; sk.addEventListener('click', () => a.skrot?.()); }
    this.prof.addEventListener('click', ev => { const b = ev.target.closest('button'); if (b) { b.blur(); this.rozdzial(b.dataset.r); } });
    addEventListener('keydown', ev => { if (this.t === 'tv' && !ev.repeat && ev.target.tagName !== 'INPUT') { const r = { 1: 'podjazd', 2: 'zjazd', 3: 'koniec' }[ev.key]; if (r) this.rozdzial(r); } });
    for (const n of ['pointermove', 'pointerdown']) addEventListener(n, () => { this.mysz = this.zeg; }, { passive: true });
  }
  // przewijany wyścig sypie wydarzeniami hurtem i żadne nie dotyczy już tego, co widać; kto ogląda od szczytu, dostaje wynik premii
  async rozdzial(r) { this.mysz = -9; this.sprzatnij(); this.skok = r; try { await this.a.rozdzial?.(r); } finally { this.skok = null; this.odPremii = r === 'zjazd' ? 2 : null; } }
  sprzatnij() { this.kol.length = 0; this.pokaz = null; this.odPremii = null; this.gr = null; this.bylo = {}; for (const x of [this.pas, this.pr, this.prof, this.pl]) x.classList.remove('jest'); this.zwykle(); }
  zwykle() { this.blad = 0; this.wej.classList.remove('blad'); napisz(this.wej.firstChild, ''); }

  tryb(t) {
    const byl = this.t; this.t = t; this.e.dataset.t = t; this.odst = 0; clearTimeout(this.tW); document.body.classList.toggle('wjazd', t === 'jazda'); if (t === 'jazda') this.tW = setTimeout(() => document.body.classList.remove('wjazd'), 1700);
    napisz(this.zywo, t === 'powtorka' ? 'POWTÓRKA' : 'NA ŻYWO'); if (t !== byl) this.sprzatnij(); this.odd.classList.toggle('jest', t === 'jazda'); if (t === 'jazda') this.tOdd = 6;
    if (t === 'tv' && byl === 'zapowiedz') { this.pokaz = { e: this.pl, ile: 5.8, pri: 9 }; this.pl.classList.add('jest'); } else if (t === 'tv') this.odst = 1.6;
  }

  zdarzenie(z) {
    if (this.t !== 'tv') return; const { co, kto } = z; if (this.skok) return;
    if (co === 'blad') { this.pokazBlad(z.kto, z); return; } if (co === 'przejecie' || co === 'oddanie') return;
    if (co === 'premia') { if (z.ile === 1) this.odPremii = 0; return; } if (co === 'km' || co === 'peleton') { if (co === 'km') this.nastProf = this.zeg + 1.2; return; }
    const s = SLOWA[co]; if (!s || !kto) return; const o = osoba(kto), ost = this.bylo[o.id + co]; if (ost && this.zeg - ost < 20) return; this.bylo[o.id + co] = this.zeg; this.dodaj({ typ: 'pasek', o, slowo: s[0], pri: s[1] + (o.gracz ? .5 : 0), ile: 5, wazne: 5 });
  }
  pokazBlad(rodzaj, z = {}) {
    const d = Math.round(((rodzaj === 'finisz' ? this.meta : this.szczyt) - (z.s ?? this.s ?? 0)) / 10) * 10, m = this.m || ''; const T = { wczesnie: `73 atakuje ${d > 0 ? d + ' m przed szczytem' : 'na zjeździe'}. Za wcześnie.`, tunel: `73 jest ${m}. przed zwężeniem. Za daleko.`, zjazd: '73 hamuje za długo i traci koło.', finisz: `73 rusza ${d} m przed metą. Za wcześnie.` };
    napisz(this.wej.firstChild, T[rodzaj] || '73 jedzie to źle.'); this.wej.classList.add('blad'); this.blad = 9;
  }
  dodaj(x) { x.od = this.zeg; this.kol.push(x); this.kol.sort((a, b) => b.pri - a.pri); if (this.pokaz && x.pri > this.pokaz.pri + 1) this.schowaj(.35); }
  schowaj(przerwa = 1.4) { this.pokaz?.e.classList.remove('jest'); this.pokaz = null; this.odst = przerwa; }

  // ujecie: { rodzaj, kto, ciecie, t } od realizatora
  klatka(dt, wys, bike, dr, ujecie) {
    this.zeg += dt; this.s = bike.s; if (this.tOdd > 0 && (this.tOdd -= dt) <= 0) this.odd.classList.remove('jest'); if (this.t !== 'tv' && this.t !== 'zapowiedz' && this.t !== 'powtorka') return;
    if (this.t === 'tv') { this.kolejka(dt, wys, bike, ujecie); if (this.blad > 0 && (this.blad -= dt) <= 0) this.zwykle(); }
    if ((this.cz -= dt) > 0) return; this.cz = .25; const me = this.meta ?? dr.meta, d = Math.max(0, me - this.czolo(wys, bike)), g = GODZINA + (wys.czas || 0) / 60; napisz(this.czas, `${Math.floor(g / 60)}:${String(Math.floor(g % 60)).padStart(2, '0')}`); this.m = wys.miejsce;
    napisz(this.kmB, d >= 1000 ? lb(d / 1000) + ' km' : Math.round(d / 10) * 10 + ' m'); this.km.classList.toggle('ost', d < 1000);
    if (this.t === 'zapowiedz') { const p = wys.peloton?.sek; napisz($('#z-stan'), `${lb(d / 1000)} km do mety. Sześciu w ucieczce, peleton ${Math.round(p || 0)} sekund za nimi.`); return; }
    this.grupy(wys); if (this.pokaz?.o) this.dane(this.pokaz.o, wys, bike); if (this.prof.classList.contains('jest')) this.znaczniki(wys, bike);
  }
  czolo(wys, bike) { let s = bike.s; for (const r of wys.jada || []) if (!r.gracz) s = Math.max(s, r.s); return s; }

  // jedna rzecz na dole ekranu naraz: plansza, premia, zdarzenie, kolarz z ujęcia albo profil
  kolejka(dt, wys, bike, u) {
    const p = this.pokaz; if (p && (p.ile -= dt) <= 0) this.schowaj(); this.odst -= dt;
    const mysz = this.zeg - this.mysz < 3.2; if (mysz && this.pokaz?.e !== this.prof && (!this.pokaz || this.pokaz.pri < 5)) { this.schowaj(0); this.wlacz(this.prof, { ile: 3, pri: 4.5 }, wys, bike); } if (mysz && this.pokaz?.e === this.prof) this.pokaz.ile = Math.max(this.pokaz.ile, .5);
    if (this.odPremii != null && (this.odPremii += dt) > .5) { const L = wys.jada.filter(r => r.tSzczyt != null).sort((a, b) => a.tSzczyt - b.tSzczyt).slice(0, 3); if (L.length === 3 || this.odPremii > 5) { this.odPremii = null; if (L.length) this.dodaj({ typ: 'premia', L, pri: 7, ile: 7.5, wazne: 9 }); } }
    if (u?.ciecie) this.uj = { kto: u.kto, t: 0, rodzaj: u.rodzaj }; if (this.uj) this.uj.t += dt;
    if (this.pokaz || this.odst > 0) return; this.kol = this.kol.filter(x => this.zeg - x.od < x.wazne); const x = this.kol.shift();
    if (x?.typ === 'premia') { this.premia(x.L, wys); this.wlacz(this.pr, x); return; } if (x) { this.pasek(x, wys, bike); return; }
    const k = this.uj?.kto; if (k && this.uj.t > .7 && this.uj.t < 3 && ['moto', 'bok', 'rower', 'statyw', 'zuraw'].includes(this.uj.rodzaj)) { const o = osoba(k), ost = this.bylo['u' + o.id]; if (!ost || this.zeg - ost > 26) { this.bylo['u' + o.id] = this.zeg; this.pasek({ o, ile: 5.5, pri: 1 }, wys, bike); return; } }
    if (this.zeg > this.nastProf) { this.nastProf = this.zeg + 75; this.wlacz(this.prof, { ile: 7, pri: 2 }, wys, bike); }
  }
  wlacz(e, x, wys, bike) { this.pokaz = { ...x, e }; if (e === this.prof) this.znaczniki(wys, bike); e.classList.add('jest'); }
  pasek(x, wys, bike) {
    const e = this.pas, o = x.o; napisz(e.querySelector('.nr'), String(o.nr)); napisz(e.querySelector('.naz'), o.nazwisko); napisz(e.querySelector('.dr span'), o.gracz && domyslne() ? (bike.typ?.nazwa || 'Traguardo') : o.druzyna); napisz(e.querySelector('.dr em'), o.kraj); napisz(e.querySelector('strong'), x.slowo || ''); e.classList.toggle('slowo', !!x.slowo); e.classList.toggle('moj', !!o.gracz);
    this.dane(o, wys, bike, x); this.wlacz(e, x);
  }
  // komu ucieka koło, temu liczy się prędkość, nie moc
  dane(o, wys, bike, x = this.pokaz) {
    const r = o.gracz ? bike : (wys.wsz || wys.jada).find(x => osoba(x).id === o.id); if (!r) return; const gora = r.s < this.szczyt, W = r.moc || 0, kg = r.T?.waga || r.typ?.waga || 75; this.wat = this.wat?.id === o.id ? { id: o.id, w: this.wat.w + (W - this.wat.w) * .4 } : { id: o.id, w: W };
    const [a, b] = gora && this.wat.w > 60 && x?.slowo !== 'Traci kontakt' ? [Math.round(this.wat.w / 5) * 5 + ' W', lb(this.wat.w / kg) + ' W/kg'] : [Math.round(r.v * 3.6) + ' km/h', gora ? '' : `${Math.round((r.spadek ?? 0) * 100)}%`.replace('-', '\u2212')]; const e = this.pas.querySelector('.dane'); napisz(e.firstChild, a); napisz(e.lastChild, b);
  }
  premia(L, wys) {
    const ol = this.pr.querySelector('ol'); ol.textContent = ''; for (const [i, r] of L.entries()) { const o = osoba(r), li = document.createElement('li'); if (o.gracz) li.className = 'moj'; for (const t of [`${i + 1}.`, o.nr, o.nazwisko, i ? '+' + roznica(r.tSzczyt - L[0].tSzczyt) : '', `${HC[i]} pkt`]) { const s = document.createElement('span'); s.textContent = t; li.append(s); } ol.append(li); }
  }

  // Grupy: kto jedzie dalej niż 1,2 s od poprzednika, ten jest już w następnej. Zmiana składu musi się utrzymać, zanim trafi na ekran.
  grupy(wys) {
    const L = [...wys.jada].sort((a, b) => (a.t ?? 1e9) - (b.t ?? 1e9) || b.s - a.s), G = [], cz = wys.czas || 0, kiedy = (a, b) => a.t != null && b.t != null ? b.t - a.t : Math.max(0, cz - wys.kiedy(a, b.s)); for (const r of L) { const g = G[G.length - 1], ost = g?.[g.length - 1]; if (g && kiedy(ost, r) < 1.2) g.push(r); else G.push([r]); }
    while (G.length > 3) { const o = G.pop(); G[G.length - 1].push(...o); }
    const klucz = G.map(g => g.map(r => osoba(r).id).sort().join()).join('|'); this.stab = klucz === this.kand ? this.stab + 1 : 0; this.kand = klucz; if (klucz !== this.gr && (this.gr === null || this.stab >= 5)) { this.gr = klucz; this.uklad(G); }
    if (klucz === this.gr) this.G = G; const li = this.wieza.children; (this.G || []).forEach((g, i) => { if (i && li[i]) napisz(li[i].lastChild, roznica(Math.max(0, kiedy(this.G[0][0], g[0])))); }); const p = wys.peloton, w = li[li.length - 1]; if (w) { w.classList.toggle('blisko', p.zlapal || p.sek < 12); napisz(w.lastChild, p.zlapal ? 'razem' : roznica(p.sek)); }
  }
  uklad(G) {
    const w = this.wieza; w.textContent = ''; const wiersz = (n, g, moj) => { const li = document.createElement('li'), b = document.createElement('b'), k = document.createElement('span'), s = document.createElement('em'); b.textContent = n; for (const r of g) { const i = document.createElement('i'); if (r.gracz) { i.className = 'moj'; i.textContent = '73'; } else i.style.background = kolor(r.kolor); k.append(i); } if (moj) li.className = 'moj'; li.append(b, k, s); w.append(li); };
    G.forEach((g, i) => wiersz(g.length === 1 ? osoba(g[0]).nazwisko : i === 0 ? (G.length === 1 ? 'Ucieczka' : 'Czoło') : i === 1 ? 'Pościg' : 'Dalej', g, g.some(r => r.gracz))); wiersz('Peleton', []);
  }

  // Profil końcówki: ta sama rzeźba, po której jadą. Na nim rozdziały.
  profil() {
    const a = this.start, b = this.meta, n = 200, Y = Array.from({ length: n + 1 }, (_, i) => this.dr.wez(a + (b - a) * i / n, {}).y), lo = Math.min(...Y), hi = Math.max(...Y), y = this.wys = v => 92 - (v - lo) / (hi - lo) * 74, L = Y.map((v, i) => `${(i / n * 1000).toFixed(1)},${y(v).toFixed(1)}`).join(' L'), [p, q] = this.prof.querySelectorAll('path'), x = s => (s - a) / (b - a) * 1000; p.setAttribute('d', `M${L} L1000,100 L0,100Z`); q.setAttribute('d', 'M' + L);
    const gr = [this.szczyt, b - 1000]; this.prof.querySelectorAll('line').forEach((l, i) => { l.setAttribute('x1', x(gr[i])); l.setAttribute('x2', x(gr[i])); l.setAttribute('y1', 0); l.setAttribute('y2', 100); }); this.prof.style.setProperty('--a', x(gr[0]) / 10 + '%'); this.prof.style.setProperty('--b', x(gr[1]) / 10 + '%');
  }
  znaczniki(wys, bike) {
    const k = this.prof.querySelector('.kto'), L = [...(wys.jada || []).filter(r => !r.gracz), { peleton: 1, s: wys.peloton?.s ?? 0 }, { gracz: 1, s: bike.s }]; while (k.children.length < L.length) k.append(document.createElement('i')); const a = this.start, b = this.meta;
    L.forEach((r, i) => { const e = k.children[i], f = clamp((r.s - a) / (b - a), 0, 1), y = this.wys ? this.wys(this.dr.wez(clamp(r.s, a, b - 1), {}).y) : 50; e.className = r.gracz ? 'moj' : r.peleton ? 'pel' : ''; if (!r.gracz && !r.peleton) e.style.background = kolor(r.kolor); napisz(e, r.gracz ? '73' : ''); e.style.left = clamp(f * 100, 1.2, 98.8) + '%'; e.style.top = y + '%'; });
    const s = bike.s, r = s < this.szczyt ? 0 : s < b - 1000 ? 1 : 2; this.prof.querySelectorAll('button').forEach((e, i) => e.classList.toggle('teraz', i === r));
  }

  // Wynik z transmisji kontra przejazd gracza. ile: jaka część końcówki była w siodle (0..1).
  wynik(wynik, tv, ile = 1) {
    const e = $('#wmeta'), widz = ile < .03; e.classList.toggle('por', !!tv); e.classList.toggle('widz', widz); napisz($('#wm-rew'), widz ? 'Wchodzę' : 'Jeszcze raz'); if (tv) { const b = tv.blad?.rodzaj || tv.blad; napisz(e.querySelector('.tv b'), tv.miejsce + '.'); napisz(e.querySelector('.tv span'), tv.miejsce === 1 ? 'zwycięstwo' : ['+' + roznica(tv.strata), PO_BLEDZIE[b]].filter(Boolean).join(', ')); }
    tabela(wynik, widz ? null : tv?.tab); napisz($('#wm-ile'), ile < .97 && !widz ? `W siodle ${lb(ile * (this.meta - this.start) / 1000)} z ${lb((this.meta - this.start) / 1000)} km, reszta jak w transmisji.` : '');
  }
}
