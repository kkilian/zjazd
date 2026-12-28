// Ujęcia realizatora na przełęcze, przez które jedzie cały peleton: wąż z góry, pociąg od przodu, agrafka, przez którą przetacza się grupa, ktoś, kto puścił koło.
// Metody dokładane do klasy Realizator (this = realizator); tu nie ma żadnego stanu.
import * as THREE from 'three';
const { sin, cos, tan, atan, atan2, hypot, min, max, abs, sign, exp, floor, PI } = Math, RAD = PI / 180;
const clamp = (v, a, b) => min(b, max(a, v)), mix = (a, b, t) => a + (b - a) * t, gladko = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, kat = a => atan2(sin(a), cos(a));
const fala = (t, z) => sin(t * 1.13 + z) * .5 + sin(t * 2.37 + z * 2.1) * .3 + sin(t * 4.1 + z * 3.7) * .2, teraz = () => globalThis.performance?.now() || 0;

// waga zdarzenia i po ilu sekundach bieżącego ujęcia wolno dla niego ciąć
export const WAGI_TLUMU = { gleba: [10, 1.6], ucieczka: [9, 2.6], atak: [8, 2.8], zwezenie: [8, 3.4], zlapani: [8, 3.4], odcieci: [7, 3.4], puscil: [6, 4], bomba: [6, 3.4], kontra: [6, 3.4], pociag: [5, 5.5], rampa: [5, 5.5], grupa: [5, 5], odpada: [5, 5], miejsce: [5, 5], doskok: [3, 6], zmiana: [2, 7] };
const CALA = new Set(['zwezenie', 'pociag', 'rampa', 'zlapani', 'zmiana', 'grupa']); // zdarzenia całej grupy gracza, nie jednego kolarza
const RODZAJE = { waz: 'heli', heliTlumu: 'heli', dziuraHeli: 'heli', pociag: 'moto', twarz: 'moto', tyTele: 'moto', puszcza: 'moto', ogon: 'moto', ucTlo: 'moto', agrafkaTlum: 'statyw', przelot: 'statyw', koła: 'statyw', tyStatyw: 'statyw', zKierownicy: 'rower', zSiodelka: 'rower' };

