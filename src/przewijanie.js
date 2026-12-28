// Nudne kilometry w skrócie telewizyjnym: tablica po akcie na odjeżdżającym helikopterze, mapa z jadącym numerem 73, profil etapu, licznik kilometrów i czasu,
// jedna decyzja, suche fakty z trasy i karta podjazdu, na który zaraz się wchodzi. Pod spodem główny wątek wymienia świat i potrafi stanąć na dwie sekundy,
// dlatego wszystko, co się rusza, to transform i opacity z góry policzone dla WAAPI (jedzie poza głównym wątkiem), a setTimeout decyduje tylko o rozdziałach.
import { TRASA, PROFIL, DL, PRZELECZE, KROTKO, MIEJSCA, punkt, czesc, odcinek, nachylenie, czasDo, profil } from './plan.js';
import { osoba, druzyna, roznica, skutek } from './obsada.js';
const el = (n, k, t) => { const e = document.createElement(n); if (k) e.className = k; if (t != null) e.textContent = t; return e; }, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lb = (x, m = 1) => x.toFixed(m).replace('.', ','), sp = s => new Promise(r => setTimeout(r, s * 1000)), kl = () => new Promise(r => requestAnimationFrame(r));
const GRUPY = { ucieczka: 'Ucieczka', poscig: 'Pościg', faworyci: 'Faworyci', peleton: 'Peleton', grupetto: 'Grupetto' };
const F = 5.2, OGON = 34, CEL = .972, WOLNO = .3, PYTANIE = 5.2, KARTA = 3.6, ZWROT = 2.3; // sekundy: szybka jazda po mapie, jej długi ogon, tempo w trakcie pytania, czas na decyzję, karta, początek mapy

// Zdania do faktów z kroniki. `tekst` wpisany przez wyścig ma pierwszeństwo.
const ladnie = n => String(n || '').toLowerCase().replace(/(^|[\s-])(\p{L})/gu, (_, a, b) => a + b.toUpperCase()), min = s => roznica(Math.abs(s || 0)), osob = n => n === 1 ? 'jeden kolarz' : `${n} kolarz${n < 5 ? 'e' : 'y'}`, wielka = t => t ? t[0].toUpperCase() + t.slice(1) : '';
const kto = z => { const L = [z.kto].flat().filter(x => x != null).map(x => typeof x === 'number' || druzyna(x) && !osoba(x).nr ? druzyna(x)?.nazwa : ladnie(osoba(x).nazwisko)).filter(Boolean); return L.length > 2 ? L.slice(0, -1).join(', ') + ' i ' + L[L.length - 1] : L.join(' i '); };
const ZDANIA = {
  ucieczka: z => [z.kto].flat().filter(Boolean).length ? `Ucieczka: ${kto(z)}.${z.ile ? ` Przewaga ${min(z.ile)}.` : ''}` : `Ucieczka ma ${min(z.ile)}.`, przewaga: z => `Ucieczka ma ${min(z.ile)}.`, zlapani: z => kto(z) ? `${kto(z)}: koniec ucieczki.` : 'Koniec ucieczki.',
  premia: z => `Premia górska: ${kto(z)}.`, pociag: z => `Na czele pracuje ${kto(z)}.`, tempo: z => `Tempo dyktuje ${kto(z)}.`, atak: z => `Atakuje ${kto(z)}.`, odpada: z => `Odpada ${kto(z)}.`, puscil: z => `${kto(z)} puszcza koło.`, gleba: z => `Upadek: ${kto(z)}.`, defekt: z => `Defekt: ${kto(z)}.`,
  zjazd: z => z.ile ? `Na zjeździe grupa się dzieli, ${min(z.ile)} różnicy.` : 'Zjazd bez zmian.', bufet: () => 'Strefa bufetu, peleton zwalnia.', dolina: z => `Dolina pod wiatr, ucieczka traci ${min(z.ile)}.`, grupa: z => `W grupie zostaje ${osob(z.ile)}.`, grupetto: z => `W grupetcie ${osob(z.ile)}.`, strata: z => `Zaręba traci ${min(z.ile)}.`, dojechal: () => 'Zaręba dojeżdża do grupy.',
};
const zdanie = z => z.tekst || ZDANIA[z.co]?.(z) || '';

