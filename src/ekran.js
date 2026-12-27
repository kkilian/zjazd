// Ekran wyścigu: wybór kolarza przed startem, nogi, Winda, miejsce z różnicami, peleton, linijka z radia, czucie wysiłku i plansza końcowa.
const $ = q => document.querySelector(q), kol = k => '#' + (k ?? 0xf6f3ea).toString(16).padStart(6, '0');
const lb = (x, m = 1) => x.toFixed(m).replace('.', ','), minuty = t => `${Math.floor(t / 60)}:${lb(t % 60).padStart(4, '0')}`;
const sek = x => x >= 60 ? `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}` : x >= 20 ? `${Math.round(x)} s` : x < .15 ? 'obok' : `${lb(Math.max(0, x))} s`;
const napisz = (e, t) => { if (e.textContent !== t) e.textContent = t; };

const KOLEJ = ['goral', 'wszechstronny', 'zjazdowiec'];
export function wybor(el, KOLARZE, wybrany, naZmiane) {
  const L = KOLEJ.map(id => KOLARZE[id]).filter(Boolean), pasek = (n, x) => `<span class="pas"><em>${n}</em><i style="--ile:${x}"></i></span>`;
  el.setAttribute('role', 'radiogroup'); el.setAttribute('aria-label', 'Wybór kolarza'); $('#ruszaj').textContent = 'Jadę w ucieczkę';
  el.innerHTML = L.map((k, i) => `<button type="button" role="radio" data-id="${k.id}"><kbd>${i + 1}</kbd><b>${k.nazwa}</b><small>${k.opis}</small>${pasek('pod górę', k.gora)}${pasek('w dół', k.dol)}</button>`).join('');
  const zaznacz = id => { wybrany = id; for (const b of el.children) { const t = b.dataset.id === id; b.setAttribute('aria-checked', t); b.tabIndex = t ? 0 : -1; } }, zmien = id => { if (id === wybrany) return; zaznacz(id); naZmiane?.(id); };
  zaznacz(KOLARZE[wybrany] ? wybrany : 'wszechstronny');
  el.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { zmien(b.dataset.id); b.blur(); } }); // blur: spacja ma ruszyć, a nie kliknąć kartę
  addEventListener('keydown', e => { if (e.repeat || !$('#start').classList.contains('jest')) return; const i = ['1', '2', '3'].indexOf(e.key); if (i >= 0 && L[i]) zmien(L[i].id); });
}

// Co ciało mówi oczom: na kole smugi powietrza po bokach, na całość ciemny tunel w rytm serca, w bombie obraz blaknie i faluje.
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
    this.b += ((bike.bomba > 0 && !lezy ? 1 : 0) - this.b) * Math.min(1, dt * 1.6); { const b = Math.round(this.b * 20) / 20, f = b ? `saturate(${(1 - .64 * b).toFixed(2)}) contrast(${(1 - .12 * b).toFixed(3)}) brightness(${(1 + .05 * b).toFixed(3)})` : '', s = this.gra.style; if (f !== this.filtr) s.filter = this.filtr = f; const t = this.t, w = spok ? 0 : this.b; s.transform = w > .02 ? `scale(${1 + .034 * w}) translate(${(Math.sin(t * 1.3) * .5 * w).toFixed(3)}%,${(Math.sin(t * .9) * .4 * w).toFixed(3)}%) rotate(${(Math.sin(t * 1.1) * .6 * w).toFixed(3)}deg)` : ''; }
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