export const UJECIA_TLUMU = {
  // ---------- co się dzieje i o kim to jest ----------
  zdarzenieT(z) {
    const w = WAGI_TLUMU[z.co]; if (!w || z.co === 'miejsce' && z.komu !== 'gora') return; let kto = CALA.has(z.co) ? null : z.co === 'ucieczka' ? 'ucieczka' : z.co === 'odcieci' ? 'dziura' : typeof z.kto === 'number' ? 'k' + z.kto : Array.isArray(z.kto) ? z.kto[0] : z.kto; if (z.co === 'atak' && !kto) return;
    this.kolej = this.kolej.filter(k => k.co !== z.co); this.kolej.push({ co: z.co, kto, p: w[0], po: w[1], do: this.zeg + (w[0] > 6 ? 7 : 5) });
  },
  // bohater zdarzenia w tej chwili; ktoś bez nazwiska, kto puścił koło, szukany jest wśród jadących przed graczem
  bohater(z) {
    const g = this.gro, ty = this.znajdz('ty'); if (z.kto === 'dziura') { const d = this.dziura(); return d && g.jeden(d.tyl) || ty; } if (z.co === 'puscil' && !this.znajdz(z.kto)) { let n = -1, d0 = 90; for (let i = 0; i < g.m; i++) if (g.tl.stan?.[i] === 2) { const d = abs(g.S[i] - ty.s - 8); if (d < d0) { d0 = d; n = i; } } return n < 0 ? null : g.jeden(n); }
    return z.kto ? this.znajdz(z.kto) : g.gdzie(ty.s);
  },
  // największa przerwa w grupie w zasięgu wzroku gracza: między kim a kim
  dziura(s = this.znajdz('ty')?.s ?? 0) { const g = this.gro, o = g.ord; let n = null, d0 = 5; for (let i = 1; i < g.n; i++) { const a = g.S[o[i - 1]], b = g.S[o[i]]; if (b > s + 70) continue; if (a < s - 25) break; const d = (a - b) * (b >= s - .5 ? 1.4 : 1); if (d > d0 && d < 90) { d0 = d; n = { przod: o[i - 1], tyl: o[i], m: a - b }; } } return n; },
  nazwijT(k) { return k.zbior || k.tlum ? 'peleton' : k.id; },
  kiedyT(u) {
    if (!u || u.t >= u.dl) return this.tnijT(); if (this.k?.zbior) { const z = this.gro.zbior(this.k.id); if (!z || abs(z.cs - z.s) > 10 && u.t > 1.2) return this.tnijT(); } /* grupa się rozpadła albo zlała z inną */ const z = this.kolej.find(z => z.p >= 5 && z.do > this.zeg && u.t > (z.p > 7 && this.hist.length > 1 ? max(z.po, 3.4) : max(z.po, u.szer ? min(7, u.dl * .8) : 5.6)) && this.zeg - (this.zd ?? -99) > (z.p > 7 ? 5 : 9)); if (z) { this.zd = this.zeg; this.tnijT(); }
  },
  // lista scen z szansami: co i o kim
  sceny() {
    const g = this.gro, ty = this.znajdz('ty') || this.kogo[0], moja = g.gdzie(ty.s) || g.glowna, h = this.hist, zeg = this.zeg, od = (n, x = 99) => zeg - (this.byla[n] ?? -x); this.kolej = this.kolej.filter(k => k.do > zeg).sort((a, b) => b.p - a.p); this.powod = null;
    const nieba = s => { if (!this.Z.kor) return 1; let w = 0; for (let i = 0; i < 6; i++) w += this.Z.odkryte(s + i * 11) / 6; return gladko(.04, .42, w); }, H = nieba(ty.s), W = nieba(moja.s - min(60, (moja.s - moja.ogon) / 2)), L = [], d = (n, k, w, o) => { if (k && w > 0) L.push({ n, k, w, o }); };
    const uc = g.grupy[0].id !== moja.id && g.grupy[0].ile < 14 ? g.zbior(g.grupy[0].id) : null, daleko = uc ? uc.s - moja.czolo : 0, dl = moja.czolo - moja.ogon, zPrzodu = i => { const x = g.ord[(moja.g?.a || 0) + i]; return x === undefined ? null : x < g.m ? g.jeden(x) : g.L[x - g.m]; }, front = zPrzodu(floor(this.los() * min(5, moja.ile)));
    if (!h.length) { d('waz', moja, 9 * W, { dlugo: true }); d('pociag', moja, 1.5); d('heliTlumu', moja, .6 * H); return L; }
    while (this.kolej.length && !L.length) {
      const z = this.kolej.shift(), k = this.bohater(z); if (!k) continue; this.powod = z.co; const zb = k.zbior;
      if (z.co === 'zwezenie') { d('waz', k, 4 * W); d('pociag', k, 2.4); d('agrafkaTlum', k, 2.4); d('przelot', k, 1.4); }
      else if (z.co === 'pociag' || z.co === 'zmiana') { d('pociag', k, 5); d('twarz', front, 2); }
      else if (z.co === 'rampa') { d('agrafkaTlum', k, 3); d('twarz', front, 2.4); d('pociag', k, 2.4); d('koła', k, 1.2); }
      else if (z.co === 'ucieczka' || z.co === 'atak' || z.co === 'kontra') { d('pociag', k, 4); d('ucTlo', k, zb ? 2.4 : 0); d('puszcza', k, zb ? 0 : 2); d('heliTlumu', k, 1.6 * H); d('twarz', zb ? null : k, 1); }
      else if (z.co === 'puscil' || z.co === 'odpada' || z.co === 'bomba') { d('puszcza', k, 4); d('heliTlumu', k, 1.8 * H, { szerzej: 1 }); d('tyStatyw', k, 1.6); d('tyTele', k, 2); }
      else if (z.co === 'odcieci') { d('dziuraHeli', k, 5 * H); d('puszcza', k, 2); }
      else if (z.co === 'miejsce') { d('tyTele', k, 3); d('tyStatyw', k, 2.6); d('heliTlumu', k, 1.6 * H); } // 73 przesuwa się przez grupę
      else if (z.co === 'zlapani') { d('waz', k, 3 * W); d('pociag', k, 3); }
      else { d('heliTlumu', k, 2 * H); d('tyStatyw', k, 2); d('pociag', zb ? k : null, 2); }
    }
    const x = L.length ? .12 : 1, bezTy = max(0, zeg - (this.byl.ty ?? 0) - 18) / 14, T = x * (1 + bezTy * 2.2), kol = this.powod === null; // widz ma wiedzieć, gdzie jest 73
    d('waz', moja, x * W * (dl > 25 ? 1 : .5) * (od('waz') > 42 ? 4 : od('waz') > 24 ? 1 : 0)); d('pociag', moja, x * 6.6); d('agrafkaTlum', moja, x * (dl > 18 ? 4.6 : 2)); d('przelot', moja, x * 1.5); d('koła', moja, x * (od('koła') > 60 ? .7 : 0)); d('twarz', front, x * 3.2);
    d('heliTlumu', ty, T * 1.9 * H); d('tyTele', ty, T * 4.2); d('tyStatyw', ty, T * 2.4); d('zKierownicy', ty, T * (od('zKierownicy') > 70 ? .6 : 0)); d('zSiodelka', ty, T * (od('zSiodelka') > 70 ? .7 : 0));
    if (kol && uc && daleko > 22) { const c = od('ucieczka', 40) > 34 ? 1 : .15; d('pociag', uc, 3 * c); d('ucTlo', uc, 3.2 * c * (daleko < 260 ? 1 : .2)); d('heliTlumu', uc, 1.2 * c * nieba(uc.s)); }
    if (kol && dl > 45 && od('ogon') > 50) { const i = g.ord[(moja.g?.b || 1) - 1]; d('ogon', i < g.m ? g.jeden(i) : null, 1.7); } if (kol && od('dziura') > 45) { const q = this.dziura(); if (q && q.m > 7) d('dziuraHeli', q.tyl < g.m ? g.jeden(q.tyl) : ty, 2.4 * H); }
    return L;
  },

  // ---------- grupa bohatera ----------
  grupaT(k, dt) {
    const G = this.G ||= {}, u = dt ? 1 - exp(-dt * 1.1) : 1, d = (n, c) => { G[n] = dt && G[n] !== undefined ? G[n] + (c - G[n]) * u : c; }; if (k.zbior) { const dl = clamp(k.s - k.ogon, 0, 170), s = -min(dl, 110) / 2; d('ds', s); d('sr', s); d('of', k.off); d('l', min(14, dl / 2)); d('p', clamp(k.czolo - k.s, 0, 5)); d('t', -min(dl, 6)); d('dl', dl); return; }
    const g = this.gro.gdzie(k.s), p = g ? g.czolo - k.s : 0, t = g ? g.ogon - k.s : 0; d('ds', 0); d('sr', 0); d('of', k.off); d('l', 4); d('p', p < 7 ? max(0, p) : 0); d('t', max(-6, t)); d('dl', clamp(-t, 0, 60));
  },
  sWeza(F, ile = 1) { const G = this.G, n = 8, L = this._waz ||= []; L.length = 0; for (let i = 0; i <= n; i++) { const q = this.dr.punkt(max(1, F.ps - G.dl * ile * i / n), 0, {}); L.push(q); } return L; },
  // celuje w środek tego, co ma się zmieścić, i dobiera do tego szerokość kadru
  objemij(o, P, zapas = 1.2) {
    const g = atan2(P[0].pz - o.z, P[0].px - o.x); let a0 = 0, a1 = 0, b0 = 9, b1 = -9, d = 0; for (const p of P) { const x = p.px - o.x, z = p.pz - o.z, h = hypot(x, z), a = kat(atan2(z, x) - g), b = atan2(p.py + .9 - o.y, h); a0 = min(a0, a); a1 = max(a1, a); b0 = min(b0, b); b1 = max(b1, b); d += hypot(h, p.py - o.y) / P.length; }
    const a = g + (a0 + a1) / 2, b = (b0 + b1) / 2, f = max((b1 - b0) * 1.05 + 4 / d, ((a1 - a0) + 5 / d) / max(1, this.asp)) * zapas; o.cx = o.x + cos(a) * cos(b) * d; o.cy = o.y + sin(b) * d; o.cz = o.z + sin(a) * cos(b) * d; o.E = 2 * d * tan(min(1.3, f) / 2); o.roz = min(a1 - a0, (b1 - b0) * 1.78) / max(a1 - a0, (b1 - b0) * 1.78, 1e-3); return o;
  },
  naS(o, s, off, h) { const p = this.dr.punkt(clamp(s, 1, this.dr.n - 3), off, this.q2); o.cx = p.px; o.cy = p.py + h; o.cz = p.pz; },

  // ---------- katalog ----------
  katy() { return this.Z.kor ? [4, -4, 176, -176] : []; }, // w lesie kolarzy widać tylko w szparze nad drogą
  waz({ F }, { dlugo } = {}) { // cały peleton na serpentynie, z daleka i z góry
    const w = [], dl = this.ok(8, 11.5) + (dlugo ? 1.5 : 0), G = this.G; for (let i = 0; i < 14; i++) for (const [R, H] of [[95, 62], [135, 74], [120, 102], [175, 100], [72, 86]]) { const az = (i + this.los() * .5) / 14 * 2 * PI, om = (this.los() < .5 ? -1 : 1) * this.ok(.010, .022), z = this.ok(0, 9), o = { x: F.gx + cos(az) * R, z: F.gz + sin(az) * R, y: F.gy + H }; if (o.y < max(this.Z.wokol(o.x, o.z, 6), this.Z.korona(o.x, o.z, 6)) + 20) continue;
      const P = this.sWeza(F); this.objemij(o, P); let wid = 0; for (const p of P) if (this.Z.czysto(o.x, o.y, o.z, p.px, p.py + 1.2, p.pz, 1.5)) wid++; if (wid < 4) continue; w.push({ b: wid / 9 * (.45 + o.roz) * this.wSloncu(az), u: { id: 'heli-waz', rodzaj: 'heli', dl, w: 1.9, drg: .05, fmin: 5, fmax: 50, near: 5, luz: 14, heli: true, wf: 1.6, szer: true, naCel: 'waz', bonus: .7 + .5 * o.roz, prog: .34, tresc: (q, f, t) => min(1, this.gro.wKadrze(q, f, this.asp, t, this.Z, 5) / (this.gro.k * .55)), poza: (t, F, q) => { const u = az + om * t; q.x = F.hx + cos(u) * R + fala(t * .15, z); q.z = F.hz + sin(u) * R; q.y = F.hy + H - t * .7; this.objemij(q, this.sWeza(F, mix(1, .5, gladko(dl * .3, dl, t))), mix(1.34, 1.1, gladko(0, dl * .6, t))); } } }); }
    return w.sort((a, b) => b.b - a.b).slice(0, 6).map(x => x.u);
  },
  heliTlumu({ F, k }, { szerzej = 0 } = {}) { // bliżej: jeden kolarz i ci, którzy są wokół niego
    const w = [], e = k.zbior ? 15 : szerzej ? 13 : 11, e1 = k.zbior ? 11 : szerzej ? 10 : 7; for (const a of [...this.katy(), 22, -22, 55, -55, 95, -95, 150, -150]) for (const [R, H] of abs(a) < 5 || abs(a) > 170 ? [[16, 42], [26, 50], [40, 54]] : [[42, 40], [58, 46], [34, 48], [64, 34]]) { const az = F.th + a * RAD, om = abs(a) < 5 || abs(a) > 170 ? 0 : (this.los() < .5 ? -1 : 1) * this.ok(.012, .03), z = this.ok(0, 9), dl = this.ok(7, 10.5); w.push({ id: 'heli-tlum', rodzaj: 'heli', dl, w: 2.3, drg: .06, fmin: 6, fmax: 40, near: 3, luz: 10, heli: true, bonus: this.wSloncu(az) * (H > 47 ? .85 : 1), poza: (t, F, o) => { const u = az + om * t; o.x = F.hx + cos(u) * R + fala(t * .2, z) * .7; o.z = F.hz + sin(u) * R + fala(t * .23, z + 3) * .7; o.y = F.hy + H - t * .4; if (k.zbior) this.naS(o, F.ps - 6, F.off, .8); else this.naCel(o, F, 0, .8); o.E = mix(e, e1, gladko(.6, 7, t)); }, naCel: !!k.zbior }); } return this.tasuj(w);
  },
  dziuraHeli({ F, k }) { // przerwa: kto został i kto odjechał
    const d = this.dziura(k.s + 1); if (!d) return []; const w = [], g = this.gro; for (const a of [...this.katy(), 35, -35, 70, -70, 110, -110]) for (const [R, H] of [[44, 44], [62, 50], [30, 56]]) { const az = F.th + a * RAD, om = (this.los() < .5 ? -1 : 1) * this.ok(.01, .02), i = d.przod; w.push({ id: 'heli-dziura', rodzaj: 'heli', dl: this.ok(7, 9), w: 2, drg: .06, fmin: 6, fmax: 44, near: 3, luz: 10, heli: true, bonus: this.wSloncu(az), poza: (t, F, o) => { const u = az + om * t; o.x = F.hx + cos(u) * R; o.z = F.hz + sin(u) * R; o.y = F.hy + H; const s1 = min(F.s + 75, F === this.Fe ? g.S[i] + (g.wsp?.[i] || F.v) * t : g.S[i]); this.objemij(o, [F.s - 8, F.s, (F.s + s1) / 2, s1, s1 + 9].map(s => this.dr.punkt(clamp(s, 1, this.dr.n - 3), 0, {})), 1.12); } }); } return this.tasuj(w);
  },
  pociag({ F, k }) { // motocykl przed czołem, długi obiektyw, w kadrze cała szerokość drogi
    const e = clamp(F.hw * 1.12 + .35, 2.9, 4.2) * (k.zbior ? 1 : .86), D = this.ok(14, 22), nad = this.ok(-2.5, 3), h = this.ok(1.65, 2.5), z = this.ok(0, 9), dl = this.ok(8.5, 15); return [.5, -.5, 1.4, -1.4].flatMap(b => [[D, h], [D * .68, h * .9]].map(([D, h]) => ({ id: 'moto-czolo', rodzaj: 'moto', dl, w: 4.4, drg: 1, fmin: 5, fmax: 30, near: .5, naCel: true, bonus: D > 13 ? 1.05 : 1, tresc: (o, f, t) => min(1, this.gro.wKadrze(o, f, this.asp, t) / min(6, k.ile || 3)), poza: (t, F, o) => { this.naDrodze(o, F.ps + D + nad * gladko(0, 12, t), clamp(b + fala(t * .5, z) * .2, -F.hw + .5, F.hw - .5), h + .08 * fala(t * .7, z)); this.naS(o, F.ps - 1.6, F.off * .45, .98); o.E = e * (1.05 - .15 * gladko(1, 10, t)); } })));
  },
  twarz({ F }) { // jeden z tych, którzy pracują na czele: widać, ile to kosztuje
    const D = this.ok(10, 15), e = this.ok(1.75, 2.2), z = this.ok(0, 9), dl = this.ok(5.5, 9); return [.7, -.7, 1.6, -1.6].flatMap(b => [1.45, 1.95].map(h => ({ id: 'moto-twarz', rodzaj: 'moto', dl, w: 5, drg: 1, fmin: 5, fmax: 26, near: .5, poza: (t, F, o) => { this.naDrodze(o, F.ps + D, clamp(b + fala(t * .5, z) * .2, -F.hw + .5, F.hw - .5), h + .06 * fala(t * .7, z)); this.naCel(o, F, 0, 1.22); o.E = e * (1 - .08 * gladko(1, 7, t)); } })));
  },
  tyTele({ F, k }) { // motocykl przed peletonem szuka obiektywem jednego kolarza w środku
    const g = this.gro.gdzie(k.s), p = g ? g.czolo - k.s : 0; if (p > 62) return []; const w = []; for (const D of [8, 13, 19]) for (const h of [2.3, 3]) for (const b of [0, 1.3, -1.3, 2.1, -2.1]) { const z = this.ok(0, 9), E = max(3.4, (p + D) * .085); w.push({ id: 'moto-tele', rodzaj: 'moto', dl: this.ok(6, 9), w: 4, drg: .9, fmin: 4.6, fmax: 26, near: .5, bonus: p < 5 ? .8 : 1.1, poza: (t, F, o) => { this.naDrodze(o, F.s + p + D, clamp(b + fala(t * .5, z) * .2, -F.hw + .4, F.hw - .4), h + .06 * fala(t * .7, z)); this.naCel(o, F, 0, 1.12); o.E = E * (1.12 - .16 * gladko(.5, 6, t)); } }); } return this.tasuj(w);
  },
  puszcza({ F, k }) { // zza pleców tego, kto nie utrzymał: on zostaje w kadrze, koło przed nim odjeżdża
    const z = this.ok(0, 9), dl = this.ok(6.5, 9); return [[5, 0], [5.6, 1.1], [5.6, -1.1], [6.6, .7], [6.6, -.7], [7.6, 1.6], [7.6, -1.6]].flatMap(([D, b]) => [2, 2.6].map(h => ({ id: 'moto-puszcza', rodzaj: 'moto', dl, w: 4.6, drg: .9, fmin: 14, fmax: 44, near: .2, poza: (t, F, o) => { this.naDrodze(o, F.s - D + .8 * gladko(0, 6, t), clamp(F.off * .5 + b, -F.hw + .4, F.hw - .4), h + .06 * fala(t * .6, z)); this.naCel(o, F, 0, 1); this.dalej(o, F.s + 8 + t * 1.4, 1, .3); o.E = 3.5; } })));
  },
  ogon({ F }) { // ostatni w grupie, przed nim cały sznur
    const z = this.ok(0, 9), dl = this.ok(6.5, 9.5); return [0, 1, -1].flatMap(b => [[7, 2.1], [9, 2.7]].map(([D, h]) => ({ id: 'moto-ogon', rodzaj: 'moto', dl, w: 4.4, drg: .9, fmin: 14, fmax: 40, near: .2, tresc: (o, f, t) => min(1, this.gro.wKadrze(o, f, this.asp, t) / 6), poza: (t, F, o) => { this.naDrodze(o, F.s - D, clamp(b, -F.hw + .5, F.hw - .5), h + .06 * fala(t * .6, z)); this.naCel(o, F, 0, .95); this.dalej(o, F.s + 13, .9, .38); o.E = 4; } })));
  },
  ucTlo({ F, k }) { // uciekający z przodu, a w głębi ci, którzy ich gonią
    const g = this.gro, nast = g.grupy.find(o => o.s < k.ogon - 8); if (!nast) return []; const i = g.ord[nast.a], w = [], z = this.ok(0, 9), sG = (t, F) => F === this.Fe ? g.S[i] + (g.wsp?.[i] || F.v) * t : g.S[i], p = {}, widac = (o, f, t) => { const s = sG(t, this.Fe); let n = 0; for (const d of [0, 7]) { this.dr.punkt(max(1, s - d), 0, p); const a = atan2(o.cz - o.z, o.cx - o.x), b = atan2(o.cy - o.y, hypot(o.cx - o.x, o.cz - o.z)), tv = tan(f / 2); if (abs(tan(kat(atan2(p.pz - o.z, p.px - o.x) - a))) < tv * this.asp && abs(tan(atan2(p.py + 1 - o.y, hypot(p.px - o.x, p.pz - o.z)) - b)) < tv && this.Z.czysto(o.x, o.y, o.z, p.px, p.py + 1.2, p.pz, 2)) n += .5; } return .15 + .85 * n; };
    for (const D of [10, 17, 26]) for (const h of [2, 3]) for (const b of [0, 1.6, -1.6]) w.push({ id: 'moto-ucieczka', rodzaj: 'moto', dl: this.ok(7, 11), w: 4, drg: .9, fmin: 5, fmax: 34, near: .5, naCel: true, tresc: widac, bonus: 1.1, poza: (t, F, o) => { this.naDrodze(o, F.ps + D, clamp(b + fala(t * .5, z) * .2, -F.hw + .4, F.hw - .4), h); this.naS(o, F.ps - 2, F.off * .5, 1.15); o.E = 4.2; } });
    for (let j = 0; j < 12; j++) for (const [R, H] of [[80, 46], [120, 62], [160, 84]]) { const az = j / 12 * 2 * PI, om = (this.los() < .5 ? -1 : 1) * this.ok(.01, .018), o = { x: F.gx + cos(az) * R, z: F.gz + sin(az) * R, y: F.gy + H }; if (o.y < max(this.Z.wokol(o.x, o.z, 6), this.Z.korona(o.x, o.z, 6)) + 16) continue; w.push({ id: 'heli-ucieczka', rodzaj: 'heli', dl: this.ok(8, 11), w: 1.9, drg: .05, fmin: 5, fmax: 46, near: 5, luz: 12, heli: true, szer: true, naCel: 'waz', bonus: this.wSloncu(az), tresc: widac, poza: (t, F, q) => { const u = az + om * t, s = max(1, sG(t, F)); q.x = F.hx + cos(u) * R; q.z = F.hz + sin(u) * R; q.y = F.hy + H; this.objemij(q, [F.ps + 6, F.ps, s, max(1, s - 25), (s + F.ps) / 2].map(s => this.dr.punkt(s, 0, {})), 1.12); } }); }
    return w.sort((a, b) => (b.rodzaj === 'moto') - (a.rodzaj === 'moto')).slice(0, 26);
  },
  // Agrafka, przez którą przetacza się cała grupa. Kamera stoi przy krawędzi, prowadzi kilka metrów i wraca do następnych; nie goni nikogo do końca.
  agrafkaTlum({ F, k, tor }) {
    const v = max(2.5, F.v), A = this.dr.agrafki.filter(a => a > k.ogon + 24 && tor.kiedy(a) < 4.6), w = []; for (const a of A) { const tA = tor.kiedy(a), kon = (a - k.ogon) / v, dl = clamp(min(kon, tA + this.ok(7, 11)), 5.5, 13), st = sign(this.dr.wez(a, this.q).k) || 1; if (a === this.byla.agrafka) continue;
      for (const [ds, o] of [[0, 1.3], [0, 2.4], [6, 1.7], [-6, 1.7], [11, 2], [-11, 2.2], [0, 4.2], [16, 3]]) for (const [zn, h] of [[-1, 1.5], [-1, 2.5], [1, 1.7], [1, 2.8]]) { const q = this.dr.punkt(a + ds, zn * st * (this.dr.wez(a + ds, this.q).hw + o), {}), x = q.px, z = q.pz, gr = this.Z.wokol(x, z, .4), y = max(gr, q.py - .8) + h; if (gr > q.py + 3 || y > q.py + 5 || this.naInnej(x, z, a)) continue; w.push(this.strumien('statyw-agrafka', x, y, z, dl, a + (ds > 4 ? 4 : 0), tA, { agrafka: a, bonus: 1.15 * this.tablice(x, z) * (o < 3 ? 1.1 : 1) })); } }
    return this.tasuj(w);
  },
  przelot({ F, tor }) { // przy prostej, tuż obok kół
    const w = [], tA = this.ok(1.6, 2.6), s = tor.daj(tA, {}).s; for (const st of [1, -1]) for (const [ds, o, h] of [[0, .9, 1.35], [5, 1.5, 1.6], [10, 2.3, 2], [-4, 1.1, 1.2]]) { const q = this.dr.punkt(s + ds, st * (this.dr.wez(s + ds, this.q).hw + o), {}), y = max(this.Z.wokol(q.px, q.pz, .4), q.py - .5) + h; if (y > q.py + 3.6) continue; w.push(this.strumien('statyw-przelot', q.px, y, q.pz, this.ok(6.5, 9.5), s + ds - 5, tA, { bonus: this.tablice(q.px, q.pz) })); } return this.tasuj(w);
  },
  'koła'({ F, tor }) { const w = [], tA = this.ok(1.4, 2), s = tor.daj(tA, {}).s; for (const st of [1, -1]) for (const ds of [0, 6]) { const q = this.dr.punkt(s + ds, st * (this.dr.wez(s + ds, this.q).hw + .25), {}); w.push(this.strumien('nisko-kola', q.px, q.py + .34, q.pz, this.ok(4.5, 6), s + ds - 5, tA, { E: 2.5, hc: .62, luz: .15 })); } return w; },
  // kadr, przez który płyną kolarze: najpierw czeka na czoło, potem prowadzi po kilka metrów
  strumien(id, x, y, z, dl, s0, tA, { E = 4.1, hc = .95, ...o } = {}) { const zi = this.ok(0, 9); return { id, rodzaj: 'statyw', dl, w: 3, wf: 2, drg: .16, fmin: 6, fmax: 54, near: .1, stoi: true, strumien: true, naCel: true, luz: .4, tresc: (q, f, t) => t < tA - .3 ? 1 : min(1, this.gro.wKadrze(q, f, this.asp, t) / 4), poza: (t, F, q) => { q.x = x; q.y = y; q.z = z; this.naS(q, min(F.ps, s0 - 9 + 5.5 * gladko(0, 1, t / dl) + 1.7 * sin(t * .9 + zi)), 0, hc); q.E = E * mix(1.16, 1, gladko(0, 4, t)); }, ...o }; },
  tyStatyw({ F, k, tor }) { // ze statywu wybiera jednego z tłumu i odprowadza
    const w = []; for (const t0 of [2.2, 3.6]) { const s = tor.daj(t0, {}).s; for (const st of [1, -1]) for (const [ds, o, h] of [[0, 2, 2.3], [6, 3, 3], [0, 4.5, 3.8], [12, 2, 2.6]]) { const hw = this.dr.wez(s + ds, this.q).hw, q = this.dr.punkt(s + ds, st * (hw + o), {}), gr = this.Z.wokol(q.px, q.pz, .4), y = max(gr, q.py - .8) + h; if (y > q.py + 6 || this.naInnej(q.px, q.pz, s)) continue; w.push(this.stoi('statyw-73', 'statyw', q.px, y, q.pz, t0 + this.ok(2.6, 4), { E: 3.9, gl: 0, bonus: this.tablice(q.px, q.pz) * (st * F.off > 0 ? 1.15 : 1) })); } } return this.tasuj(w);
  },
  zKierownicy() { return [{ id: 'rower-przod', rodzaj: 'rower', dl: this.ok(3.8, 5), w: 14, drg: 1.2, fmin: 40, fmax: 66, near: .05, rower: true, poza: (t, F, o) => this.zRoweru(o, F, .92, 1.1, 10, .9, 7) }]; },
  zSiodelka() { return [{ id: 'rower-tyl', rodzaj: 'rower', dl: this.ok(3.8, 5), w: 14, drg: 1.2, fmin: 40, fmax: 64, near: .05, rower: true, poza: (t, F, o) => this.zRoweru(o, F, -.9, .85, -8, .8, 5.4) }]; },

  // ---------- próba i cięcie ----------
  // słupy dymu z rac (`kib.race`: środek podstawy, promień, wysokość): czy linia obiektyw-cel przez któryś przechodzi
  wDymie(ox, oy, oz, cx, cy, cz) { const dx = cx - ox, dz = cz - oz, l2 = dx * dx + dz * dz || 1; for (const k of this.kib?.race || []) { const w = clamp(((k.x - ox) * dx + (k.z - oz) * dz) / l2, 0, 1); if (hypot(ox + dx * w - k.x, oz + dz * w - k.z) < k.r && oy + (cy - oy) * w < k.y + k.h) return true; } return false; },
  ocenT(u, C) {
    const Z = this.Z, S = this.stat, g = this.gro, L = this.Lb, F = this.Fe, dl = u.dl, n = clamp(Math.ceil(dl / .75) + 1, 8, 16), mn = u.stoi || u.rower || this.limit < 99 ? 99 : 4.6, pomin = C.k.zbior ? -1 : g.ktory(C.k); let i = 0, t = 0, wid = 0, tr = 0, nt = 0, slepy = 0, zle = null, a0 = 0, b0 = 0, t0 = 0, dym = 0, pt = null; const race = this.kib?.race?.length > 0, ilu = u.heli ? min(4, g.gdzie(C.k.s)?.ile ?? 4) : 0; S.prob++;
    for (; i < n; i++) {
      t = dl * i / (n - 1); const o = this.chwila(u, C, t); if (o.zle) { zle = o.zle; break; } const dx = o.cx - o.x, dy = o.cy - o.y, dz = o.cz - o.z, d = hypot(dx, dy, dz), f = clamp(2 * atan(o.E / 2 / d), u.fmin * RAD, u.fmax * RAD);
      if (!u.rower && o.y < (u.heli ? max(Z.wokol(o.x, o.z, 5), Z.korona(o.x, o.z, 5) + 1) : Z.wokol(o.x, o.z, .3)) + (u.luz ?? .55)) { zle = 'ziemia'; break; } if (!u.heli) { if (g.blisko(o.x, o.y, o.z, t, pomin) < (u.rower ? .6 : u.stoi ? .8 : 1.45)) { zle = 'kolarz'; break; } if (u.rower) { wid++; continue; } if (Z.wDrzewie(o.x, o.y, o.z)) { zle = 'drzewo'; break; } if (this.wPlotku(o, F.s)) { zle = 'barierka'; break; } if (Z.blisko(L, o.x, o.y, o.z, u.stoi ? 1 : .8)) { zle = 'ludzie'; break; } }
      const a = atan2(dz, dx), b = atan2(dy, hypot(dx, dz)); if (i && hypot(kat(a - a0), b - b0) / (t - t0) / (f * 1.78) > (u.strumien ? 2.2 : u.stoi ? 1.3 : .75)) { zle = 'szarpie'; break; } a0 = a; b0 = b; t0 = t;
      if (race) { const p = [o.x, o.y, o.z, u.naCel ? o.cx : F.x, u.naCel ? o.cy : F.y + 1.3, u.naCel ? o.cz : F.z], m = pt ? 4 : 1; for (let j = 1; j <= m; j++) { const q = pt ? p.map((v, i) => pt[i] + (v - pt[i]) * j / m) : p; dym = this.wDymie(...q) ? dym + dl / (n - 1) / m : 0; if (dym > (i ? .5 : 0)) { zle = 'dym'; break; } } pt = p; if (zle) break; } // przez dym najwyżej pół sekundy
      let w = 0; if (u.naCel === 'waz') w = 1; else if (u.naCel) w = Z.czysto(o.x, o.y, o.z, o.cx, o.cy, o.cz, 1.6) && Z.ludzie(L, o.x, o.y, o.z, o.cx, o.cy, o.cz) ? 1 : 0; else for (const h of [1.4, .9]) if (Z.czysto(o.x, o.y, o.z, F.x, F.y + h, F.z) && (u.heli || Z.ludzie(L, o.x, o.y, o.z, F.x, F.y + h, F.z))) w += u.heli || !g.zaslania(o.x, o.y, o.z, F.x, F.y + h, F.z, t, pomin) ? .5 : .1;
      if (!u.heli && !u.stoi && Z.naPierwszym(L, o, a, f * .89)) w *= .4; if (u.tresc && (i % 3 === 0 || i === n - 1)) { const q = u.tresc(o, f, t); tr += q; nt++; if (q < (u.prog ?? .12)) w = 0; } if (u.heli && !g.widacZGory(o, f, this.asp, t, Z, u.naCel === 'waz' ? min(6, ilu + 2) : ilu, .55)) w = 0; slepy = w < .5 ? slepy + dl / (n - 1) : 0; if (slepy && (!i && !u.stoi || t > mn || slepy > (u.stoi ? 1.6 : .8))) { zle = 'zaslona'; break; } wid += w;
    }
    if (zle) { if (t < mn) { S.odrz[zle] = (S.odrz[zle] || 0) + 1; S.lista?.push(`${this.zeg.toFixed(1)} ${u.id} ${zle} ${t.toFixed(1)}`); return 0; } u.dl = max(mn - .4, t - dl / (n - 1)); S.skr = (S.skr || 0) + 1; } if (u.rower) return .9;
    wid /= i; if (wid < (u.stoi ? .6 : .72)) { S.odrz.zaslona = (S.odrz.zaslona || 0) + 1; S.lista?.push(`${this.zeg.toFixed(1)} ${u.id} słabo ${wid.toFixed(2)}`); return 0; } return wid * (nt ? .25 + .75 * tr / nt : 1) * (zle ? .8 + .02 * min(10, u.dl) : 1);
  },
  awaryjneT() { return { id: 'moto-ogon', rodzaj: 'moto', n: 'ogon', dl: 4.5, w: 4.4, drg: .9, fmin: 14, fmax: 44, near: .2, poza: (t, F, o) => { this.naDrodze(o, F.s - 8, clamp(F.off * .5, -F.hw + .5, F.hw - .5), 2.7); this.naCel(o, F, 0, .95); o.E = 4; } }; }, // nic nie przeszło: motocykl z tyłu, nigdy korony drzew
  tnijT(k0 = null, plan = null) {
    const t0 = teraz(), g = this.gro, h = this.hist, ost = h[h.length - 1], prz = h[h.length - 2], pam = new Map(), L = plan ? plan.map(([n, w]) => ({ n, w, k: k0 })) : this.sceny(); g.siadz(); g.przewidz(0, this.skad || null, 1e9, 1e9);
    const C = k => { let c = pam.get(k.id); if (c) { this.G = { ...c.G }; return c; } this.G = null; this.grupa(k); const tor = this.torDla?.(k) || this.nowyTor(k.zbior || k.stan >= 2 ? k : { s: k.s, off: k.off, v: abs((g.gdzie(k.s)?.v ?? k.v) - k.v) < .8 ? g.gdzie(k.s).v : k.v }), F = this.opisz(tor.daj(0, this.F)), pt = [0, 4, 9, 14].map(t => this.dr.punkt(tor.daj(t, {}).s, 0, {})); pam.set(k.id, c = { k, tor, F: { ...F }, G: { ...this.G }, L: this.kib?.L?.filter(p => pt.some(q => (p.x - q.px) ** 2 + (p.z - q.pz) ** 2 < 3600)) }); return c; };
    for (const x of L) x.r = x.w * (plan ? 1 : (ost?.n === x.n ? x.n === 'pociag' && ost.kto !== x.k.id ? .4 : .05 : 1) * (prz?.n === x.n ? .5 : 1) * (ost?.rodzaj === RODZAJE[x.n] ? RODZAJE[x.n] === 'heli' ? .3 : .6 : 1)) * this.ok(.45, 1); L.sort((a, b) => b.r - a.r);
    let naj = null, jn = 0, cn = null; for (const { n, k, o } of L) { const c = C(k); this.Lb = c.L; if (!this[n]) continue; let lep = null, jl = 0; for (const u of (UJECIA_TLUMU[n] ? this[n](c, o) : this.kandydaci(n, c)).slice(0, 26)) { u.dl = min(u.dl, this.limit); let j = this.ocenT(u, c); if (!j) continue; j *= (u.bonus || 1) * this.ciag(u, c); if (j > jl) { jl = j; lep = u; } if (j > .98) break; } if (lep) { lep.n = n; if (jl > jn) { jn = jl; naj = lep; cn = c; } if (jl > .5) break; } if (teraz() - t0 > 14 && jn > .3) break; }
    if (!naj) { this.stat.zapas++; cn = C(k0 || this.znajdz('ty') || g.glowna); naj = this.awaryjneT(cn); } C(cn.k); this.Lb = cn.L; this.k = cn.k; const by = this.byla; by[naj.n] = this.zeg; if (cn.k.id === 'ty') this.byl.ty = this.zeg + naj.dl; else if (cn.k.zbior && cn.k !== g.gdzie(this.znajdz('ty')?.s ?? 0)) by.ucieczka = this.zeg; if (naj.n === 'dziuraHeli') by.dziura = this.zeg; this.wejdz(naj, cn); const ms = teraz() - t0; this.stat.ms += ms; this.stat.msMax = max(this.stat.msMax, ms);
  },

  // ---------- koniec aktu: helikopter odjeżdża ----------
  // Zaczyna w tym, co akurat widać (siodło albo ujęcie), odchodzi do tyłu i w górę. W kadrze zostaje najgęstsza część grupy w pobliżu, która odjeżdża drogą przed siebie. Po `dl` płynie dalej, więc można na nim wejść w przewijanie.
  pozegnanie(dt, wys = this.zrodlo.wys, bike = this.zrodlo.bike, kam = this.zrodlo.kam) {
    let X = this.poz_; dt = min(dt, .1); this.dtk = dt; this.zeg += dt; if (!X) this.skok = true; if (wys) this.stany(wys, bike); if (!X) { this.szczelina(false); this.u = null; X = this.poz_ = this.odlot(bike, kam); } const g = 1 - exp(-dt * 2.4), s1 = this.srodek(X, bike); X.s += X.v * dt + (s1 - X.s - X.v * dt) * g; X.t += dt; kam.fov = this.kadrOdlotu(X, X.t, X.s, kam.position, kam.quaternion); kam.near = mix(.06, 2, gladko(.1, .6, X.t / X.dl)); kam.updateProjectionMatrix(); kam.updateMatrixWorld?.(); this.cel.copy(X.cel); return { t: X.t, dl: X.dl, koniec: X.t >= X.dl };
  },
  // miejsce, kierunek i szkło w chwili t, gdy grupa jest w s; tym samym liczy gra i próba
  kadrOdlotu(X, t, s, P, Q) {
    const u = t / X.dl, w = u < 1 ? u * u * (1.7 - .7 * u) : 1 + (u - 1) * 1.3, kon = this.dr.n - 3; if (X.nisko) return this.kadrNisko(X, t, s, P, Q); this.torLotu(X, min(w, 1), P); if (w > 1) P.addScaledVector(X.kon, (w - 1) * .3); const zap = mix(.6, 9, gladko(0, .4, u)); P.y = max(P.y, this.Z.gora(P.x, P.z) + zap); P.y += max(0, this.Z.korona(P.x, P.z, 3) + zap - P.y) * gladko(.1, .4, u);
    let q = this.dr.punkt(clamp(s, 1, kon), 0, this.q2); X.cel.set(q.px, q.py + 1, q.pz); q = this.dr.punkt(clamp(s + 22 * gladko(.6, 1.5, u), 1, kon), 0, this.q2); nA.set(q.px, q.py + 1, q.pz); nQ.setFromRotationMatrix(nM.lookAt(P, nA, nO)); Q.copy(X.q).slerp(nQ, gladko(0, .34, u));
    return mix(X.fov, X.f1 * mix(1, 1.18, gladko(.7, 1.6, u)), gladko(.12, .8, u)); // szkło domyka się raz, bez pompowania
  },
  // pod koronami: kamera wznosi się nad głowy i jedzie drogą za grupą, która powoli jej ucieka
  kadrNisko(X, t, s, P, Q) {
    const u = t / X.dl, kon = this.dr.n - 3, g = gladko(0, .75, u), sK = clamp(max(X.s0 + X.v * t * .25 * g, s - 15 - 5 * u - (1 - g) * (s - 15 - X.s0)), 1, kon); let q = this.dr.punkt(sK, X.o0 * (1 - g), this.q2); P.set(q.px, q.py, q.pz); if (t < .001) P.copy(X.a); else { const h = X.a.y - X.y0; P.y = q.py + h + (X.nisko - h) * gladko(0, .5, u) + .5 * max(0, u - .5); P.x += (X.a.x - X.x1) * (1 - g); P.z += (X.a.z - X.z1) * (1 - g); }
    q = this.dr.punkt(clamp(s, 1, kon), 0, this.q2); X.cel.set(q.px, q.py + 1, q.pz); q = this.dr.punkt(clamp(max(s, sK + 12) + 3, 1, kon), 0, this.q2); nA.set(q.px, q.py + 1, q.pz); nQ.setFromRotationMatrix(nM.lookAt(P, nA, nO)); Q.copy(X.q).slerp(nQ, gladko(0, .4, u)); return mix(X.fov, 52, gladko(.1, .9, u));
  },
  // próba: ilu kolarzy naprawdę widać w kolejnych chwilach odjazdu; najgorsza chwila waży najwięcej
  probaOdlotu(X) {
    const g = this.gro, kon = this.dr.n - 18, P = nC, Q = nQ2, c = this.zrodlo.kam?.aspect || 1.78, L = X.bl; let suma = 0, dno = 9; if (!L?.length) return 0;
    for (const t of [.35, .8, 1.3, 1.9, 2.6, 3.4]) { const f = tan(this.kadrOdlotu(X, t, X.s + X.v * t, P, Q) * RAD / 2) * .93; nQ3.copy(Q).conjugate(); let n = 0, m = 0; if (!this.Z.wDrzewie(P.x, P.y, P.z)) for (const i of L) { const s = g.S[i] + g.V[i] * t; if (s > kon) continue; const q = this.dr.punkt(max(1, s), g.O[i], this.q2); nB.set(q.px, q.py + 1.1, q.pz).sub(P).applyQuaternion(nQ3); if (nB.z > -1 || abs(nB.y) > -nB.z * f || abs(nB.x) > -nB.z * f * c) continue; m++; if (this.Z.czysto(P.x, P.y, P.z, q.px, q.py + 1.2, q.pz, .8)) n++; } const o = min(1, n / 5) * min(1, n / max(1, m) / .7); suma += o; dno = min(dno, o); }
    let lisc = 0; if (this.Z.kor) for (let t = .15; t < 2.6; t += .12) { this.kadrOdlotu(X, t, X.s + X.v * t, P, Q); if (this.Z.wDrzewie(P.x, P.y, P.z) || this.Z.wDrzewie(P.x + 1, P.y, P.z + 1) || this.Z.wDrzewie(P.x - 1, P.y, P.z - 1)) lisc++; }
    return suma / 6 + dno - min(1.2, lisc * .3);
  },
  // kogo pokazać: 45 m drogi, na których w pobliżu gracza jedzie najwięcej ludzi; potem kamera trzyma się właśnie ich
  wybierz(b) {
    const g = this.gromadny && this.gro.tl ? this.gro : null; if (!g) return [null]; const kon = this.dr.n - 20, L = g.ord.filter(i => g.S[i] > b.s - 70 && g.S[i] < min(kon, b.s + 210)), W = []; for (let a = 0, e = 0; a < L.length; a++) { e = max(e, a); while (e + 1 < L.length && g.S[L[a]] - g.S[L[e + 1]] < 45) e++; const sr = (g.S[L[a]] + g.S[L[e]]) / 2; W.push({ I: L.slice(a, e + 1), sr, j: min(e - a + 1, 45) / (1 + abs(sr - b.s) / 90) }); }
    W.sort((x, y) => y.j - x.j); const wyn = []; for (const w of W) if (wyn.length < 3 && wyn.every(x => abs(x.sr - w.sr) > 28)) wyn.push(w); const tu = L.filter(i => abs(g.S[i] - b.s) < 32); const ja = this.ktoTy(); if (tu.length > 1) wyn.push({ I: tu }); if (ja >= 0) wyn.push({ I: [ja] }); /* zawsze zostaje 73 i ci, którzy jadą obok */ return wyn.length ? wyn.map(w => w.I) : [null];
  },
  ktoTy() { const g = this.gro, k = g.L.findIndex(r => r.id === 'ty' || r.gracz); return k < 0 ? -1 : g.m + k; },
  srodek(X, b) { const g = this.gro, kon = this.dr.n - 18; if (!X.I) return b.s; let s = 0, n = 0; for (const i of X.I) if (g.S[i] > 0 && g.S[i] < kon) { s += g.S[i]; n++; } return n ? s / n : X.s; },
  torLotu(X, w, P) { const v = 1 - w, a = v * v * v, b = 3 * v * v * w, c = 3 * v * w * w, d = w * w * w; return P.set(a * X.a.x + b * X.b.x + c * X.c.x + d * X.d.x, a * X.a.y + b * X.b.y + c * X.c.y + d * X.d.y, a * X.a.z + b * X.b.z + c * X.c.z + d * X.d.z); },
  odlot(b, kam) { let naj = null; for (const I of this.wybierz(b)) for (const X of this.odlotZa(I, b, kam)) { X.j = X.j * .12 + this.probaOdlotu(X) * 2 + (I ? min(.8, I.length / 25) : 0) - abs(X.s - b.s) / 400; if (!naj || X.j > naj.j) naj = X; } return naj; },
  odlotZa(I, b, kam) {
    const V = () => new THREE.Vector3(), X = { t: 0, dl: 3, a: kam.position.clone(), q: kam.quaternion.clone(), fov: kam.fov, cel: V(), b: V(), c: V(), d: V(), kon: V(), I, s: b.s, v: max(2, b.v), E: 30 }, Z = this.Z, T = V(); X.s = this.srodek(X, b); if (X.I) { X.v = X.I.reduce((a, i) => a + this.gro.V[i], 0) / X.I.length; X.E = clamp((this.gro.S[X.I[0]] - this.gro.S[X.I[X.I.length - 1]]) * .7 + 16, 24, 46); }
    const pt = s => { const q = this.dr.punkt(clamp(s, 1, this.dr.n - 3), 0, {}); return { x: q.px, y: q.py, z: q.pz, th: q.th }; }, k3 = X.s + X.v * 3, c1 = pt(k3), wid = [[pt(k3 + 14), 1.5], [c1, 1.5], [pt(k3 - 14), 1.2], [pt(X.s + X.v * 1.5), 1], [pt(k3 + 60), .6]], f = nA.set(0, 0, -1).applyQuaternion(X.q), a0 = atan2(f.z, f.x), W = [];
    if (X.I) { const g = this.gro, ja = this.ktoTy(), bl = g.ord.filter(i => i !== ja && (abs(g.S[i] - X.s) < 75 || abs(g.S[i] - b.s) < 40)), co = Math.ceil(bl.length / 16) || 1; X.bl = bl.filter((_, i) => i % co === 0); if (ja >= 0) X.bl.push(ja); }
    for (let i = 0; i < 16; i++) for (const [R, H] of [[42, 24], [62, 34], [85, 44], [70, 62]]) { const az = i / 16 * 2 * PI, x = c1.x + cos(az) * R, z = c1.z + sin(az) * R, y = max(c1.y + H, max(Z.wokol(x, z, 8), Z.korona(x, z, 8)) + 14); if (y > c1.y + H + 50) continue; let j = (this.wSloncu(az) - 1) * 1.5; for (const [q, w] of wid) if (Z.czysto(x, y, z, q.x, q.y + 1.3, q.z, 1.5)) j += w; j -= abs(kat(az + PI - c1.th)) * .75 + abs(kat(az + PI - a0)) * .35 + hypot(x - X.a.x, z - X.a.z) / 400; W.push({ j, x, y, z, H }); } // za plecami odjeżdżających i bez przekręcania obrazu
    W.sort((p, q) => q.j - p.j); const wyn = [], dodaj = Y => { Y.kon = V().copy(Y.d).sub(Y.c).multiplyScalar(3); Y.f1 = clamp(2 * atan(Y.E / 2 / hypot(Y.d.x - c1.x, Y.d.y - c1.y, Y.d.z - c1.z)) / RAD, 25, 46); wyn.push(Y); };
    for (const w of W.slice(0, 7)) { const Y = { ...X, cel: V(), d: V().set(w.x, w.y, w.z) }; Y.b = V().copy(X.a); Y.b.y += 10 + w.H * .12; Y.c = V().copy(Y.d).lerp(X.a, .42); Y.c.y = max(Y.c.y, X.a.y + w.H * .62); let zle = 0; for (let k = 1; k < 12; k++) { this.torLotu(Y, k / 12, T); if (T.y < max(Z.gora(T.x, T.z), Z.korona(T.x, T.z, 2)) + (k < 3 ? .5 : 4)) zle++; } Y.j = w.j - zle * .4; dodaj(Y); }
    if (!wyn.length) { const Y = { ...X, cel: V() }; Y.d = V().copy(X.a).addScaledVector(f, -70); Y.d.y = X.a.y + 60; Y.b = V().copy(X.a).setY(X.a.y + 18); Y.c = V().copy(Y.d).lerp(X.a, .4); Y.j = -2; dodaj(Y); }
    { const q = this.dr.punkt(clamp(b.s, 1, this.dr.n - 3), b.off, {}), blisko = abs(X.a.x - q.px) + abs(X.a.z - q.pz) < 6, s0 = blisko ? b.s : clamp(X.s - 18, 1, this.dr.n - 40); if (this.Z.kor) for (const h of [7, 5.4, 4.2]) { let zle = 0; for (let m = 0; m < 40; m += 4) { const r = this.dr.punkt(clamp(s0 + m, 1, this.dr.n - 3), 0, {}); if (this.Z.wDrzewie(r.px, r.py + h, r.pz)) zle++; } if (zle > 1 && h > 4.2) continue; if (!blisko) { const r = this.dr.punkt(s0, 0, {}), c = this.dr.punkt(X.s, 0, {}), a = V().set(r.px, r.py + h - 1.2, r.pz); wyn.push({ ...X, cel: V(), a, q: new THREE.Quaternion().setFromRotationMatrix(nM.lookAt(a, nA.set(c.px, c.py + 1, c.pz), nO)), fov: 50, nisko: h, s0, o0: 0, x1: r.px, z1: r.pz, y0: r.py, kon: V(), f1: 52, j: -zle - 4 }); break; } /* z ujęcia telewizyjnego wolno ciąć */ wyn.push({ ...X, cel: V(), nisko: h, s0: b.s, o0: b.off, x1: q.px, z1: q.pz, y0: q.py, kon: V(), f1: 52, j: -zle }); break; } }
    return wyn;
  },
};