export class Przewijanie {
  // o: { telefon, dz }
  constructor(gdzie = document.body, o = {}) {
    this.o = o; const e = this.e = el('div'); e.id = 'prz'; e.hidden = true; const tv = document.getElementById('tv'); gdzie.insertBefore(e, tv?.parentNode === gdzie ? tv : null); this.A = []; this.zaslona = Promise.resolve();
    addEventListener('keydown', ev => { if (!this.gra || /^(F\d+|Meta|Control|Alt)/.test(ev.key) || ev.metaKey || ev.ctrlKey) return; ev.stopPropagation(); if (/^(Space|Arrow|Enter)/.test(ev.code)) ev.preventDefault(); if (ev.repeat) return; const n = +ev.key; if (n >= 1 && n <= 3) this.wybierz(n - 1); else if (['Space', 'Enter', 'Escape', 'ArrowRight'].includes(ev.code)) this.dalej(); }, true);
    for (const f of ['mapa', 'mapa-blisko']) new Image().src = `t/${f}.webp`;
  }
  // akt, nastepny: numery od zera; kronika: lista albo wybor => lista (wołana raz, po decyzji); auto: ktoś ogląda, więc nikt go nie pyta
  graj({ akt = 0, nastepny = akt + 1, kronika = [], wybory = [], stan = {}, auto = false }) {
    this.sprzatnij(); Object.assign(this, { nr: akt, na: nastepny, kronika, wybory: wybory.slice(0, 3), stan, wybor: null, gra: true, swiat: false, oddane: false, koniecO: Infinity, faza: 'wstep', auto: auto || !wybory.length });
    this.wynik = new Promise(r => { this.oddaj = r; }); this.zaslona = new Promise(r => { this.zaslonil = r; }); this.e.hidden = false; this.t0 = performance.now(); this.buduj(); const nr = this.nrGry = (this.nrGry || 0) + 1; this.wstep(nr); return this.wynik;
  }
  gotowe() { this.swiat = true; this.sprawdz(); }
  sprzatnij() { for (const a of this.A) a.cancel(); this.A = []; this.e.textContent = ''; this.e.hidden = true; this.gra = false; clearTimeout(this.cz); this.tab = this.pyt = this.fakty = this.kar = null; }

  // klatki: [[sekunda, { transform, opacity }, ease?], ...]; przed pierwszą i po ostatniej stoi
  ruch(e, L, grupa) {
    const T = Math.max(.001, L[L.length - 1][0]), K = L.map(([t, s, easing]) => ({ ...s, offset: clamp(t / T, 0, 1), ...(easing ? { easing } : {}) })); if (K[0].offset > 0) K.unshift({ ...L[0][1], offset: 0 }); const a = e.animate(K, { duration: T * 1000, fill: 'both', easing: 'linear' }); a.gr = grupa; this.A.push(a); return a;
  }
  wjazd(e, t, grupa, { x = 0, y = 10, d = .4 } = {}) { return this.ruch(e, [[t, { opacity: 0, transform: `translate(${x}px,${y}px)` }, 'cubic-bezier(.2,.8,.2,1)'], [t + d, { opacity: 1, transform: 'none' }]], grupa); }
  jazda(e, f) { const a = this.ruch(e, this.tor.map(([t, p], i) => [t, f(p, i)]), 'jazda'); a.pause(); return a; }

  buduj() {
    const { e } = this, W = this.W = innerWidth, H = this.H = innerHeight, pion = this.pion = W < H && W <= 820, niski = this.niski = H <= 460; this.p = PRZELECZE[this.na] || PRZELECZE[2]; this.pop = PRZELECZE[this.nr] || PRZELECZE[0]; e.className = pion ? 'pion' : niski ? 'niski' : '';
    this.km0 = this.pop.grane[1]; this.km1 = Math.max(this.p.grane[0], this.km0 + 1); this.tory(); this.mapa(); this.cien = el('div', 'cien'); e.append(this.cien); this.pasProfilu(); this.pasek(); this.lewa = el('div', 'lewa'); e.append(this.lewa);
    this.guz = el('button', 'dalej'); this.guz.type = 'button'; if (!this.o.telefon) this.guz.append(el('kbd', '', 'SPACJA')); this.guz.append(el('span', '', 'dalej')); this.guz.addEventListener('click', () => { this.guz.blur(); this.dalej(); }); e.append(this.guz);
  }
  // droga w czasie: szybko przez środek, a na końcu długi, coraz wolniejszy dojazd, żeby nic nie stanęło, gdy świat się spóźnia
  tory() {
    const N = this.o.telefon ? 72 : 110, h = x => .55 * (x ** 3 - 2 * x * x + x) + 3 * x * x - 2 * x ** 3, T = this.T = F + OGON; this.tor = []; for (let i = 0; i <= N; i++) this.tor.push([F * i / N, h(i / N) * CEL]); for (let i = 1; i <= 10; i++) this.tor.push([F + OGON * i / 10, CEL + (1 - CEL) * (1 - Math.exp(-.32 * i)) / (1 - Math.exp(-3.2))]);
    this.kmT = p => this.km0 + (this.km1 - this.km0) * p; this.kiedy = p => { const L = this.tor; for (let i = 1; i < L.length; i++) if (p <= L[i][1]) return L[i - 1][0] + (L[i][0] - L[i - 1][0]) * (p - L[i - 1][1]) / (L[i][1] - L[i - 1][1] || 1); return T; };
  }

