// Ekran wyścigu: wybór kolarza przed startem, nogi, miejsce z różnicami, peleton, linijka z radia i plansza końcowa.
const $ = q => document.querySelector(q), kol = k => '#' + (k ?? 0xf6f3ea).toString(16).padStart(6, '0');
const lb = (x, m = 1) => x.toFixed(m).replace('.', ','), minuty = t => `${Math.floor(t / 60)}:${lb(t % 60).padStart(4, '0')}`;
const sek = x => x >= 60 ? `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}` : x >= 20 ? `${Math.round(x)} s` : x < .15 ? 'obok' : `${lb(Math.max(0, x))} s`;
const napisz = (e, t) => { if (e.textContent !== t) e.textContent = t; };

const KOLEJ = ['goral', 'wszechstronny', 'zjazdowiec'];
export function wybor(el, KOLARZE, wybrany, naZmiane) {
  const L = KOLEJ.map(id => KOLARZE[id]).filter(Boolean), pasek = (n, x) => `<span class="pas"><em>${n}</em><i style="--ile:${x}"></i></span>`;
  el.setAttribute('role', 'radiogroup'); el.setAttribute('aria-label', 'Wybór kolarza'); $('#ruszaj').textContent = 'Jadę w ucieczkę';
  el.innerHTML = L.map((k, i) => `<button type="button" role="radio" data-id="${k.id}"><b>${k.nazwa}<kbd>${i + 1}</kbd></b><small>${k.opis}</small>${pasek('pod górę', k.gora)}${pasek('w dół', k.dol)}</button>`).join('');
  const zaznacz = id => { wybrany = id; for (const b of el.children) { const t = b.dataset.id === id; b.setAttribute('aria-checked', t); b.tabIndex = t ? 0 : -1; } }, zmien = id => { if (id === wybrany) return; zaznacz(id); naZmiane?.(id); };
  zaznacz(KOLARZE[wybrany] ? wybrany : 'wszechstronny');
  el.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { zmien(b.dataset.id); b.blur(); } }); // blur: spacja ma ruszyć, a nie kliknąć kartę
  addEventListener('keydown', e => { if (e.repeat || !$('#start').classList.contains('jest')) return; const i = ['1', '2', '3'].indexOf(e.key); if (i >= 0 && L[i]) zmien(L[i].id); });
}

export class EkranWyscigu {
  constructor({ rewanz, zmien } = {}) {
    const w = id => { const e = $('#w-' + id); return { e, i: e.querySelector('i'), b: e.querySelector('b'), s: e.querySelector('span') }; };
    this.p = w('przod'); this.ja = w('ja'); this.t = w('tyl'); this.pel = w('pel'); this.n = w('nogi'); this.r = w('radio'); this.zegar = 9; this.rT = 0; this.m = 0; this.nogi = 1; this.s = 0;
    $('#wm-rew').addEventListener('click', () => rewanz?.()); $('#wm-zm').addEventListener('click', () => zmien?.());
  }
  pokaz(tak) { for (const x of [this.n.e, $('#w-kol')]) x.classList.toggle('ukryj', !tak); if (!tak) this.cisza(); }
  cisza() { this.rT = 0; this.r.e.classList.remove('jest'); }
  sasiad(w, x, pusto) { napisz(w.b, x ? x.nazwa : pusto); napisz(w.s, x ? sek(x.sek) : ''); w.i.style.background = x ? kol(x.kolor) : 'none'; w.e.classList.toggle('pusto', !x); }
  klatka(dt, wyscig, bike, dr) {
    if (bike.s < this.s - 60) { this.cisza(); this.m = 0; } this.s = bike.s; // nowy start
    const n = Math.min(1, Math.max(0, bike.nogi)); this.nogi += (n - this.nogi) * Math.min(1, dt * 10); this.n.i.style.transform = `scaleX(${this.nogi.toFixed(4)})`;
    if (this.rT > 0 && (this.rT -= dt) <= 0) this.cisza();
    if ((this.zegar += dt) < .12) return; this.zegar = 0;
    { const e = this.n.e.classList; e.toggle('malo', n < .25); e.toggle('zero', n < .08); e.toggle('atak', bike.moc > 0 && n < this.n0 - .0004); napisz(this.n.s, n < .08 ? 'nogi puste, puść' : n < .25 ? 'nogi na końcówce' : 'nogi'); this.n0 = n; }
    const m = wyscig.miejsce; this.nowe = m === this.kand ? this.nowe + 1 : 0; this.kand = m; if (m !== this.m && (!this.m || this.nowe >= 3)) { // koło w koło miejsce miga: pokazuje się dopiero ustalone
      napisz(this.ja.b, m + '.'); napisz(this.ja.s, 'z ' + wyscig.jada.length); if (this.m) { const c = m < this.m ? 'awans' : 'spadek', e = this.ja.e; e.classList.remove('awans', 'spadek'); void e.offsetWidth; e.classList.add(c); } this.m = m; }
    this.sasiad(this.p, wyscig.przod, 'droga wolna'); this.sasiad(this.t, wyscig.tyl, 'pusto za Tobą');
    { const p = wyscig.peloton, z = p.zlapal; napisz(this.pel.b, z ? 'peleton Cię ma' : 'peleton'); napisz(this.pel.s, z ? '' : sek(p.sek)); this.pel.e.classList.toggle('blisko', z || p.sek < 10); }
    if (this.rT <= 0) { const r = wyscig.radio(); if (r) { napisz(this.r.s, r.tekst); this.r.e.classList.add('jest'); this.rT = Math.max(4, r.tekst.length * .075); } }
  }
  meta(wynik, czas, rekord) {
    this.cisza(); const { miejsce, tabela, zdanie, peleton } = wynik, pr = tabela.filter(r => r.tSzczyt != null).sort((a, b) => a.tSzczyt - b.tSzczyt)[0];
    napisz($('#wm-m b'), miejsce + '.'); napisz($('#wm-m span'), peleton ? 'miejsce, z peletonem' : miejsce === 1 ? 'miejsce, ucieczka udana' : 'miejsce');
    $('#wm-tab').innerHTML = tabela.map((r, i) => `<tr${r.gracz ? ' class="ja"' : ''}><td>${r.miejsce ?? i + 1}.</td><td><i style="background:${kol(r.kolor)}"></i>${r.nazwa}${r === pr ? '<em>premia górska</em>' : ''}</td><td>${i ? '+' + (r.strata < .15 ? lb(r.strata, 2) + ' s' : sek(r.strata)) : r.t != null ? minuty(r.t) : 'pierwszy'}</td></tr>`).join('');
    napisz($('#wm-zd'), zdanie || ''); const p = rekord?.przed;
    $('#wm-czas').innerHTML = `Twój czas <b>${minuty(czas)}</b>` + (p == null ? ', pierwszy zapisany.' : rekord.nowy ? `, rekord lepszy o ${sek(p - czas)}.` : `, do rekordu ${sek(czas - p)}.`);
  }
}