// ---------- wejście w siodło w środku peletonu ----------
// Kamera leci nad głowami i dopiero w ostatniej ćwiartce sekundy opada między plecy. Kilkadziesiąt torów sprawdzanych jest na sucho: ziemia, korony drzew, ludzie i to, gdzie będą kolarze.
const nR = {}, nA = new THREE.Vector3(), nB = new THREE.Vector3(), nO = new THREE.Vector3(0, 1, 0), nM = new THREE.Matrix4(), nQ = new THREE.Quaternion(), nC = new THREE.Vector3(), nQ2 = new THREE.Quaternion(), nQ3 = new THREE.Quaternion();
const dr0 = (dr, s, off) => dr.punkt(max(1, s), off, {});
export class LotWTlum {
  constructor(r, b, kam, dl) {
    Object.assign(this, { r, Z: r.Z, dr: r.dr, b, p: kam.position.clone(), q: kam.quaternion.clone(), fov: kam.fov, near: kam.near, t: 0, sg: {} }); const g = r.gro, L = r.kib?.L, c = cos(b.th), s = sin(b.th), rx = this.p.x - b.x, rz = this.p.z - b.z, d = this.d = this.p.distanceTo(nA.set(b.x, b.y + 1, b.z)), wzd = rx * c + rz * s; this.przed = wzd > -1.5; this.nisko = this.p.y - b.y < 14; this.dl = dl || clamp(1.15 + d / 230 + (this.przed ? .25 : 0), 1.2, 1.8);
    g.przewidz(b.s, null, 200, 260); this.szukaj(g, L); this.qs = this.q.clone();
    // z bardzo daleka albo gdy wszystko zarosło: zwykłe cięcie na kamerę za plecami 73 i dopiero stamtąd zejście w siodło
    if (d > 230 || this.koszt > .75) { const st = [this.w, this.koszt, this.dl, this.p.clone(), this.d, this.fov, this.przed, this.nisko]; let naj = null; this.przed = false; this.nisko = true; this.dl = dl || 1.25; this.fov = 44; for (const [l, h] of [[30, 9], [24, 6], [30, 5], [19, 4], [15, 3], [11, 2.6]]) { const q = dr0(r.dr, b.s - l, clamp(b.off * .5, -1.4, 1.4)); if (this.Z.wDrzewie(q.px, q.py + h, q.pz) || !this.Z.czysto(q.px, q.py + h, q.pz, b.x, b.y + 1.2, b.z, 1.2)) continue; this.p.set(q.px, q.py + h, q.pz); this.szukaj(g, L, true); if (!naj || this.koszt < naj[1] - .1) naj = [this.w, this.koszt, this.p.clone()]; } if (naj && (naj[1] < st[1] || d > 230)) { [this.w, this.koszt] = naj; this.p.copy(naj[2]); this.d = this.p.distanceTo(nA.set(b.x, b.y + 1, b.z)); this.q.setFromRotationMatrix(nM.lookAt(this.p, nA, nO)); this.qs.copy(this.q); this.ciecie = true; } else [this.w, this.koszt, this.dl, , this.d, this.fov, this.przed, this.nisko] = st, this.p.copy(st[3]); }
  }
  // kilkadziesiąt torów na sucho; koszt: ile razy zawadza, potem im niżej i prościej, tym lepiej
  szukaj(g, L, malo = false) {
    const ja = g.ktory({ id: 'ty' }), P = nB; let jn = 1e9, naj = null; for (const Hx of malo ? [0] : [0, 3, 8, 16, 28]) for (const kk of malo ? [.8] : [.8, .52]) for (const L0 of [7, 12]) for (const bok of [0, .9, -.9]) for (const luk of malo ? [0] : [0, 4, 12]) { if (jn < .03) break; this.w = { Hx, kk, L0, bok, luk }; let j = Hx * .012 + luk * .02 + abs(bok) * .05 + (kk < .7 ? .15 : 0) + (L0 > 8 ? .02 : 0); for (let i = 1; i < 26 && j < jn; i++) { const w = i / 26, t = this.czas(w) * this.dl; this.punkt(w, P, null, this.b.v * t); const gr = this.Z.gora(P.x, P.z); if (P.y < gr + .45) j += 2 + (gr - P.y) * .2; else if (w > .06 && w < .8 && P.y < gr + 3.6 && !this.nadDroga(P)) j += .55; /* na poboczu stoją ludzie i kampery */ if (this.Z.wDrzewie(P.x, P.y, P.z)) j += 1; const o = g.blisko(P.x, P.y, P.z, t, ja); if (o < .55) j += w > .95 ? .3 : 3; else if (o < .8 && w < .9) j += .6; if (L && w < .95 && this.Z.blisko(L, P.x, P.y, P.z, .6)) j += 1.5; if (this.Z.kor) for (const e of [.34, .67]) { this.punkt(w - e / 26, P, null, this.b.v * t); if (this.Z.wDrzewie(P.x, P.y, P.z)) j += .8; } } if (j < jn) { jn = j; naj = this.w; } }
    if (jn > .06 && !malo) { const q = this.dr.rzut(this.p.x, this.p.z, this.b.s + (this.przed ? 24 : -6), 90), o = this.dr.punkt(max(1, q.s), 0, {}); if (abs(q.off) < this.dr.wez(q.s, nR).hw + 5 && this.p.y - o.py < 9 && this.p.y > o.py) { this.sK = q.s; this.oK = q.off; this.hK = this.p.y - o.py; for (const H of [3.1, 3.8, 4.8]) for (const L0 of [7, 11]) for (const bok of [0, .9, -.9]) { const w0 = { Hx: 0, kk: .86, L0, bok, luk: 0, H }, j = this.proba(w0, .06 + H * .004 + abs(bok) * .02, jn, g, L, ja); if (j < jn) { jn = j; naj = w0; } } } }
    this.w = naj; this.koszt = jn;
  }
  proba(tor, j, jn, g, L, ja) {
    const P = nB; this.w = tor; for (let i = 1; i < 34 && j < jn; i++) { const w = i / 34, t = this.czas(w) * this.dl; this.punkt(w, P, null, this.b.v * t); const gr = this.Z.gora(P.x, P.z); if (P.y < gr + .45) j += 2; if (this.Z.wDrzewie(P.x, P.y, P.z)) j += .8; const o = g.blisko(P.x, P.y, P.z, t, ja); if (o < .55) j += w > .95 ? .3 : 3; else if (o < .8 && w < .9) j += .6; if (L && w < .95 && this.Z.blisko(L, P.x, P.y, P.z, .6)) j += 1.5; } return j;
  }
  nadDroga(P) { const q = this.dr.rzut(P.x, P.z, this.b.s + (this.przed ? 24 : -6), 60); return abs(q.off) < this.dr.wez(q.s, nR).hw + .4; }
  czas(w) { let a = 0, b = 1; for (let i = 0; i < 12; i++) { const m = (a + b) / 2; if (this.tempo(m) < w) a = m; else b = m; } return (a + b) / 2; }
  tempo(u) { return u ** 1.22; } // rusza od razu; miękkie siadanie daje sam tor
  // tor w układzie drogi: ile metrów za plecami i jak wysoko; początek przechodzi płynnie z miejsca, w którym była kamera
  punkt(w, P, S = null, ds = 0) {
    if (this.w.H) { // korytarz: wzdłuż drogi, nad głowami, pod gałęziami; dopiero na końcu w dół między plecy
      const { b, dr } = this, { H, kk, L0, bok } = this.w, e = 1 - w, l = L0 * e ** 1.65, h = 1.42 + .72 * (1 - exp(-l / .32)) + .15 * l, k = gladko(0, kk, w), u = gladko(.55, 1, w), q = dr.punkt(max(1, mix(this.sK, b.s + ds - l, k)), mix(this.oK, b.off + bok * gladko(.08, .6, e), gladko(0, kk * .7, w)), this.sg), y = mix(mix(this.hK, H, gladko(0, .3, w)), h, gladko(.55, .92, w)), r = dr.punkt(b.s + ds, b.off, nR); return P.set(q.px + ((S ? S.x : r.px) - r.px) * u, q.py + y + ((S ? S.y : r.py + 1.42) - r.py - 1.42) * u, q.pz + ((S ? S.z : r.pz) - r.pz) * u);
    }
    const { b, p, dr } = this, { Hx, kk, L0, bok, luk } = this.w, e = 1 - w, l = L0 * e ** 1.65, h = 1.42 + .72 * (1 - exp(-l / .32)) + .15 * l + Hx * gladko(.16, .8, e), q = dr.punkt(max(1, b.s + ds - l), b.off + bok * gladko(.08, .6, e), this.sg), k = gladko(0, kk, w), u = gladko(.55, 1, w), r = this.dr.punkt(b.s + ds, b.off, nR), sx = S ? S.x : r.px, sy = S ? S.y : r.py + 1.42, sz = S ? S.z : r.pz; let x = q.px + (sx - r.px) * u, y = q.py + h + (sy - r.py - 1.42) * u, z = q.pz + (sz - r.pz) * u;
    return P.set(mix(p.x, x, k), mix(p.y, y, k) + luk * sin(PI * k ** .62), mix(p.z, z, k));
  }
  klatka(dt, siodlo, kam) {
    this.t += dt; const u = min(1, this.t / this.dl), w = this.tempo(u), b = this.b, P = this.punkt(w, kam.position, siodlo.p); if (w < .95) P.y = max(P.y, this.Z.gora(P.x, P.z) + .4); const a = this.przed ? .3 : .12;
    nA.set(b.x, b.y + 1.1, b.z); nQ.setFromRotationMatrix(nM.lookAt(P, nA, nO)); kam.quaternion.copy(this.q); if (P.distanceTo(nA) > 2.5) kam.quaternion.slerp(nQ, gladko(0, .3, w) * (1 - gladko(a, a + .2, w))); const q = this.dr.punkt(clamp(b.s + 3 + 10 * w, 1, this.dr.n - 3), b.off * .7, this.sg); nA.set(q.px, q.py + 1.05, q.pz); nQ.setFromRotationMatrix(nM.lookAt(P, nA, nO)); kam.quaternion.slerp(nQ, gladko(a, this.przed ? .66 : .5, w)); { const x = this.qs.angleTo(kam.quaternion), k = min(x, (this.przed ? 5.6 : 4.2) * dt, x * (1 - exp(-dt * 16)) + .0005); this.qs.rotateTowards(kam.quaternion, k); kam.quaternion.copy(this.qs).slerp(siodlo.q, gladko(.72, .99, w)); } // głowa nie obraca się szybciej, niż da się patrzeć
    { const d = max(.5, hypot(P.x - b.x, P.y - b.y - 1.1, P.z - b.z)), e = this.E0 ||= 2 * this.d * tan(this.fov * RAD / 2), m = (this.nisko ? 26 : 13) * gladko(0, .22, w), f = 2 * atan(max(m, e * (1 - .75 * gladko(0, .7, w))) / 2 / d) / RAD; kam.fov = mix(clamp(f, min(this.fov, siodlo.fov), siodlo.fov), siodlo.fov, gladko(.45, .85, w)); } /* kadr otwiera się dopiero w miarę zbliżania, więc grupa stale rośnie */ kam.near = u < 1 ? max(.06, mix(this.near, .06, gladko(.05, .5, w))) : .06; kam.updateProjectionMatrix(); return u < 1;
  }
}