// Podpowiedzi pokazują się raz w życiu; co już było, pamięta przeglądarka.
const PAM = 'zjazd.podp', RADY = { kolo: ['Jedziesz na kole. Nogi wracają.', 0], puste: ['Nogi puste. Puść i siadaj na kole.', 0], winda: ['E: Winda wychodzi na przód i ciągnie.', 'Winda: wychodzi na przód i ciągnie.'] };
export class EkranWyscigu {
  constructor({ rewanz, zmien } = {}) {
    const w = id => { const e = $('#w-' + id); return { e, i: e.querySelector('i'), b: e.querySelector('b'), s: e.querySelector('span') }; };
    this.p = w('przod'); this.ja = w('ja'); this.t = w('tyl'); this.pel = w('pel'); this.n = w('nogi'); this.r = w('radio'); this.zegar = 9; this.rT = 0; this.m = 0; this.nogi = 1; this.s = 0; this.czucie = new Czucie(); this.win = [...document.querySelectorAll('.w-win')].map(e => ({ e, u: [...e.querySelectorAll('u')], s: e.querySelector('strong') }));
    this.dot = $('#dotyk'); this.pedal = $('#dotyk .p4'); this.odPedalu = 9; this.jazda = 0; this.stoi = 0; try { this.znane = new Set(JSON.parse(localStorage.getItem(PAM) || '[]')); } catch { this.znane = new Set(); } napisz($('#w-start'), document.body.classList.contains('dotyk') ? 'stukaj w pedał' : '↑ pedałuj');
    $('#wm-rew').addEventListener('click', () => rewanz?.()); $('#wm-zm').addEventListener('click', () => zmien?.());
  }
  pokaz(tak) { for (const x of [this.n.e, $('#w-kol')]) x.classList.toggle('ukryj', !tak); if (!tak) this.cisza(); }
  cisza() { this.rT = 0; this.r.e.classList.remove('jest'); this.czucie.zero(); $('#w-start').classList.remove('jest'); }
  sasiad(w, x, pusto) { napisz(w.b, x ? x.nazwa : pusto); napisz(w.s, x ? sek(x.sek) : ''); w.i.style.background = x ? kol(x.kolor) : 'none'; w.e.classList.toggle('pusto', !x); }
  zna(k) { if (this.znane.has(k)) return true; this.znane.add(k); try { localStorage.setItem(PAM, JSON.stringify([...this.znane])); } catch { /* trudno */ } return false; }
  mow(tekst, rada, ile = 4) { napisz(this.r.s, tekst); this.r.e.classList.toggle('rada', rada); this.r.e.classList.add('jest'); this.rT = ile; }
  klatka(dt, wyscig, bike, dr) {
    if (bike.s < this.s - 60) { this.cisza(); this.m = this.jazda = this.stoi = 0; } const byl = this.s; this.s = bike.s; this.jazda += dt; // nowy start
    const n = Math.min(1, Math.max(0, bike.nogi)), gl = bike.glebia || 0, bo = bike.bomba || 0; this.nogi += ((gl > 0 && !bo ? 1 - gl : n) - this.nogi) * Math.min(1, dt * 10); this.n.i.style.transform = `scaleX(${this.nogi.toFixed(4)})`; this.czucie.klatka(dt, bike);
    // układ przycisków na podjazd znika dopiero, gdy kciuk przestaje stukać: hamulec nie może wskoczyć pod palec
    { const pod = document.body.classList.contains('podjazd'); this.odPedalu = this.pedal.classList.contains('on') ? 0 : this.odPedalu + dt; const u = pod || this.uklad && this.odPedalu < .9; if (u !== this.uklad) this.dot.classList.toggle('pod', this.uklad = u); }
    // kto jeszcze nigdy nie pedałował, widzi jak
    if (!this.znane.has('pedal')) { if (bike.moc > 20) { if ((this.krecil = (this.krecil || 0) + dt) > .35) { this.zna('pedal'); $('#w-start').classList.remove('jest'); } } else if ((this.stoi += dt) > .5 && !bike.upadek) $('#w-start').classList.add('jest'); }
    if (this.rT > 0 && ((this.rT -= dt) <= 0 || byl < wyscig.szczyt && bike.s >= wyscig.szczyt)) { this.rT = 0; this.r.e.classList.remove('jest'); } // za szczytem słowa o podjeździe nic już nie znaczą
    if ((this.zegar += dt) < .12) return; this.zegar = 0; const kolo = !!bike.naKole && (bike.oslona || 0) > .3, W = wyscig.pomocnik, wol = W && !W.odpadl && (W.zostalo > 0 || W.ciagnie), cal = naCalosc(bike);
    { const c = this.n.e.classList, suf = Math.min(1, bike.sufit ?? 1), ros = n > (this.n0 ?? n) + 1e-4, st = bo > 0 ? 'bomba' : gl > 0 ? 'glebia' : cal ? 'calosc' : n < .25 ? 'malo' : kolo ? 'kolo' : ''; for (const k of ['bomba', 'glebia', 'calosc', 'malo', 'kolo']) c.toggle(k, k === st); c.toggle('zero', st === 'malo' && n < .08); c.toggle('rosnie', ros && !bo && n < suf - .01); this.n0 = n; this.n.e.querySelector('s').style.width = suf < .995 ? (100 - suf * 100).toFixed(1) + '%' : '0';
      napisz(this.n.b, bo > 0 ? `bomba, ${Math.ceil(bo)} s` : gl > 0 ? 'na rezerwie' : cal ? 'na całość' : n < .08 ? 'nogi puste' : kolo ? 'na kole' : n < .25 ? 'na końcówce' : 'nogi'); }
    for (const w of this.win) { w.e.classList.toggle('jest', !!wol); if (wol) { w.e.classList.toggle('ciagnie', !!W.ciagnie); w.u.forEach((u, i) => u.classList.toggle('pelna', i < W.zostalo)); napisz(w.s, W.ciagnie ? String(Math.ceil(W.sek || 0)) : ''); } }
    const m = wyscig.miejsce; this.nowe = m === this.kand ? this.nowe + 1 : 0; this.kand = m; if (m !== this.m && (!this.m || this.nowe >= 3)) { // koło w koło miejsce miga: pokazuje się dopiero ustalone
      napisz(this.ja.b, m + '.'); napisz(this.ja.s, 'z ' + wyscig.jada.filter(r => !r.pomocnik).length); if (this.m) { const c = m < this.m ? 'awans' : 'spadek', e = this.ja.e; e.classList.remove('awans', 'spadek'); void e.offsetWidth; e.classList.add(c); } this.m = m; }
    if (m === this.m) { this.sasiad(this.p, wyscig.przod, 'droga wolna'); this.sasiad(this.t, wyscig.tyl, 'pusto za Tobą'); } // sąsiedzi razem z miejscem, inaczej pod „6. z 6” ktoś jeszcze jedzie
    { const p = wyscig.peloton, z = p.zlapal; napisz(this.pel.b, z ? 'peleton Cię ma' : 'peleton'); napisz(this.pel.s, z ? '' : sek(p.sek)); this.pel.e.classList.toggle('blisko', z || p.sek < 10); }
    if (W?.ciagnie) this.zna('winda'); this.naK = kolo ? (this.naK || 0) + .12 : 0; if (this.rT > 0) return; const pod = document.body.classList.contains('podjazd');
    const rada = n < .08 && !gl && !cal ? 'puste' : this.naK > .9 && pod ? 'kolo' : pod && wol && (this.jazda > 14 && n < .7 || this.jazda > 28) ? 'winda' : null; if (rada && !this.zna(rada)) { const [k, d] = RADY[rada]; return this.mow(d && document.body.classList.contains('dotyk') ? d : k, true, 4.5); }
    const r = wyscig.radio(); if (r) this.mow(r.tekst, false);
  }
  meta(wynik, czas, rekord) {
    this.cisza(); const { miejsce, tabela, zdanie, peleton } = wynik, pr = tabela.filter(r => r.tSzczyt != null).sort((a, b) => a.tSzczyt - b.tSzczyt)[0];
    napisz($('#wm-m b'), miejsce + '.'); napisz($('#wm-m span'), peleton ? 'miejsce, z peletonem' : miejsce === 1 ? 'miejsce, ucieczka udana' : 'miejsce');
    $('#wm-tab').innerHTML = tabela.map((r, i) => `<tr${r.gracz ? ' class="ja"' : ''}><td>${r.miejsce ?? i + 1}.</td><td><i style="background:${kol(r.kolor)}"></i>${r.nazwa}${r === pr ? '<em>premia górska</em>' : ''}</td><td>${i ? '+' + (r.strata < .15 ? lb(r.strata, 2) + ' s' : sek(r.strata)) : r.t != null ? minuty(r.t) : 'pierwszy'}</td></tr>`).join('');
    napisz($('#wm-zd'), zdanie || ''); const p = rekord?.przed;
    $('#wm-czas').innerHTML = `Twój czas <b>${minuty(czas)}</b>` + (p == null ? ', pierwszy zapisany.' : rekord.nowy ? `, rekord lepszy o ${sek(p - czas)}.` : `, do rekordu ${sek(czas - p)}.`);
  }
}
