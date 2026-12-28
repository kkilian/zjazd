// Ekran wyścigu z siodła: wybór numeru 73 przed startem, dane z licznika, różnice, linijka z radia, czucie wysiłku i oficjalne wyniki.
import { osoba, druzyna, nazwisko, roznica, kolor, skutek } from './obsada.js';
import { PRZELECZE, KROTKO, DL, czasDo, profil } from './plan.js';
const $ = q => document.querySelector(q), lb = (x, m = 1) => x.toFixed(m).replace('.', ','), minuty = t => `${Math.floor(t / 60)}:${lb(t % 60).padStart(4, '0')}`;
const napisz = (e, t) => { if (e.textContent !== t) e.textContent = t; }, dotyk = () => document.body.classList.contains('dotyk');

export const GRUPY = { ucieczka: 'Ucieczka', poscig: 'Pościg', faworyci: 'Faworyci', peleton: 'Peleton', grupetto: 'Grupetto' };
const wielka = t => t ? t[0].toUpperCase() + t.slice(1) : '';

// Ekran startowy: cały etap jako góra, z której wyrastają przyciski, a na niej trzy kawałki, które się jedzie. Nazwa przełęczy zaczyna etap od niej.
function start() {
  const e = $('#etap'), nav = $('#akty'); if (!e) return; const w = 2000, h = 240, p = profil(w, h, { dol: .06, gora: .05 }), kaw = (a, b) => 'M' + Array.from({ length: 25 }, (_, i) => a + (b - a) * i / 24).map(k => `${p.x(k).toFixed(1)},${p.yKm(k).toFixed(1)}`).join(' ');
  e.setAttribute('viewBox', `0 0 ${w} ${h}`); e.innerHTML = `<path d="${p.d} L${w},${h} L0,${h}Z"/><path d="${p.d}"/>` + PRZELECZE.map((q, i) => `<path class="gr" data-i="${i}" d="${kaw(q.grane[0] - (i < 2 ? .6 : 0), q.grane[1] + (i < 2 ? .6 : 0))}"/>`).join('');
  nav.innerHTML = ''; PRZELECZE.forEach((q, i) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.i = i; b.style.left = p.x(q.do) / w * 100 + '%'; b.style.top = p.yKm(q.do) / h * 100 + '%'; b.innerHTML = `<b>${KROTKO[i]}</b><small>${lb(q.dl)} km, ${lb(q.sr)}%</small>`; b.title = i ? `Zacznij od ${['Gavii', 'Mortirolo', 'Stelvio'][i]}` : 'Cały etap'; nav.append(b); });
  $('#zap p').textContent = `Ponte di Legno, Gavia, Mortirolo, Stelvio, ${Math.round(DL)} km`; document.querySelectorAll('.wm-km').forEach(x => { x.textContent = Math.round(DL) + ' km'; });
}
start();

// Numer 73 tak, jak podpisuje go telewizja, i rodzaj kolarza, który zmienia się kliknięciem.
const KOLEJ = ['wszechstronny', 'goral', 'zjazdowiec'];
export function wybor(el, KOLARZE, wybrany, naZmiane) {
  $('#ruszaj').textContent = 'Wchodzę od razu'; if (!KOLARZE[wybrany]) wybrany = 'wszechstronny';
  el.innerHTML = '<b class="nr">73</b><p><b></b><small><i class="fl POL"></i>Traguardo</small></p><button type="button"><b></b><small>zmień</small></button>'; napisz(el.querySelector('p b'), nazwisko());
  const g = el.querySelector('button'), opis = () => { napisz(g.firstChild, KOLARZE[wybrany].nazwa.toLowerCase()); g.title = KOLARZE[wybrany].opis; }; opis();
  g.addEventListener('click', () => { wybrany = KOLEJ[(KOLEJ.indexOf(wybrany) + 1) % 3]; opis(); g.blur(); naZmiane?.(wybrany); }); // blur: spacja ma ruszyć, a nie kliknąć jeszcze raz
}