  mapa() {
    const { W, H, pion, niski } = this, mp = this.mp = el('div', 'mapa'), z = this.mz = el('div', 'z'), m = el('div', 'm'), f0 = czesc(this.km0), f1 = czesc(this.km1), nogi = odcinek(f0, f1), X = nogi.map(q => q[0]), Y = nogi.map(q => q[1]), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y);
    const ax = pion ? .5 : .67, ay = pion ? .3 : niski ? .42 : .41, kd = Math.max(W, H) / 1000 * 1.002, kf = Math.max(kd, Math.min(W * (pion ? .8 : .5) / (x1 - x0 + 20), H * (pion ? .42 : .56) / (y1 - y0 + 20))), dot = this.tor.map(([, p]) => punkt(czesc(this.kmT(p)))), sr = [(x0 + x1) / 2, (y0 + y1) / 2];
    const K = this.tor.map(([, p], i) => { const k = Math.min(kf * (1 + .7 * (1 - p) ** 3 + .75 * p ** 5), Math.max(kf, 3.4)), w = .35 + .6 * (2 * p - 1) ** 4; let cx = sr[0] + (dot[i][0] - sr[0]) * w, cy = sr[1] + (dot[i][1] - sr[1]) * w; cx = clamp(cx, W * ax / k, 1000 - W * (1 - ax) / k); cy = clamp(cy, H * ay / k, 1000 - H * (1 - ay) / k); return { k, x: W * ax - cx * k, y: H * ay - cy * k }; });
    const im = el('img'); im.alt = ''; im.src = 't/mapa.webp'; const bl = el('img', 'bl'); bl.alt = ''; bl.src = 't/mapa-blisko.webp'; bl.onerror = () => bl.remove(); m.append(im, bl); /* ostrzejszy wycinek nad Gavią i Mortirolo */ const NS = 'http://www.w3.org/2000/svg', s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 1000 1000'); const sc = (d, k, w) => { const q = document.createElementNS(NS, 'path'); q.setAttribute('d', d); q.setAttribute('class', k); q.style.strokeWidth = w / kf; s.append(q); }; sc(TRASA, 'tlo', 8); sc(TRASA, 'reszta', 3); sc('M' + odcinek(0, f0).map(q => q.join()).join(' '), 'bylo', 3.6); m.append(s);
    // przebyta droga rośnie z krótkich odcinków, każdy w chwili, gdy mija go numer 73
    { const D = [0]; for (let i = 1; i < nogi.length; i++) D.push(D[i - 1] + Math.hypot(nogi[i][0] - nogi[i - 1][0], nogi[i][1] - nogi[i - 1][1])); const cal = D[D.length - 1], prog = Math.max(this.o.telefon ? 2.6 : 1.5, cal / (this.o.telefon ? 60 : 110)), L = [0]; for (let i = 1; i < nogi.length - 1; i++) { const a = nogi[L[L.length - 1]]; if (Math.hypot(nogi[i][0] - a[0], nogi[i][1] - a[1]) > prog) L.push(i); } L.push(nogi.length - 1);
      const pZf = f => { let a = 0, b = 1; for (let i = 0; i < 18; i++) { const c = (a + b) / 2; czesc(this.kmT(c)) < f ? a = c : b = c; } return (a + b) / 2; }, sz = 3.6 / kf * 1.6;
      for (let i = 1; i < L.length; i++) { const a = nogi[L[i - 1]], b = nogi[L[i]], d = Math.hypot(b[0] - a[0], b[1] - a[1]) * 1.6; if (d < .05) continue; const q = el('i', 'od'), baza = `translate(${(a[0] * 1.6).toFixed(2)}px,${(a[1] * 1.6 - sz / 2).toFixed(2)}px) rotate(${Math.atan2(b[1] - a[1], b[0] - a[0]).toFixed(4)}rad)`, t0 = this.kiedy(pZf(f0 + (f1 - f0) * D[L[i - 1]] / cal)), t1 = Math.max(t0 + .02, this.kiedy(pZf(f0 + (f1 - f0) * D[L[i]] / cal))); q.style.cssText = `width:${(d + sz * .5).toFixed(2)}px;height:${sz.toFixed(2)}px;transform-origin:0 ${(sz / 2).toFixed(2)}px`; m.append(q); this.ruch(q, [[0, { transform: baza + ' scaleX(0)' }], [t0, { transform: baza + ' scaleX(0)' }], [t1, { transform: baza + ' scaleX(1)' }], [this.T, { transform: baza + ' scaleX(1)' }]], 'jazda').pause(); } }
    const jednak = K.map(c => 1.6 / c.k);
    for (const q of MIEJSCA) { const i = KROTKO.indexOf(q.n), o = el('span', 'pkt' + (i < 0 ? ' mala' : '') + (q.n === 'Mortirolo' ? ' wyzej' : q.x < sr[0] ? ' lewy' : '') + (i === this.na ? ' cel' : '')), w = el('u'); o.style.left = q.x * 1.6 + 'px'; o.style.top = q.y * 1.6 + 'px'; w.append(el('b', '', q.n)); if (i >= 0) w.append(el('em', '', PRZELECZE[i].wys + ' m')); o.append(w); m.append(o); this.jazda(w, (_, j) => ({ transform: `scale(${jednak[j].toFixed(4)})` })); }
    const ja = el('i', 'ja'); ja.append(el('s'), el('b', '', '73')); m.append(ja); this.jazda(ja, (_, i) => ({ transform: `translate(${(dot[i][0] * 1.6).toFixed(2)}px,${(dot[i][1] * 1.6).toFixed(2)}px) scale(${jednak[i].toFixed(4)})` }));
    this.jazda(m, (_, i) => ({ transform: `translate(${K[i].x.toFixed(2)}px,${K[i].y.toFixed(2)}px) scale(${(K[i].k / 1.6).toFixed(5)})` })); z.append(m); mp.append(z); this.e.append(mp); const kon = K[K.length - 11], dk = dot[dot.length - 11]; z.style.transformOrigin = `${(dk[0] * kon.k + kon.x).toFixed(1)}px ${(dk[1] * kon.k + kon.y).toFixed(1)}px`;
  }

  // profil całego etapu: przesuwa się pod numerem 73, przejechana część ma różową krawędź
  pasProfilu() {
    const { W, H, pion, niski } = this, h = this.hp = Math.round(niski ? 84 : pion ? 118 : clamp(H * .2, 120, 190)), w = Math.round(Math.max(W * (pion ? 3 : 1.75), 1200)), pr = this.pr = profil(w, h, { dol: .1, gora: .26 }), box = this.box = el('div', 'prof'), tor = el('div', 'tor'); box.style.height = h + 'px'; this.e.style.setProperty('--h', h + 'px'); tor.style.width = w + 'px';
    const svg = k => { const o = el('div', k); o.innerHTML = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><path d="${pr.d} L${w},${h} L0,${h}Z"/><path d="${pr.d}"/></svg>`; o.style.cssText = `width:${w}px;height:${h}px`; return o; };
    const a = svg('caly'), b = svg('byl'), okno = el('div', 'okno'); okno.style.cssText = `width:${w}px;height:${h}px`; okno.append(b); tor.append(a, okno); const X = p => pr.x(this.kmT(p)); this.jazda(okno, p => ({ transform: `translateX(${(X(p) - w).toFixed(2)}px)` })); this.jazda(b, p => ({ transform: `translateX(${(w - X(p)).toFixed(2)}px)` }));
    PRZELECZE.forEach((q, i) => { const s = el('span', 'szc' + (i === this.na ? ' cel' : '')); s.append(el('b', '', KROTKO[i]), el('em', '', q.wys + ' m')); s.style.left = clamp(pr.x(q.do), 40, w - 46) + 'px'; s.style.top = pr.yKm(q.do) + 'px'; tor.append(s); });
    const ja = el('i', 'ja', '73'); tor.append(ja); this.jazda(ja, p => ({ transform: `translate(${X(p).toFixed(1)}px,${pr.yKm(this.kmT(p)).toFixed(1)}px)` }));
    this.prze = p => clamp(W * (.26 + .34 * p) - X(p), W - w, 0); this.jazda(tor, p => ({ transform: `translateX(${this.prze(p).toFixed(1)}px)` })); box.append(tor); this.e.append(box);
  }

  // licznik jak w kasowniku: każda cyfra to taśma, która się przewija; v(p) musi być monotoniczne, znaki(v) daje cyfry pełnej wartości
  licznik(v, znaki) {
    const o = el('span', 'licz'), a = Math.floor(v(0)), b = Math.floor(v(1)), k = b >= a ? 1 : -1, kiedy = w => { let x = 0, y = 1; for (let i = 0; i < 20; i++) { const c = (x + y) / 2; (v(c) - w) * k < 0 ? x = c : y = c; } return this.kiedy((x + y) / 2); };
    for (let c = 0; c < znaki(a).length; c++) { const s0 = znaki(a)[c]; if (!/\d|\s/.test(s0)) { o.append(el('i', 'st', s0)); continue; } const L = [s0], T = [[0, 0]]; for (let w = a + k; k > 0 ? w <= b : w >= b; w += k) { const s = znaki(w)[c]; if (s !== L[L.length - 1]) { const t0 = Math.max(kiedy(w - k), T[T.length - 1][0]), t1 = Math.max(kiedy(w), t0 + .01); T.push([t0, L.length - 1], [t1, L.length]); L.push(s); } }
      const okno = el('i', 'cy'), t = el('i', 'ta'); for (const s of L) t.append(el('i', '', s)); okno.append(t); o.append(okno); if (L.length > 1) { T.push([this.T, L.length - 1]); this.ruch(t, T.map(([t, j]) => [Math.min(t, this.T), { transform: `translateY(${(-j / L.length * 100).toFixed(4)}%)` }]), 'jazda').pause(); } }
    return o;
  }
  pasek() {
    const o = this.pas = el('div', 'pas'), pig = (nazwa, ...co) => { const d = el('div', 'pig'), p = el('p'); p.append(...co); d.append(el('small', '', nazwa), p); return d; }, zn = document.querySelector('#tv-pas .zn')?.cloneNode(true); if (zn) o.append(zn);
    o.append(pig('Do mety', this.licznik(p => DL - this.kmT(p) + .5, v => String(v).padStart(3, ' ')), el('em', '', 'km')), pig('Czas wyścigu', this.licznik(p => czasDo(this.kmT(p)) / 60, v => `${Math.floor(v / 60)}:${String(v % 60).padStart(2, '0')}`))); this.gry = el('div', 'gry'); o.append(this.gry); this.e.append(o);
  }
  grupy(G) { const d = el('div', 'zest'); for (const g of G.slice(0, 4)) { const o = el('div', 'pig'), p = el('p'), moja = g.id === this.stan.grupa || [g.kto].flat().includes('ty'); p.append(el('b', '', g.strata > 0 ? min(g.strata) : 'czoło')); if (moja) p.append(el('i', 'moj', '73')); o.append(el('small', '', `${g.nazwa || GRUPY[g.id] || ''}${g.ile ? ' ' + g.ile : ''}`), p); d.append(o); } this.gry.append(d); return d; }

  // --- przebieg ---
  async wstep(nr) {
    const { stan } = this, moj = () => nr === this.nrGry && this.gra && this.faza === 'wstep'; this.ruch(this.mp, [[ZWROT, { opacity: 0 }], [ZWROT + .5, { opacity: 1 }]], 'wstep'); this.ruch(this.box, [[ZWROT, { transform: `translateY(${this.hp + 50}px)` }, 'cubic-bezier(.2,.8,.2,1)'], [ZWROT + .7, { transform: 'none' }]], 'wstep'); this.ruch(this.pas, [[ZWROT + .2, { opacity: 0 }], [ZWROT + .6, { opacity: 1 }]], 'wstep'); this.ruch(this.cien, [[0, { opacity: 0 }], [.35, { opacity: 1 }]], 'wstep'); this.wjazd(this.guz, .6, 'wstep', { y: 0 });
    this.poAkcie(stan.historia?.[stan.historia.length - 1]); if (stan.grupy?.length) this.ruch(this.grupy(stan.grupy), [[0, { opacity: 1 }], [.1, { opacity: 1 }]], 'wstep');
    if (this.auto) { await sp(ZWROT); if (!moj()) return; this.ruszaj(1); this.zdecydowane(this.domyslny(), false); return; }
    this.pytaj(); await sp(ZWROT); if (!moj()) return; this.faza = 'pytanie'; this.ruszaj(WOLNO); this.cz = setTimeout(() => setTimeout(() => nr === this.nrGry && this.faza === 'pytanie' && this.zdecydowane(this.domyslny()), 0), PYTANIE * 1000); // jeszcze jeden obrót: klawisz wciśnięty w trakcie zacięcia ma pierwszeństwo
  }
  ruszaj(tempo) { for (const a of this.A) if (a.gr === 'jazda') { if (a.playState === 'paused') { a.playbackRate = tempo; a.play(); } else a.updatePlaybackRate(tempo); } }
  domyslny() { return Math.max(0, this.wybory.findIndex(w => w.domyslny)); }
  sekunda() { return (this.A.find(a => a.gr === 'jazda')?.currentTime || 0) / 1000; }

  // tablica po akcie: na odjeżdżającym helikopterze, bez osobnego ekranu
  poAkcie(h) {
    const o = this.tab = el('div', 'poakcie'), { stan, pop } = this, w = (a, b, c) => { const p = el('p'); p.append(el('b', '', a), el('span', '', b)); if (c) p.append(el('em', '', c)); o.append(p); }; o.append(el('i', 'kr'), el('strong', '', pop.nazwa)); h = h && typeof h === 'object' ? h : {}; const m = h.miejsce ?? stan.miejsce, s = h.strata ?? stan.strata, z = h.z ?? stan.z;
    if (m) w(m + '.', z ? `miejsce z ${z}` : 'miejsce', s > 0 ? `${min(s)} do czoła` : 'w czołówce'); if (h.premia?.pkt) w(h.premia.miejsce + '.', 'na premii górskiej', h.premia.pkt + ' pkt'); for (const d of (h.decyzje || []).slice(-2)) if (d.nazwa) { const p = el('p', 'dec'); p.append(el('span', '', wielka(d.nazwa)), el('em', '', skutek(d.id, d.skutek))); o.append(p); }
    this.lewa.append(o); this.ruch(o.firstChild, [[.15, { transform: 'scaleY(0)' }, 'ease-out'], [.45, { transform: 'none' }]], 'wstep'); [...o.children].slice(1).forEach((x, i) => this.wjazd(x, .35 + i * .13, 'wstep', { x: -10, y: 0 })); this.ruch(o, [[ZWROT - .1, { opacity: 1 }], [ZWROT + .15, { opacity: 0 }]], 'wstep');
  }
  pytaj() {
    const o = this.pyt = el('div', 'pytanie'), km = Math.round(this.km1 - this.km0), dom = this.domyslny(), t = ZWROT + .15; o.append(el('h4', '', `Do ${['Gavii', 'Mortirolo', 'Stelvio'][this.na]} ${km} km. Co robisz?`)); this.opcje = this.wybory.map((w, i) => { const b = el('button', 'opc' + (i === dom ? ' dom' : '')); b.type = 'button'; b.append(el('i'), el('kbd', '', i + 1), el('b', '', w.nazwa), el('span', '', w.skutek || '')); b.addEventListener('pointerdown', ev => { ev.preventDefault(); this.wybierz(i); }); b.addEventListener('click', () => this.wybierz(i)); o.append(b); return b; });
    this.lewa.append(o); [...o.children].forEach((x, i) => this.wjazd(x, t + i * .08, 'wstep', { x: -14, y: 0 })); this.ruch(this.opcje[dom].firstChild, [[ZWROT + .5, { transform: 'scaleX(0)' }], [ZWROT + PYTANIE, { transform: 'none' }]], 'wstep');
  }
  wybierz(i) { if (this.faza === 'pytanie' && this.wybory[i]) this.zdecydowane(i); }
  // po decyzji wszystko do końca jest już rozpisane, więc główny wątek może stanąć
  async zdecydowane(i, widac = true) {
    if (this.faza !== 'wstep' && this.faza !== 'pytanie') return; this.faza = 'jazda'; clearTimeout(this.cz); const nr = this.nrGry; this.wybor = this.wybory[i]?.id ?? null; const K = (typeof this.kronika === 'function' ? this.kronika(this.wybor) : this.kronika) || [], tD = performance.now();
    if (widac && this.pyt) { this.opcje.forEach((b, j) => { b.classList.toggle('jest', j === i); this.ruch(b, j === i ? [[.6, { opacity: 1, transform: 'none' }], [.85, { opacity: 0, transform: 'none' }]] : [[0, { opacity: 1 }], [.16, { opacity: 0 }]], 'po'); }); this.ruch(this.pyt.firstChild, [[.6, { opacity: 1 }], [.85, { opacity: 0 }]], 'po'); this.pyt.classList.add('po'); }
    this.tK = F - this.sekunda() + .1; this.wypisz(K, widac ? .75 : .3, this.tK - .3, i); this.karta(this.tK); this.ruszaj(1); this.koniecO = tD + (this.tK + KARTA) * 1000; this.sprawdz(); setTimeout(() => { if (nr === this.nrGry && this.faza === 'jazda') this.faza = 'karta'; }, this.tK * 1000);
    await kl(); await kl(); await sp(Math.max(.14, (this.t0 + (ZWROT + .55) * 1000 - performance.now()) / 1000)); if (nr === this.nrGry) this.zaslonil(); // dopiero teraz wolno zatrzymać główny wątek: ruch jest już u kompozytora
  }
  // suche fakty z trasy, a razem z nimi różnice u góry
  wypisz(K, od, do_, i) {
    const o = this.fakty = el('div', 'fakty'), L = K.map(z => ({ z, t: zdanie(z) })).filter(x => x.t).slice(0, 4), t0 = this.sekunda(); if (this.pyt && this.wybory[i]) { const h = el('strong', '', this.wybory[i].nazwa); o.append(h); this.wjazd(h, od, 'po', { x: -10, y: 0 }); }
    const kr = Math.max(.7, (do_ - od - .2) / Math.max(1, L.length)); let ost = od + .1 - kr; const T = L.map((x, j) => { const p = clamp(((x.z.km ?? 0) - this.km0) / (this.km1 - this.km0), 0, 1); return ost = clamp(this.kiedy(p) - t0, ost + Math.min(kr, .8), od + .1 + (j + 1) * kr); });
    L.forEach(({ z, t }, j) => { const p = el('p'), a = T[j], b = T[j + 1], R = [[a, { opacity: 0, transform: 'translate(-14px,0)' }, 'cubic-bezier(.2,.8,.2,1)'], [a + .35, { opacity: 1, transform: 'none' }]]; p.append(el('b', '', z.km != null ? 'km ' + Math.round(z.km) : ''), el('span', '', t)); o.append(p); if (b) R.push([Math.max(b, a + .4), { opacity: 1, transform: 'none' }], [Math.max(b, a + .4) + .3, { opacity: .62, transform: 'none' }]); this.ruch(p, R, 'po'); });
    const Z = L.map(({ z }, j) => [z.grupy, T[j]]).filter(g => g[0]?.length); if (Z.length) for (const d of this.gry.children) this.ruch(d, [[Z[0][1], { opacity: 1 }], [Z[0][1] + .2, { opacity: 0 }]], 'po'); Z.forEach(([G, t], j) => { const k = Z[j + 1]?.[1]; this.ruch(this.grupy(G), [[t, { opacity: 0 }], [t + .25, { opacity: 1 }], ...(k ? [[Math.max(k, t + .3), { opacity: 1 }], [Math.max(k, t + .3) + .2, { opacity: 0 }]] : [])], 'po'); });
    this.lewa.append(o); this.ruch(o, [[this.tK - .25, { opacity: 1 }], [this.tK, { opacity: 0 }]], 'po');
  }

  // karta podjazdu: profil etapu rozjeżdża się do jednej góry
  karta(t) {
    const { W, H, pion, niski, p } = this, o = this.kar = el('div', 'karta'), od = p.od, k = Math.max(p.do, p.grane[1]), n = k - od, h = niski ? 118 : pion ? 170 : Math.round(clamp(H * .31, 180, 300)), pr = profil(W, h, { od, do: k, dol: .2, gora: .14 }), krok = [1, 2, 3, 4, 5].find(s => W / (n / s) >= (pion ? 38 : 34)) || 5, G = el('div', 'gora'), opis = [], g1 = Math.min(k, p.grane[1]); G.style.height = h + 'px'; this.e.style.setProperty('--hk', h + 'px'); let kol = '';
    const wiel = (a, b) => `M${pr.x(a).toFixed(1)},${h} ` + [a, ...PROFIL.filter(q => q[0] > a && q[0] < b).map(q => q[0]), b].map(q => `L${pr.x(q).toFixed(1)},${pr.yKm(q).toFixed(1)}`).join(' ') + ` L${pr.x(b).toFixed(1)},${h}Z`; for (let a = od; a < k - .15; a += krok) { const b = Math.min(k, a + krok), g = nachylenie(a, b); kol += `<path d="${wiel(a + n * .0012, b)}" style="fill:rgba(246,243,234,${(.1 + clamp(g / 13, 0, 1) ** 1.4 * .5).toFixed(2)})"/>`; if (b - a > krok * .6) opis.push([(a + b) / 2, g]); }
    G.innerHTML = `<svg width="${W}" height="${h}" viewBox="0 0 ${W} ${h}">${kol}<path class="gr" d="${wiel(p.grane[0], g1)}"/><path class="kra" d="${pr.d}"/></svg>`; const nap = el('div', 'nap'); for (const [x, g] of opis) { const s = el('span', '', `${Math.round(g)}%`.replace('-', '\u2212')); s.style.left = pr.x(x) + 'px'; nap.append(s); }
    const gx = (pr.x(p.grane[0]) + pr.x(g1)) / 2, lx = clamp(gx, 66, W - 70), tu = el('span', 'tu', `Jedziesz ${lb(p.grane[1] - p.grane[0])} km`); tu.style.left = lx + 'px'; tu.style.top = Math.min(pr.yKm(p.grane[0]), pr.yKm(g1), pr.yKm((p.grane[0] + g1) / 2)) + 'px'; tu.style.setProperty('--n', (gx - lx).toFixed(0) + 'px'); G.append(nap, tu);
    const op = el('div', 'nazwa'), dane = el('div', 'dane'); op.append(el('small', '', 'Za chwilę na żywo'), el('h3', '', p.nazwa)); for (const [a, b] of [[lb(p.dl) + ' km', 'długość'], [lb(p.sr) + '%', 'średnio'], [String(p.maks).replace('.', ',') + '%', 'maksimum'], [p.wys + ' m', 'przełęcz']]) { const x = el('p'); x.append(el('b', '', a), el('small', '', b)); dane.append(x); } op.append(dane); o.append(op, G); this.e.append(o);
    // skąd się rozjeżdża: tyle miejsca ta góra zajmuje na profilu całego etapu
    const pz = this.prze(CEL), xa = this.pr.x(od) + pz, r = (this.pr.x(k) + pz - xa) / W, ry = clamp(this.hp / h * .9, .3, 1), mie = (u, op) => ({ opacity: op, transform: `translateX(${(xa * (1 - u)).toFixed(1)}px) scale(${(r + (1 - r) * u).toFixed(4)},${(ry + (1 - ry) * u).toFixed(3)})` }); this.ruch(G, [[t, mie(0, 0), 'cubic-bezier(.4,0,.8,.6)'], [t + .3, mie(.45, 1), 'cubic-bezier(.1,.6,.2,1)'], [t + .85, mie(1, 1)]], 'po');
    this.ruch(this.box, [[t, { opacity: 1, transform: 'none' }], [t + .35, { opacity: 0, transform: 'none' }]], 'po'); this.ruch(nap, [[t + .7, { opacity: 0 }], [t + 1.1, { opacity: 1 }]], 'po'); this.wjazd(tu, t + .95, 'po', { y: 8 }); [op.children[0], op.children[1], ...dane.children].forEach((x, i) => this.wjazd(x, t + .15 + i * .09, 'po', { x: -16, y: 0, d: .5 }));
    this.ruch(this.mz, [[t - .4, { transform: 'scale(1)' }, 'cubic-bezier(.4,0,.2,1)'], [t + 1.2, { transform: 'scale(1.3)' }, 'linear'], [t + 40, { transform: 'scale(1.75)' }]], 'po');
  }

  // jeden klawisz: bez decyzji bierze domyślną i idzie prosto do karty, a z karty wychodzi, gdy świat jest gotowy
  dalej() {
    if (!this.gra) return; if (this.faza === 'wstep' || this.faza === 'pytanie') { const t = ZWROT * 1000 + 600; for (const a of this.A) if (a.gr === 'wstep' && a.currentTime < t) a.currentTime = t; this.t0 = Math.min(this.t0, performance.now() - (ZWROT + .5) * 1000); if (this.faza === 'wstep') this.ruszaj(WOLNO); for (const x of [this.tab, this.pyt]) if (x) x.style.display = 'none'; this.zdecydowane(this.domyslny(), false); }
    if (this.faza === 'jazda') { for (const a of this.A) if (a.gr === 'po') a.currentTime = Math.max(a.currentTime || 0, this.tK * 1000); else if (a.gr === 'jazda') a.currentTime = Math.max(a.currentTime || 0, F * 1000); this.faza = 'karta'; this.koniecO = performance.now() + 1100; } else this.koniecO = performance.now();
    this.guz.style.visibility = 'hidden'; this.sprawdz();
  }
  sprawdz() { if (!this.gra) return; const t = this.koniecO - performance.now(); if (t === Infinity) return; clearTimeout(this.cz); if (t > 10) this.cz = setTimeout(() => this.sprawdz(), t + 5); else if (this.swiat && !this.oddane) this.koniec(); }
  async koniec() {
    const nr = this.nrGry; this.oddane = true; this.faza = 'koniec'; this.oddaj({ wybor: this.wybor }); await kl(); await kl(); this.gra = false; const a = this.e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 520, easing: 'ease-in', fill: 'both' }); await a.finished.catch(() => {}); if (nr === this.nrGry) this.sprzatnij(); a.cancel();
  }
}
