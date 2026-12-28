// Ekran wyścigu z siodła: wybór numeru 73 przed startem, dane z licznika, różnice, linijka z radia, czucie wysiłku i oficjalne wyniki.
import { osoba, nazwisko, ustawNazwisko, roznica, kolor } from './obsada.js';
const $ = q => document.querySelector(q), lb = (x, m = 1) => x.toFixed(m).replace('.', ','), minuty = t => `${Math.floor(t / 60)}:${lb(t % 60).padStart(4, '0')}`;
const napisz = (e, t) => { if (e.textContent !== t) e.textContent = t; }, dotyk = () => document.body.classList.contains('dotyk');

// Numer 73 na pasku, jaki zobaczy telewizja: nazwisko do wpisania i rodzaj kolarza, który zmienia się kliknięciem.
const KOLEJ = ['wszechstronny', 'goral', 'zjazdowiec'];
export function wybor(el, KOLARZE, wybrany, naZmiane) {
  $('#ruszaj').textContent = 'Wchodzę od razu'; if (!KOLARZE[wybrany]) wybrany = 'wszechstronny';
  el.innerHTML = '<b class="nr">73</b><label><input id="nazwisko" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="done"><small>nazwisko na pasku</small></label><button type="button"><b></b><small>zmień</small></button>';
  const pole = el.querySelector('input'), g = el.querySelector('button'), opis = () => { napisz(g.firstChild, KOLARZE[wybrany].nazwa.toLowerCase()); g.title = KOLARZE[wybrany].opis; };
  pole.value = nazwisko(); opis(); pole.addEventListener('focus', () => pole.select()); pole.addEventListener('input', () => ustawNazwisko(pole.value)); pole.addEventListener('blur', () => { pole.value = nazwisko(); });
  pole.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); pole.blur(); } });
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
const PAM = 'zjazd.klawisze', KL = { pod: '<kbd>↑</kbd>tempo <kbd>shift</kbd>atak <kbd>←</kbd><kbd>→</kbd>skręt <kbd>E</kbd>Sartori', dol: '<kbd>←</kbd><kbd>→</kbd>skręt <kbd>spacja</kbd><kbd>↓</kbd>hamulce <kbd>shift</kbd>pozycja' }, KD = { pod: 'Lewy kciuk w bok: skręt', dol: 'Lewy kciuk w bok: skręt' };
export class EkranWyscigu {
  constructor({ rewanz, zmien } = {}) {
    const w = id => { const e = $('#w-' + id); return { e, i: e.querySelector('i'), b: e.querySelector('b'), s: e.querySelector('span') }; };
    this.p = w('przod'); this.ja = w('ja'); this.t = w('tyl'); this.pel = w('pel'); this.n = $('#w-nogi'); this.r = w('radio'); this.k = $('#w-klaw'); this.zegar = 9; this.rT = this.kT = this.m = this.s = this.wolno = 0; this.czucie = new Czucie();
    this.pole = Object.fromEntries(['moc', 'kg', 'te', 'ka', 'na'].map(k => [k, this.n.querySelector(`.${k} b`)])); this.zap = this.n.querySelector('.zap i'); this.suf = this.n.querySelector('.zap s'); this.st = this.n.querySelector('.st span'); this.zapas = 1; this.moc = null; this.win = [...document.querySelectorAll('.w-win')].map(e => ({ e, s: e.querySelector('strong') }));
    this.dot = $('#dotyk'); this.pedal = $('#dotyk .p4'); this.odPedalu = 9; try { this.ile = JSON.parse(localStorage.getItem(PAM)) || {}; } catch { this.ile = {}; }
    $('#p-klaw').innerHTML = dotyk() ? '' : KL.pod + '<br>' + KL.dol + '<br><kbd>Q</kbd>z góry <kbd>T</kbd>transmisja'; $('#wm-rew').addEventListener('click', () => rewanz?.());
  }
  pokaz(tak) { for (const x of [this.n, $('#w-kol')]) x.classList.toggle('ukryj', !tak); if (!tak) this.cisza(); }
  cisza() { this.rT = this.kT = 0; this.r.e.classList.remove('jest'); this.k.classList.remove('jest'); this.czucie.zero(); }
  sasiad(w, x, pusto) { const o = x && osoba(x); napisz(w.b, o ? o.nazwisko : pusto); napisz(w.s, x ? roznica(x.sek) : ''); w.i.style.background = x ? kolor(x.kolor) : 'none'; w.e.classList.toggle('pusto', !x); }
  mow(tekst) { napisz(this.r.s, tekst); this.r.e.classList.add('jest'); this.rT = 4; }
  klawisze(co, ile = 7) { this.k.innerHTML = (dotyk() ? KD : KL)[co]; this.k.classList.add('jest'); this.kT = ile; }
  klatka(dt, wyscig, bike, dr) {
    const pod = document.body.classList.contains('podjazd'), T = bike.typ || wyscig.typ || {}; if (bike.s < this.s - 60) { this.cisza(); this.m = this.wolno = 0; this.czesc = null; } const byl = this.s; this.s = bike.s; // nowy start
    const n = Math.min(1, Math.max(0, bike.nogi)), gl = bike.glebia || 0, bo = bike.bomba || 0; this.zapas += ((gl > 0 && !bo ? 1 - gl : n) - this.zapas) * Math.min(1, dt * 10); this.zap.style.transform = `scaleX(${this.zapas.toFixed(4)})`; this.moc = this.moc === null ? bike.moc : this.moc + (bike.moc - this.moc) * Math.min(1, dt * 2.2); this.czucie.klatka(dt, bike);
    // układ przycisków na podjazd znika dopiero, gdy kciuk przestaje stukać: hamulec nie może wskoczyć pod palec
    this.odPedalu = this.pedal.classList.contains('on') ? 0 : this.odPedalu + dt; { const u = pod || this.uklad && this.odPedalu < .9; if (u !== this.uklad) this.dot.classList.toggle('pod', this.uklad = u); }
    if (this.czesc !== pod && !bike.upadek) { this.czesc = pod; const c = pod ? 'pod' : 'dol'; if ((this.ile[c] || 0) < 2) { this.ile[c] = (this.ile[c] || 0) + 1; try { localStorage.setItem(PAM, JSON.stringify(this.ile)); } catch { /* trudno */ } this.klawisze(c); } }
    if (this.kT > 0 && (this.kT -= dt) <= 0) this.k.classList.remove('jest');
    // naprawdę nic się nie dzieje: pod górę, bez pedałowania, prawie w miejscu
    this.wolno = pod && bike.moc < 20 && bike.v < 3 && !bike.upadek ? this.wolno + dt : 0; if (this.wolno > 2 && this.kT <= 0) { this.k.innerHTML = dotyk() ? 'Przytrzymaj pedał, żeby jechać' : '<kbd>↑</kbd>pedałujesz'; this.k.classList.add('jest'); this.kT = .4; }
    if (this.rT > 0 && ((this.rT -= dt) <= 0 || byl < wyscig.szczyt && bike.s >= wyscig.szczyt)) { this.rT = 0; this.r.e.classList.remove('jest'); } // za szczytem słowa o podjeździe nic już nie znaczą
    if ((this.zegar += dt) < .2) return; this.zegar = 0; const kolo = !!bike.naKole && (bike.oslona || 0) > .3, W = wyscig.pomocnik, wol = W && !W.odpadl && (W.zostalo > 0 || W.ciagnie), cal = naCalosc(bike), moc = Math.max(0, this.moc || 0), P = this.pole;
    napisz(P.moc, String(Math.round(moc / 5) * 5)); napisz(P.kg, lb(moc / (T.waga || 75))); napisz(P.te, String(Math.round(bike.puls || 0))); napisz(P.ka, String(Math.round(moc < 15 ? 0 : bike.kadencja || 0))); napisz(P.na, `${Math.round((bike.spadek || 0) * 100)}%`.replace('-', '\u2212'));
    { const c = this.n.classList, suf = Math.min(1, bike.sufit ?? 1), st = bo > 0 ? 'odciecie' : gl > 0 ? 'rezerwa' : cal ? 'atak' : n < .2 ? 'malo' : kolo ? 'kolo' : '', L = kolo && osoba({ id: bike.naKoleId, nazwa: bike.naKole }); for (const k of ['odciecie', 'rezerwa', 'atak', 'malo', 'kolo']) c.toggle(k, k === st); this.suf.style.width = suf < .995 ? (100 - suf * 100).toFixed(1) + '%' : '0';
      napisz(this.st, bo > 0 ? `odcięcie, ${Math.ceil(bo)} s` : gl > 0 ? 'na rezerwie' : L ? 'koło ' + L.nazwisko : moc > (T.tempo || 420) * 1.06 ? 'ponad progiem' : n < .2 ? 'zapas na końcówce' : `zapas ${Math.round(n * 100)}%`); }
    for (const w of this.win) { w.e.classList.toggle('jest', !!wol); if (wol) { w.e.classList.toggle('ciagnie', !!W.ciagnie); napisz(w.s, W.ciagnie ? `${Math.ceil(W.sek || 0)} s` : String(W.zostalo)); } }
    const m = wyscig.miejsce; this.nowe = m === this.kand ? this.nowe + 1 : 0; this.kand = m; if (m !== this.m && (!this.m || this.nowe >= 2)) { napisz(this.ja.b, m + '.'); this.m = m; } napisz(this.ja.s, nazwisko()); // koło w koło miejsce miga: pokazuje się dopiero ustalone
    if (m === this.m) { this.sasiad(this.p, wyscig.przod, 'nikogo z przodu'); this.sasiad(this.t, wyscig.tyl, 'nikogo z tyłu'); } // sąsiedzi razem z miejscem, inaczej za ostatnim ktoś jeszcze jedzie
    { const p = wyscig.peloton; napisz(this.pel.b, 'Peleton'); napisz(this.pel.s, p.zlapal ? 'dojechał' : roznica(p.sek)); this.pel.e.classList.toggle('blisko', p.zlapal || p.sek < 10); }
    if (this.rT > 0) return; const r = wyscig.radio(); if (r) this.mow(r.tekst);
  }
  // Oficjalne wyniki. Porównanie z transmisją i udział w etapie dopisuje studio.
  meta(wynik, czas, rekord) {
    this.cisza(); this.ost = wynik; tabela(wynik); napisz($('#wm-zd'), (wynik.zdanie || '').replace(/(\d) (s|m|W|km)\b|(agrafc\w+|agrafk\w+) (\d)/g, (_, a, b, c, d) => `${a || c}\u00a0${b || d}`)); $('#wmeta').classList.remove('por'); napisz($('#wm-ile'), ''); const p = rekord?.przed, ja = wynik.tabela.find(r => r.gracz);
    napisz($('#wm-por .ty b'), wynik.miejsce + '.'); napisz($('#wm-por .ty span'), wynik.miejsce === 1 ? 'zwycięstwo' : '+' + roznica(ja?.strata || 0));
    napisz($('#wm-czas'), `Czas końcówki: ${minuty(czas)}` + (p == null ? '' : rekord.nowy ? `, o ${lb(p - czas)} s szybciej niż dotąd` : `, najlepszy czas ${minuty(p)}`));
  }
}
const BAZA = 4 * 3600 + 26 * 60 + 40, hms = t => `${Math.floor(t / 3600)}:${String(Math.floor(t / 60) % 60).padStart(2, '0')}:${String(Math.floor(t % 60)).padStart(2, '0')}`; // tyle jechali, zanim zaczęła się końcówka
export function tabela(wynik, tv) {
  const miejsceTv = r => { const i = tv?.findIndex(x => (x.id || x) === r.id || r.gracz && (x.gracz || x.id === 'ty')); return i >= 0 ? i + 1 + '.' : ''; }, T = $('#wm-tab'); T.classList.toggle('tv', !!tv); T.innerHTML = '<thead><tr><th></th><th>Nr</th><th>Zawodnik</th><th></th><th>Drużyna</th><th>Czas</th><th class="wtv">W TV</th></tr></thead><tbody></tbody>';
  wynik.tabela.forEach((r, i) => { const o = osoba(r), tr = document.createElement('tr'); if (r.gracz) tr.className = 'ja'; for (const [t, c] of [[(r.miejsce ?? i + 1) + '.'], [o.nr], [o.nazwisko, 'naz'], [o.kraj, 'kraj'], [o.druzyna, 'dr'], [i ? '+' + roznica(r.strata) : r.t != null ? hms(BAZA + r.t) : '', 'cz'], [miejsceTv(r), 'wtv']]) { const td = document.createElement('td'); td.textContent = t; if (c) td.className = c; tr.append(td); } T.tBodies[0].append(tr); });
}