// Co ciało mówi oczom: na kole smugi powietrza po bokach, na całość ciemny tunel w rytm serca, przy odcięciu obraz blaknie.
class Czucie {
  constructor() {
    this.mrok = $('#mrok'); this.sm = $('#smugi'); this.x = this.sm.getContext('2d'); this.gra = $('#gra'); this.m = this.b = this.o = this.f = this.t = 0; this.filtr = ''; this.spok = matchMedia('(prefers-reduced-motion: reduce)');
    this.L = Array.from({ length: 30 }, (_, i) => ({ st: i % 2 ? 1 : -1, kat: 0, u: Math.random(), w: 1 })); for (const l of this.L) this.nowa(l);
  }
  nowa(l) { l.kat = -.35 + Math.random() * 1.05; l.w = .5 + Math.random(); l.tempo = .8 + Math.random() * .6; }
  klatka(dt, bike) {
    const lezy = !!bike.upadek, gl = lezy ? 0 : bike.glebia || 0, spok = this.spok.matches; this.t += dt;
    const cel = lezy ? 0 : gl > 0 ? .55 + .45 * gl : naCalosc(bike) ? .34 : 0; this.m += (cel - this.m) * Math.min(1, dt * (cel > this.m ? 2.4 : 1.5)); this.f += dt * (1.8 + 1.1 * gl);
    { const m = this.m, fr = this.f % 1, ud = spok ? 0 : Math.exp(-8 * fr) + (fr > .27 ? .6 * Math.exp(-8 * (fr - .27)) : 0), s = this.mrok.style; if (m < .01) s.visibility = 'hidden'; else { s.visibility = 'visible'; s.opacity = Math.min(1, m * (1.02 + .2 * ud)).toFixed(3); s.transform = `scale(${(1.36 - .42 * m - .05 * ud * m).toFixed(4)})`; } }
    this.b += ((bike.bomba > 0 && !lezy ? 1 : 0) - this.b) * Math.min(1, dt * 1.6); { const b = Math.round(this.b * 20) / 20, f = b ? `saturate(${(1 - .64 * b).toFixed(2)}) contrast(${(1 - .12 * b).toFixed(3)}) brightness(${(1 + .05 * b).toFixed(3)})` : '', s = this.gra.style; if (f !== this.filtr) s.filter = this.filtr = f; const t = this.t, w = spok ? 0 : this.b; s.transform = w > .02 ? `scale(${1 + .02 * w}) translate(${(Math.sin(t * 1.3) * .3 * w).toFixed(3)}%,${(Math.sin(t * .9) * .25 * w).toFixed(3)}%) rotate(${(Math.sin(t * 1.1) * .3 * w).toFixed(3)}deg)` : ''; }
    const os = lezy || spok ? 0 : (bike.oslona || 0) * Math.min(1, bike.v / 7); this.o += (os - this.o) * Math.min(1, dt * 3); this.rysuj(dt, bike.v);
  }
  rysuj(dt, v) {
    const { sm, x, o } = this; if (o < .04) { if (sm.style.display !== 'none') sm.style.display = 'none'; return; } if (sm.style.display !== 'block') sm.style.display = 'block';
    const W = Math.round(innerWidth / 2), H = Math.round(innerHeight / 2); if (sm.width !== W || sm.height !== H) { sm.width = W; sm.height = H; } x.clearRect(0, 0, W, H); x.strokeStyle = '#fff'; x.lineCap = 'round'; const cx = W / 2, cy = H * .38, R = Math.max(W * .62, H * .7);
    for (const l of this.L) { l.u += dt * l.tempo * (.35 + v * .05); if (l.u > 1) { l.u = 0; this.nowa(l); } const r = u => R * (.34 + .86 * u * u), a = l.kat, c = Math.cos(a) * l.st, s = Math.sin(a), r0 = r(l.u), r1 = r(l.u + .10 + .05 * l.w), wyg = Math.sin(l.u * Math.PI); x.globalAlpha = o * wyg * .42; x.lineWidth = .5 + 1.5 * l.u * l.w; x.beginPath(); x.moveTo(cx + c * r0, cy + s * r0); x.quadraticCurveTo(cx + c * (r0 + r1) / 2, cy + s * (r0 + r1) / 2 - 3 * l.w, cx + c * r1, cy + s * r1); x.stroke(); }
  }
  zero() { this.m = this.b = this.o = 0; this.filtr = this.gra.style.filter = this.gra.style.transform = ''; this.mrok.style.visibility = 'hidden'; this.sm.style.display = 'none'; }
}
const naCalosc = b => !!b.stojka;

// Klawisze przypominają się w pierwszych sekundach dwóch pierwszych podjazdów i zjazdów, potem już tylko w pauzie.
const PAM = 'zjazd.klawisze.2', KL = { pod: '<kbd>↑</kbd>trzymaj: tempo, stukaj: moc <kbd>shift</kbd>atak <kbd>←</kbd><kbd>→</kbd>skręt <kbd>E</kbd>pomoc', dol: '<kbd>←</kbd><kbd>→</kbd>skręt <kbd>spacja</kbd><kbd>↓</kbd>hamulce <kbd>shift</kbd>pozycja' }, KD = { pod: 'Lewy kciuk w bok: skręt', dol: 'Lewy kciuk w bok: skręt' };
// pytania wyścigu po id; id bez zdania składa się z nazw obu wyjść
const PYTANIA = { zwezenie: 'Zaraz zwężenie. Do przodu czy zostajesz?', ucieczka: 'Odskakuje ucieczka. Idziesz z nią czy zostajesz?', rampa: 'Atak na rampie. Za nim czy swoim tempem?', atak: 'Atak na rampie. Za nim czy swoim tempem?', kontra: 'Nikt nie chce prowadzić. Kontra czy czekasz?', sartori: 'Sartori jeszcze jest. Teraz czy na Stelvio?' };
const POTW = { 'z nimi': 'Idziesz', 'za nim': 'Idziesz', 'z ucieczką': 'Idziesz' };
// chwile, które widać z siodła; w finale zostaje tylko skutek decyzji
const CHWILE = {
  skutek: z => wielka(skutek(z.kto?.id ?? z.kto, z.ile)), rampa: z => `Rampa ${Math.round(z.ile)}%`, zwezenie: z => z.ile ? `W zwężeniu ${z.ile}. miejsce` : '', odcieci: z => `Dziura ${Math.round(z.ile)} m`, doskok: z => (z.kto?.id ?? z.kto) === 'ty' || z.kto?.gracz ? 'Dziura zamknięta' : '', zlapani: () => 'Ucieczka złapana',
};
export class EkranWyscigu {
  constructor({ rewanz, zmien, odAktu } = {}) {
    const w = id => { const e = $('#w-' + id); return { e, i: e.querySelector('i'), b: e.querySelector('b'), s: e.querySelector('span') }; };
    this.p = w('przod'); this.ja = w('ja'); this.t = w('tyl'); this.pel = w('pel'); this.n = $('#w-nogi'); this.r = w('radio'); this.k = $('#w-klaw'); this.zegar = 9; this.rT = this.kT = this.m = this.s = this.wolno = 0; this.czucie = new Czucie();
    this.pole = Object.fromEntries(['moc', 'kg', 'te', 'ka', 'na'].map(k => [k, this.n.querySelector(`.${k} b`)])); this.zap = this.n.querySelector('.zap i'); this.suf = this.n.querySelector('.zap s'); this.st = this.n.querySelector('.st span'); this.zapas = 1; this.moc = null; this.win = [...document.querySelectorAll('.w-win')].map(e => ({ e, s: e.querySelector('strong'), m: e.querySelector('em') }));
    this.dot = $('#dotyk'); this.pedal = $('#dotyk .p4'); this.odPedalu = 9; try { this.ile = JSON.parse(localStorage.getItem(PAM)) || {}; } catch { this.ile = {}; }
    $('#p-klaw').innerHTML = dotyk() ? '' : KL.pod + '<br>' + KL.dol + '<br><kbd>Q</kbd>z góry <kbd>T</kbd>transmisja'; $('#wm-rew').addEventListener('click', () => rewanz?.()); this.pyt = $('#w-pyt'); this.dT = 0; $('#wm-etap')?.addEventListener('click', () => odAktu?.(0));
    $('#akty')?.addEventListener('click', async ev => { const b = ev.target.closest('button'), st = $('#start'); if (!b || !document.body.classList.contains('gotowe') || st.classList.contains('czeka')) return; b.blur(); document.querySelectorAll('#akty button').forEach((x, j) => { x.classList.toggle('jest', j === +b.dataset.i); x.classList.toggle('przed', j < +b.dataset.i); }); $('#z-stan').textContent = `Wczytuję ${['Gavię', 'Mortirolo', 'Stelvio'][b.dataset.i]}`; st.classList.add('czeka'); try { await odAktu?.(+b.dataset.i); } finally { st.classList.remove('czeka'); } });
  }
  pokaz(tak) { for (const x of [this.n, $('#w-kol')]) x.classList.toggle('ukryj', !tak); if (!tak) this.cisza(); }
  cisza() { this.rT = this.kT = this.dT = 0; this.pyt.className = ''; this.r.e.classList.remove('jest'); this.k.classList.remove('jest'); this.czucie.zero(); }
  przesiadka() { this.cisza(); this.s = this.m = this.kand = 0; this.poz = null; this.czesc = null; this.odp = null; this.dT = 0; }
  // Jedna linia u góry na środku. Pytanie, na które odpowiada się nogami, ma pierwszeństwo przed radiem, a po nim przychodzi jedno słowo potwierdzenia.
  decyzja(dt, w) {
    const d = w.decyzja, e = this.pyt, [t, op, b] = e.children; this.dT -= dt;
    if (d && !d.wybor && d.zostalo > 0) { if (this.odp !== d) { this.odp = d; this.cala = Math.max(.1, d.zostalo); e.className = 'jest'; napisz(t, d.tekst || PYTANIA[d.id] || `${wielka(d.a.nazwa)} czy ${d.b.nazwa.toLowerCase()}?`); op.innerHTML = ''; for (const [k, x] of [['szybciej', d.a], ['tak samo', d.b]]) { const q = document.createElement('span'), m = document.createElement('small'); m.textContent = k; q.append(m, ' ' + x.nazwa.toLowerCase()); if (x.koszt) { const c = document.createElement('em'); c.textContent = ', ' + x.koszt; q.append(c); } op.append(q); } this.r.e.classList.remove('jest'); this.rT = 0; } b.style.transform = `scaleX(${Math.max(0, d.zostalo / this.cala).toFixed(3)})`; this.dT = .3; return true; }
    if (d?.wybor && this.odp === d) { this.odp = { bylo: d }; e.className = 'jest odp'; napisz(t, `${wielka(POTW[d[d.wybor].nazwa.toLowerCase()] || d[d.wybor].slowo || d[d.wybor].nazwa)}.`); this.dT = 1.7; }
    if (this.dT <= 0 && e.className) e.className = ''; return this.dT > 0;
  }
  // skutek decyzji albo chwila wyścigu, którą trzeba zobaczyć: tą samą linią, na dwie i pół sekundy
  wpis(z, tlum) {
    if (!tlum && z.co !== 'skutek') return; const t = CHWILE[z.co]?.(z); if (!t || this.pyt.classList.contains('jest') && !this.pyt.classList.contains('odp')) return; this.pyt.className = 'jest odp ' + (z.co === 'skutek' ? '' : 'chw'); napisz(this.pyt.firstElementChild, t); this.dT = 2.4; this.r.e.classList.remove('jest'); this.rT = 0;
  }
  // akty z całym peletonem: miejsce w tłumie i jedna różnica, która się teraz liczy
  tlum(w, dt) {
    const G = w.grupy || [], i = G.findIndex(g => g.id === w.wGrupieGracza), moja = G[i], n = w.wszystkich ?? G.reduce((a, g) => a + (g.ile || 0), 0), p = w.pozycja || w.miejsce; if (this.poz == null) this.poz = this.pozB = p; if (p !== this.poz) { this.poz = p; napisz(this.ja.b, p + '.'); } else napisz(this.ja.b, p + '.'); napisz(this.ja.s, n ? 'z ' + n : '');
    if ((this.pT = (this.pT || 0) + .2) > 2) { this.pT = 0; const d = this.pozB - p; this.pozB = p; const c = this.ja.e.classList; c.toggle('wgore', d >= 3); c.toggle('wdol', d <= -3); }
    // przed grupą gracza ktoś jest: liczy się strata do niego; gracz z przodu: przewaga nad następną
    const o = i > 0 ? G[0] : G[i + 1], s = !o ? null : i > 0 ? moja.strata - o.strata : o.strata - (moja?.strata || 0); napisz(this.pel.b, !o ? 'razem' : (o.nazwa || GRUPY[o.id] || '')); napisz(this.pel.s, s == null ? '' : roznica(s)); this.pel.e.classList.toggle('blisko', s != null && s < 12); this.pel.e.classList.toggle('pusto', !o);
  }
  sasiad(w, x, pusto) { const o = x && osoba(x); napisz(w.b, o ? o.nazwisko : pusto); napisz(w.s, x ? roznica(x.sek) : ''); w.i.style.background = x ? kolor(x.kolor) : 'none'; w.e.classList.toggle('pusto', !x); }
  mow(tekst) { napisz(this.r.s, tekst); this.r.e.classList.add('jest'); this.rT = 4; }
  klawisze(co, ile = 7) { this.k.innerHTML = (dotyk() ? KD : KL)[co]; this.k.classList.add('jest'); this.kT = ile; }
  klatka(dt, wyscig, bike, dr) {
    const pod = document.body.classList.contains('podjazd'), T = bike.typ || wyscig.typ || {}; if (bike.s < this.s - 60) { this.cisza(); this.m = this.wolno = 0; this.czesc = null; } const byl = this.s; this.s = bike.s; // nowy start
    const n = Math.min(1, Math.max(0, bike.nogi)), gl = bike.glebia || 0, bo = bike.bomba || 0; this.zapas += ((gl > 0 && !bo ? 1 - gl : n) - this.zapas) * Math.min(1, dt * 10); this.zap.style.transform = `scaleX(${this.zapas.toFixed(4)})`; const waty = bike.moc * (bike.sila || 1); this.moc = this.moc === null ? waty : this.moc + (waty - this.moc) * Math.min(1, dt * 2.2); this.czucie.klatka(dt, bike);
    // układ przycisków na podjazd znika dopiero, gdy kciuk przestaje stukać: hamulec nie może wskoczyć pod palec
    this.odPedalu = this.pedal.classList.contains('on') ? 0 : this.odPedalu + dt; { const u = pod || this.uklad && this.odPedalu < .9; if (u !== this.uklad) this.dot.classList.toggle('pod', this.uklad = u); }
    if (this.czesc !== pod && !bike.upadek) { this.czesc = pod; const c = pod ? 'pod' : 'dol'; if ((this.ile[c] || 0) < 2) { this.ile[c] = (this.ile[c] || 0) + 1; try { localStorage.setItem(PAM, JSON.stringify(this.ile)); } catch { /* trudno */ } this.klawisze(c); } }
    if (this.kT > 0 && (this.kT -= dt) <= 0) this.k.classList.remove('jest');
    // naprawdę nic się nie dzieje: pod górę, bez pedałowania, prawie w miejscu
    this.wolno = pod && bike.moc < 20 && bike.v < 3 && !bike.upadek ? this.wolno + dt : 0; if (this.wolno > 2 && this.kT <= 0) { this.k.innerHTML = dotyk() ? 'Przytrzymaj pedał, żeby jechać' : '<kbd>↑</kbd>pedałujesz'; this.k.classList.add('jest'); this.kT = .4; }
    if (this.rT > 0 && ((this.rT -= dt) <= 0 || byl < wyscig.szczyt && bike.s >= wyscig.szczyt)) { this.rT = 0; this.r.e.classList.remove('jest'); } // za szczytem słowa o podjeździe nic już nie znaczą
    const pyta = this.decyzja(dt, wyscig); { const L = wyscig.dziennik || []; if (this.dz !== L || this.dn > L.length) { this.dz = L; this.dn = L.length; } while (this.dn < L.length) this.wpis(L[this.dn++], !!wyscig.tlum); }
    if ((this.zegar += dt) < .2) return; this.zegar = 0; const kolo = !!bike.naKole && (bike.oslona || 0) > .3, W = wyscig.pomocnik, wol = W && !W.odpadl && (W.zostalo > 0 || W.ciagnie), cal = naCalosc(bike), moc = Math.max(0, this.moc || 0), P = this.pole;
    napisz(P.moc, String(Math.round(moc / 5) * 5)); napisz(P.kg, lb(moc / (T.waga || 75))); napisz(P.te, String(Math.round(bike.puls || 0))); napisz(P.ka, String(Math.round(moc < 15 ? 0 : bike.kadencja || 0))); napisz(P.na, `${Math.round((bike.spadek || 0) * 100)}%`.replace('-', '\u2212'));
    { const c = this.n.classList, suf = Math.min(1, bike.sufit ?? 1), st = bo > 0 ? 'odciecie' : gl > 0 ? 'rezerwa' : cal ? 'atak' : n < .2 ? 'malo' : kolo ? 'kolo' : '', L = kolo && osoba({ id: bike.naKoleId, nazwa: bike.naKole }); for (const k of ['odciecie', 'rezerwa', 'atak', 'malo', 'kolo']) c.toggle(k, k === st); this.suf.style.width = suf < .995 ? (100 - suf * 100).toFixed(1) + '%' : '0';
      napisz(this.st, bo > 0 ? `odcięcie, ${Math.ceil(bo)} s` : gl > 0 ? 'na rezerwie' : L ? 'koło ' + (druzyna(bike.naKole)?.nazwa || L.nazwisko) : moc > (T.tempo || 420) * 1.06 ? 'ponad progiem' : n < .2 ? 'zapas na końcówce' : `zapas ${Math.round(n * 100)}%`); }
    for (const w of this.win) { w.e.classList.toggle('jest', !!wol); if (wol) { w.e.classList.toggle('ciagnie', !!W.ciagnie); napisz(w.m, wyscig.tlum ? W.ciagnie && W.nazwa || 'Pomoc' : 'Sartori'); napisz(w.s, W.ciagnie ? `${Math.ceil(W.sek || 0)} s` : String(W.zostalo)); } }
    if (wyscig.tlum) { this.tlum(wyscig); if (this.rT > 0 || pyta || this.czekaj?.()) return; const r = wyscig.radio(); if (r) this.mow(r.tekst); return; }
    const m = wyscig.miejsce; this.nowe = m === this.kand ? this.nowe + 1 : 0; this.kand = m; if (m !== this.m && (!this.m || this.nowe >= 2)) { napisz(this.ja.b, m + '.'); this.m = m; } napisz(this.ja.s, nazwisko()); // koło w koło miejsce miga: pokazuje się dopiero ustalone
    if (m === this.m) { this.sasiad(this.p, wyscig.przod, 'nikogo z przodu'); this.sasiad(this.t, wyscig.tyl, 'nikogo z tyłu'); } // sąsiedzi razem z miejscem, inaczej za ostatnim ktoś jeszcze jedzie
    { const p = wyscig.peloton; napisz(this.pel.b, 'Peleton'); napisz(this.pel.s, p.zlapal ? 'dojechał' : roznica(p.sek)); this.pel.e.classList.toggle('blisko', p.zlapal || p.sek < 10); }
    if (this.rT > 0 || pyta || this.czekaj?.()) return; const r = wyscig.radio(); if (r) this.mow(r.tekst);
  }
  // Oficjalne wyniki. Porównanie z transmisją i udział w etapie dopisuje studio.
  meta(wynik, czas, rekord) {
    this.cisza(); this.ost = wynik; tabela(wynik); napisz($('#wm-zd'), (wynik.zdanie || '').replace(/(\d) (s|m|W|km)\b|(agrafc\w+|agrafk\w+) (\d)/g, (_, a, b, c, d) => `${a || c}\u00a0${b || d}`)); $('#wmeta').classList.remove('por'); napisz($('#wm-ile'), ''); const p = rekord?.przed, ja = wynik.tabela.find(r => r.gracz);
    napisz($('#wm-por .ty b'), wynik.miejsce + '.'); napisz($('#wm-por .ty span'), wynik.miejsce === 1 ? 'zwycięstwo' : '+' + roznica(ja?.strata || 0));
    napisz($('#wm-czas'), `Czas końcówki: ${minuty(czas)}` + (p == null ? '' : rekord.nowy ? `, o ${lb(p - czas)} s szybciej niż dotąd` : `, najlepszy czas ${minuty(p)}`));
  }
}
export const BAZA = Math.round(czasDo(PRZELECZE[2].grane[0])), hms = t => `${Math.floor(t / 3600)}:${String(Math.floor(t / 60) % 60).padStart(2, '0')}:${String(Math.floor(t % 60)).padStart(2, '0')}`; // tyle jechali, zanim zaczęła się końcówka
const TWARDA = t => (t || '').replace(/(\d) (?=(m|km|s)\b)/g, '$1\u00a0').replace(/(^|[\s,.])([aiouwz]) /gi, '$1$2\u00a0'); // liczba nie odrywa się od jednostki, a „o”, „w”, „z” nie zostają na końcu wiersza
// Zdjęcie z przełęczy: małe na tablicy, po dotknięciu na cały ekran i z powrotem
function kadr(z, nazwa, opis) {
  const k = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(z.obraz, 0, 0, w, h); return c; }, b = document.createElement('button'); b.type = 'button'; b.className = 'kadr'; b.setAttribute('aria-label', `Powiększ zdjęcie: ${nazwa}`); b.append(k(480, 270), opis);
  b.addEventListener('click', () => {
    const e = document.createElement('div'), t = document.createElement('p'), duze = k(z.obraz.width, z.obraz.height), n = document.createElement('b'), o = document.createElement('span'); e.id = 'wm-foto'; e.setAttribute('role', 'dialog'); e.setAttribute('aria-label', nazwa); napisz(n, nazwa); napisz(o, TWARDA(z.zdanie)); t.append(n, o); e.append(duze, t); $('#wmeta').append(e); b.blur();
    const A = b.getBoundingClientRect(), B = duze.getBoundingClientRect(), sk = Math.max(A.width / B.width, A.height / B.height), z0 = { transform: `translate(${(A.x + A.width / 2 - B.x - B.width / 2).toFixed(1)}px,${(A.y + A.height / 2 - B.y - B.height / 2).toFixed(1)}px) scale(${sk.toFixed(4)})` }, ile = matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 260, ru = { duration: ile, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' };
    duze.animate([z0, { transform: 'none' }], ru); e.animate([{ backgroundColor: 'rgba(8,14,28,0)' }, { backgroundColor: 'rgba(8,14,28,.98)' }], ru); t.animate([{ opacity: 0 }, { opacity: 1 }], ru); let koniec = false;
    const zamknij = () => { if (koniec) return; koniec = true; removeEventListener('keydown', klaw, true); t.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ile / 2, fill: 'both' }); e.animate([{ backgroundColor: 'rgba(8,14,28,.98)' }, { backgroundColor: 'rgba(8,14,28,0)' }], ru); duze.animate([{ transform: 'none', opacity: 1 }, { ...z0, opacity: .4 }], ru).finished.finally(() => e.remove()); }, klaw = ev => { ev.preventDefault(); ev.stopImmediatePropagation(); if (!ev.repeat) zamknij(); };
    e.addEventListener('click', zamknij); addEventListener('keydown', klaw, true); // każdy klawisz zamyka zdjęcie i nie uruchamia nic pod spodem
  });
  return b;
}
// Jak szło na każdej przełęczy: miejsce, strata i to, co się tam rozstrzygnęło, a pod spodem to samo z telewizji
export function przebieg(wynik, tv, stan, zdjecia) {
  const o = $('#wm-dro'), jechane = h => h && (h.decyzje?.length || h.akt === 'ucieczka' || h.akt === 2), H = (stan?.historia || []).filter(jechane); /* przełęcz bez ani jednej decyzji to typowe wejście z menu, nikt jej nie jechał */ if (!o) return; o.innerHTML = ''; o.hidden = !H.length; $('#wm-foto')?.remove(); const Z = [0, 1].map(i => zdjecia?.[i]?.obraz ? zdjecia[i] : null); $('#wmeta').classList.toggle('caly', !!H.length); $('#wmeta').classList.toggle('zdj', !!H.length && Z.some(Boolean)); napisz($('#wm-gor'), ''); const id = ['gavia', 'mortirolo', 'stelvio'], wpis = (L, i) => (L || []).find(h => h.akt === id[i] || h.akt === i || i === 2 && h.akt === 'ucieczka'), pkt = Object.values(stan?.gorskie || {}); if (!H.length) return;
  KROTKO.forEach((n, i) => { const d = document.createElement('div'), ja = wynik.tabela?.find(r => r.gracz), h = i === 2 ? { miejsce: wynik.miejsce, strata: ja?.strata || 0, ...(wpis(H, 2) || {}), decyzje: wpis(H, 2)?.decyzje } : wpis(H, i); d.innerHTML = '<small></small><b></b><span></span><em></em>'; napisz(d.children[0], n); if (h) { napisz(d.children[1], h.miejsce ? h.miejsce + '.' : ''); napisz(d.children[2], h.strata > 0 ? '+' + roznica(h.strata) : 'czoło'); const D = (h.decyzje || []).map(x => [x, skutek(x.id, x.skutek)]), cos = D.filter(q => !/^bez /.test(q[1] || '')); /* przy wielu decyzjach zostają te, które coś zmieniły, najwyżej trzy */ for (const [x, w] of (D.length > 2 && cos.length ? cos : D).slice(-3)) { const t = document.createElement('i'); t.textContent = TWARDA(wielka(x.nazwa) + (w ? ': ' + w : '')); d.children[3].append(t); } } else { d.className = 'brak'; napisz(d.children[1], 'pominięta'); } const t = h && i < 2 ? wpis(tv?.historia, i) : null; if (t?.miejsce) { const u = document.createElement('u'); u.textContent = `w TV ${t.miejsce}.`; d.children[0].append(u); } if (h && Z[i]) { const p = document.createElement('p'); napisz(p, TWARDA(Z[i].zdanie)); d.children[2].after(p); d.prepend(kadr(Z[i], n, d.children[0])); d.classList.add('ma'); } o.append(d); });
  const g = wynik.gorskie ?? stan.gorskie?.ty ?? stan.gorskie?.gracz ?? H.reduce((a, h) => a + (h.premia?.pkt || 0), 0) + ([20, 15, 12, 10, 8, 6][(wynik.premiaMiejsce || 99) - 1] || 0); { const e = o.lastChild.querySelector('em'); for (const t of [$('#wm-czas').textContent, g ? `Punkty górskie: ${g}` : '']) if (t) { const q = document.createElement('i'); q.textContent = TWARDA(t); e.append(q); } } // czas końcówki i punkty stoją pod Stelvio, zamiast dwóch wierszy na dole
  // gdzie uciekł wyścig: zdanie od wyścigu, a gdy go nie ma, przełęcz z największą stratą
  if (!wynik.zdanieEtapu && wynik.miejsce > 1) { const naj = [0, 1].map(i => { const h = wpis(H, i); return [i, h && !['peleton', 'faworyci', 'ucieczka'].includes(h.grupa) ? h.strata || 0 : 0]; }).sort((a, b) => b[1] - a[1])[0]; if (naj[1] > 10 && (wynik.tabela?.find(r => r.gracz)?.strata || 0) > 10) { const z = wpis(H, naj[0])?.zdanie; wynik.zdanieEtapu = z ? `${KROTKO[naj[0]]}: ${z[0].toLowerCase() + z.slice(1)}` : `Najwięcej uciekło na ${['Gavii', 'Mortirolo'][naj[0]]}: ${roznica(naj[1])}.`; } } if (wynik.zdanieEtapu) napisz($('#wm-zd'), wynik.zdanieEtapu + ' ' + (wynik.zdanie || ''));
}
export function tabela(wynik, tv) {
  const miejsceTv = r => { const i = tv?.findIndex(x => (x.id || x) === r.id || r.gracz && (x.gracz || x.id === 'ty')); return i >= 0 ? i + 1 + '.' : ''; }, T = $('#wm-tab'); T.classList.toggle('tv', !!tv); T.innerHTML = '<thead><tr><th></th><th>Nr</th><th>Zawodnik</th><th></th><th>Drużyna</th><th>Czas</th><th class="wtv">W TV</th></tr></thead><tbody></tbody>';
  wynik.tabela.forEach((r, i) => { const o = osoba(r), tr = document.createElement('tr'); if (r.gracz) tr.className = 'ja'; for (const [t, c] of [[(r.miejsce ?? i + 1) + '.'], [o.nr], [o.nazwisko, 'naz'], [o.kraj, 'kraj'], [o.druzyna, 'dr'], [i ? '+' + roznica(r.strata) : r.t != null ? hms(BAZA + r.t) : '', 'cz'], [miejsceTv(r), 'wtv']]) { const td = document.createElement('td'); td.textContent = t; if (c) td.className = c; if (c === 'kraj') { const f = document.createElement('i'); f.className = 'fl ' + t; td.prepend(f); } tr.append(td); } T.tBodies[0].append(tr); });
}
