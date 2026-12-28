// Ludzie wokół. Sluch (wszystkie akty): kogo i gdzie słychać z siodła albo z kamery, liczony z tablic wyścigu. Tlum (akty 1 i 2): peleton w WebAudio. Pojedyncze mijanie jest w dzwiek-mijanie.js.
// Cisza po odpadnięciu nie jest osobnym efektem: to ci sami ludzie, tylko dalej. Reszta świata przygasa na chwilę, żeby było ją słychać.
const { min, max, abs, sqrt, exp, floor, sin, cos, hypot } = Math, ogr = (v, a, b) => min(b, max(a, v)), los = (a, b) => a + Math.random() * (b - a), hasz = i => { const x = sin(i * 91.7 + 13.1) * 43758.5453; return x - floor(x); };
export const AKTY_TLUMU = new Set(['gavia', 'mortirolo']);
export const NAGRANIA_TLUMU = { ...Object.fromEntries([1, 2, 3, 4].map(i => ['p-oddech' + i, { hz: 32000, petla: .15 }])), ...Object.fromEntries([1, 2, 3].map(i => ['p-lancuch' + i, { hz: 32000, petla: .3 }])), 'p-ptaki': { hz: 32000, petla: 1 }, 'p-glosy': { hz: 32000 } };
const PUSTY = { n: 0 }, RZEDY = [0, 2.4, 2.9, 5, 5.6, 7.6, 7.9, 8.3, 10.2, 10.8, 12.6, 13.1, 15.3, 15.8]; // goniący peleton w finale nie ma tablic: stąd jego czoło
const WIDAC = 130, OBOK = 9; // metry, z których cokolwiek dochodzi; ilu najbliższych słychać osobno

export class Sluch {
  kol = Array.from({ length: OBOK + 3 }, () => ({ i: -1, d: 1e9, x: 0, y: 0, v: 0, kad: 0, moc: 0, stan: 0, a: 0, vr: 0, w: 0, tuck: 0 })); q = {}; kolejka = []; okT = 0;
  ustaw(wys, dr, T, n) {
    Object.assign(this, { dr, n, T, nr: null }); for (const k of ['bg', 'tz', 'vs', 'th', 'wi', 'rx', 'rz', 'ux', 'uz', 'pr', 'mt']) this[k] = new Float32Array(n);
    const m = floor(dr.n / 2), y = s => dr.wez(ogr(s, 0, dr.n - 2), this.q).y; this.nach = new Float32Array(m); for (let i = 0; i < m; i++) this.nach[i] = (y(i * 2 + 9) - y(i * 2 - 9)) / 18;
    // las: ile drzew stoi do 14 m od drogi. Bez spisu drzew: Mortirolo gęsto, Gavia prawie nic.
    const L = this.lasy = new Float32Array(m).fill(wys.id === 'mortirolo' ? .9 : .2), D = T?.d?.drzewa; if (!D?.length) return; L.fill(0); const K = new Map(), kl = (a, b) => floor(a / 14) * 73856093 ^ floor(b / 14) * 19349663; for (let i = 0; i < m; i += 4) { const p = dr.wez(i * 2, this.q), k = kl(p.x, p.z), a = K.get(k); a ? a.push(i, p.x, p.z) : K.set(k, [i, p.x, p.z]); }
    for (let j = 0; j < D.length; j += 4) for (let a = -14; a <= 14; a += 14) for (let b = -14; b <= 14; b += 14) { const P = K.get(kl(D[j] + a, D[j + 1] + b)); if (P) for (let q = 0; q < P.length; q += 3) if ((P[q + 1] - D[j]) ** 2 + (P[q + 2] - D[j + 1]) ** 2 < 196) L[P[q]] += min(1.4, D[j + 2] / 12); }
    for (let i = 0; i < m; i++) if (i % 4 === 0) L[i] = (1 - exp(-L[i] / 7)) * (wys.id === 'gavia' ? .5 : 1); /* Gavia: rzadkie modrzewie, nad nimi otwarta dolina */ for (let i = 0; i < m; i++) { const a = i - i % 4, b = min(a + 4, m - 1 - (m - 1) % 4); L[i] = L[a] + (L[b] - L[a]) * (i % 4) / 4; }
  }
  // pogoń w finale: `wid` to tabela narysowanych kolarzy (pel.wlasny), więc słychać dokładnie tych, których widać. Bez niej samo czoło z RZEDY.
  goniacy({ peloton: P }, bike, wid, t) {
    const n = this.psN = wid?.n || this.psN || 0; if (!P || !(P.s > bike.s - 60 && P.s < bike.s + 60 + (wid?.dl || 16))) return n ? Object.assign(this.ps?.n === n ? this.ps : this.tab(n), { ukryty: true }) : PUSTY;
    const N = n || (this.psN = RZEDY.length), p = this.ps?.n === N ? this.ps : this.tab(N), v = P.v || 0, moc = v > 13 ? 0 : 330, f = min(1, max(0, t - this.t) * 3); p.ukryty = false; p.moc.fill(moc); if (wid) { p.s = wid.s; p.off = wid.off; p.v = wid.v; return p; }
    for (let i = 0; i < N; i++) { p.s[i] = P.s - RZEDY[i]; p.v[i] = v; const o = i ? (i % 2 ? 1 : -1) * (.7 + .8 * hasz(i)) : 0, r = abs(p.s[i] - bike.s); if (r > 9) p.str[i] = 0; else if (!p.str[i]) p.str[i] = o < bike.off ? -1 : 1; /* strona wybrana raz: nikt nie przeskakuje przez gracza */ const cel = r < 6 && (o - bike.off) * p.str[i] < 1 ? bike.off + p.str[i] : o; p.off[i] = r > 40 ? o : p.off[i] + (cel - p.off[i]) * f; } return p;
  }
  tab(n) { const F = () => new Float32Array(n); return this.ps = { n, s: F(), off: F(), v: F(), kad: F().fill(84), moc: F(), stan: F(), str: F() }; }
  // t: zegar w sekundach; siodlo: słucha gracz na rowerze, inaczej kamera
  klatka(wys, bike, T, kam, siodlo, t, wid) {
    const tl = wys.tlum || this.goniacy(wys, bike, wid, t), W = wys.wsz || [], n = tl.n + W.length, dr = bike.dr; if (dr !== this.dr || n !== this.n || !this.T && T) this.ustaw(wys, dr, T, n);
    const nowy = this.nr !== wys.nr || wys.czas < this.cz - 1 || t - this.t > 1.5; this.nr = wys.nr; this.cz = wys.czas; if (nowy && this.mt) this.mt.fill(-9); const dt = nowy ? 0 : ogr(t - this.t, 0, .1); this.t = t; if (nowy) { this.dn = wys.dziennik?.length || 0; this.kolejka.length = 0; this.sr = 0; this.dG = 0; this.dz = null; this.nap = 0; this.pust = 0; }
    const { nach, bg, tz, vs, th, wi, rx, rz, ux, uz, pr, mt, kol, q } = this, m = { zm: [], ham: [], ok: [], mij: [], P: [0, 0], W: [0, 0], O: [0, 0], O2: [0, 0], obok: 0, blisko: 0 }; let lx, ly, lz, fx, fz, px, pz, skala = 1; if (siodlo || !kam) { lx = bike.x; ly = bike.y + 1.2; lz = bike.z; fx = cos(bike.th); fz = sin(bike.th); px = -fz; pz = fx; } else { const e = kam.matrixWorld.elements; lx = e[12]; ly = e[13]; lz = e[14]; fx = -e[8]; fz = -e[10]; px = e[0]; pz = e[2]; skala = .6; /* mikrofon stoi przy drodze, bliżej niż obiektyw */ }
    const skok = nowy || hypot(lx - this.lx, lz - this.lz) > max(2, 60 * dt); this.lx = lx; this.lz = lz; /* cięcie kamery */ for (const k of kol) { k.d = 1e9; k.i = -1; } let tyl = 0, sumE = 0, sv = 0, sk = 0, przed = 1e9; const s0 = bike.s, las = this.lasy[ogr(floor(s0 / 2), 0, this.lasy.length - 1)];
    for (let i = 0; i < n; i++) {
      let s, off, v, moc, kad, st, tuck = 0; if (i < tl.n) { if (tl.ukryty) continue; s = tl.s[i]; off = tl.off[i]; v = tl.v[i]; moc = tl.moc[i]; kad = tl.kad[i]; st = tl.stan[i]; } else { const r = W[i - tl.n]; if (r.gracz || r.jest === false || r.t != null) continue; s = r.s; off = r.off; v = r.v; moc = r.moc || 0; kad = r.kadencja || 75; st = r.slaby ? 1 : 0; tuck = r.tuck || 0; }
      const ds = s - s0; if (s < 0 || !(abs(ds) < 400)) continue; if (ds > .4 && ds < przed) przed = ds; if (siodlo && abs(ds) > WIDAC) continue;
      const sl = nach[ogr(floor((s + hasz(i) * 4) / 2), 0, nach.length - 1)] * 100 / 2.4; if (nowy || t - wi[i] > .5) { bg[i] = Math.round(sl); vs[i] = v; tz[i] = t - 3; th[i] = t; } wi[i] = t;
      dr.punkt(s, off, q); const dx = q.px - lx, dy = q.py + 1 - ly, dz = q.pz - lz, d = max(.6, sqrt(dx * dx + dy * dy + dz * dz) * skala); vs[i] += (v - vs[i]) * min(1, dt * 4); if (d > WIDAC) continue;
      // prędkość względem ucha: z niej Doppler i siła podmuchu w chwili, gdy ktoś jest najbliżej
      const D0 = max(.4, hypot(dx, dz)); if (skok || t - wi[i] > .3 || !dt) { ux[i] = uz[i] = 0; pr[i] = 0; } else { const f = min(1, dt / .07); ux[i] += ((dx - rx[i]) / dt - ux[i]) * f; uz[i] += ((dz - rz[i]) / dt - uz[i]) * f; } rx[i] = dx; rz[i] = dz; const vr = (dx * ux[i] + dz * uz[i]) / D0, vw = hypot(ux[i], uz[i]); if (pr[i] < 0 && vr >= 0 && D0 < 6 && vw > .8 && t - mt[i] > 1.5) { const X = dx * fx + dz * fz, wz = abs(ux[i] * fx + uz[i] * fz); /* z siodła mijanie to tylko ktoś obok; bujanie się na kole trzy metry z przodu nim nie jest */ if (!siodlo || abs(X) < 1.3 && wz > .8) { mt[i] = t; m.mij.push([X, dx * px + dz * pz, D0, siodlo ? wz : vw, v, i]); } } pr[i] = vr;
      const x = dx * fx + dz * fz, y = dx * px + dz * pz, zmienia = t - tz[i] < .35, e = 1 / (1 + d * d / 2.25) * exp(-d / (55 - 25 * las)), pan = y / sqrt(y * y + .25 * x * x + .5), l = (1 - pan) / 2, luz = moc < 60;
      const A = luz ? m.W : m.P, a = zmienia ? e * .3 : e, w = min(1.5, (moc / 400) ** 2) * (st === 1 || st === 2 ? 1.7 : 1) * (x < 0 ? 1.25 : .85) * e; A[0] += a * l; A[1] += a * (1 - l); m.O[0] += w * l; m.O[1] += w * (1 - l); sumE += e; if (x < 0) tyl += e; sv += e * v; sk += e * kad; if (d < 4) m.obok++; if (d < 15) m.blisko++;
      // przerzutka: każdy zmienia tam, gdzie droga zmienia nachylenie, więc fala idzie przez grupę sama
      if (d < 32 && !nowy && abs(sl - bg[i]) > 1 + .3 * hasz(i + 60) && t - tz[i] > 2 + hasz(i + 7)) { const ile = min(3, Math.round(abs(sl - bg[i]))); if (m.zm.length < 5) m.zm.push([x, y, d, ile, sl > bg[i] ? 1 : -1]); bg[i] += Math.sign(sl - bg[i]) * min(3, abs(sl - bg[i])); tz[i] = t; }
      const zw = (v - vs[i]) * 4; if (d < 20 && !nowy && zw < -1.2 && luz && t - th[i] > 2.5) { th[i] = t; m.ham.push([x, y, d, ogr(-zw / 3.5, .3, 1)]); }
      if (d < kol[kol.length - 1].d) { let k = kol.length - 1; const o = kol[k]; while (k > 0 && kol[k - 1].d > d) { kol[k] = kol[k - 1]; k--; } kol[k] = o; o.i = i; o.d = d; o.x = x; o.y = y; o.v = v; o.kad = kad; o.moc = moc; o.stan = st; o.a = zw; o.vr = vr; o.w = vw; o.tuck = tuck; }
    }
    m.kol = kol.filter(k => k.i >= 0 && k.d < 26).map(k => [k.i, k.x, k.y, k.d, k.v, k.kad, k.moc, k.stan, k.a, k.vr, k.w, k.tuck]); m.tyl = sumE ? tyl / sumE : 0; m.v = sumE ? sv / sumE : bike.v; m.kad = sumE ? sk / sumE : 75; m.las = las; m.siodlo = siodlo; m.vj = bike.v; m.dol = nach[ogr(floor(s0 / 2), 0, nach.length - 1)];
    // głośno wokół: 1 w środku peletonu. `pust` rośnie, gdy przed chwilą było tłoczno, a teraz nie ma nikogo
    const g = m.g = min(1, sqrt(sumE) / 1.9); this.sr = nowy ? g : this.sr + (g - this.sr) * dt / (g > this.sr ? 5 : 15); const pc = siodlo ? ogr((this.sr - 1.5 * g) / .35, 0, 1) * ogr((.42 - g) / .2, 0, 1) : 0; this.pust += (pc - this.pust) * min(1, dt * (pc > this.pust ? 1.4 : .5)); m.pust = this.pust;
    // dziura do najbliższego przed nami i to, czy rośnie; napięcie także wtedy, gdy trzeba się zdecydować
    const dz = min(90, przed); if (this.dz === null || abs(dz - this.dz) > 1.5) this.dz = dz; else if (dt) this.dG += ((dz - this.dz) / dt - this.dG) * min(1, dt / .9); this.dz = dz; const D = wys.decyzja, dec = D && D.wybor === null ? .5 + .45 * ogr(1 - D.zostalo / 5, 0, 1) : 0, dziura = dz < 88 ? ogr((dz - 3.2) / 11, 0, 1) * (1 - .55 * ogr((dz - 26) / 40, 0, 1)) * (.4 + .6 * ogr(this.dG / .7, 0, 1)) : 0;
    const nc = siodlo && !bike.upadek ? max(dziura, dec) : 0; this.nap += (nc - this.nap) * min(1, dt * (nc > this.nap ? 1.3 : .4)); m.nap = this.nap; m.dz = dz; if (wys.tlum) this.zdarzenia(wys, bike, m, t, siodlo, tl); return m;
  }
  // okrzyki i hamowania z dziennika wyścigu, rozłożone w czasie
  zdarzenia(wys, bike, m, t, siodlo, tl) {
    const L = wys.dziennik || [], Q = this.kolejka; if (this.dn > L.length) this.dn = L.length; while (this.dn < L.length) { const z = L[this.dn++]; if (!siodlo && z.co !== 'zwezenie') continue;
      if (z.co === 'styk') Q.push({ t: t + .12, co: 'ok', blisko: 1, g: 1 }); else if (z.co === 'puscil') Q.push({ t: t + los(.3, .8), co: 'ok', g: .8 }); else if (z.co === 'odcieci') Q.push({ t: t + los(.5, 1.2), co: 'ok', g: .7, tyl: 1 });
      else if (z.co === 'zwezenie' && !(t - this.zwT < 20)) { this.zwT = t; for (let i = 0; i < tl.n; i++) { const d = z.s - tl.s[i]; if (d > -3 && d < 60 && Math.random() < .4) Q.push({ t: t + d / 11 + los(0, .7), co: 'ham', i }); } for (let k = 0; k < 4; k++) Q.push({ t: t + .4 + k * los(.5, 1.1), co: 'ok', g: los(.7, 1) }); } }
    // w ścisku czasem ktoś się odezwie sam z siebie
    if (siodlo && m.blisko > 14 && t > this.okT) { if (this.okT) Q.push({ t, co: 'ok', g: los(.45, .8) }); this.okT = t + los(9, 21); }
    for (let k = Q.length - 1; k >= 0; k--) { const o = Q[k]; if (o.t > t) continue; Q.splice(k, 1); if (t - o.t > 1) continue; if (o.co === 'ham') { const q = this.kol.find(r => r.i === o.i) || null, d = q ? q.d : null; if (d !== null && d < 24) m.ham.push([q.x, q.y, d, los(.4, .9)]); else { this.dr.punkt(max(0, tl.s[o.i]), tl.off[o.i], this.q); const D = hypot(this.q.px - bike.x, this.q.pz - bike.z); if (siodlo && D < 30) m.ham.push([tl.s[o.i] - bike.s, tl.off[o.i] - bike.off, D, los(.3, .7)]); } }
      else if (t - (this.okO ?? -9) > .35) { const K = this.kol.filter(r => r.i >= 0 && r.d < 16 && (!o.tyl || r.x < 0)), r = o.blisko ? K[0] : K[floor(Math.random() * K.length)]; if (r) { this.okO = t; m.ok.push([r.x, r.y, r.d, floor(hasz(r.i + 3) * 4), .88 + .24 * hasz(r.i), o.g]); } } }
  }
}

export class Tlum {
  // E: graf etapu (dzwiek.js). Wszystko, co tu powstaje, znika w zwolnij().
  static async zbuduj(E) {
    const b = E.b, L = [1, 2, 3].map(i => b['p-lancuch' + i]), O = [1, 2, 3, 4].map(i => b['p-oddech' + i]), P = {};
    // Trzy podkłady z kilkunastu osób każdy: łańcuchy, bębenki, oddechy. Każdy swoim rytmem, więc nie słychać pętli.
    P.lan = await roj([...L, L[0], L[1], b.lancuch, L[2], ...L, L[1], L[0], b.lancuch, L[1]], 7, { od: .84, do: 1.18, noga: 1 }); P.odd = await roj([...O, ...O, ...O], 8, { od: .82, do: 1.22 }); if (E.beb) P.beb = await roj(Array(9).fill(E.beb[0].s.buffer), 5, { od: .86, do: 1.2 }); return new Tlum(E, P);
  }
  constructor(E, P) {
    const { c, G, F, b } = E, N = this.wezly = [], Z = this.zrodla = [], g = (v, d) => { const n = G(v, d); N.push(n); return n; }, f = (...a) => { const n = F(...a); N.push(n); return n; }, pan = (x, d) => { const n = c.createStereoPanner(); n.pan.value = x; n.connect(d); N.push(n); return n; }, zr = (buf, d, r = 1) => { const s = c.createBufferSource(); s.buffer = buf; s.loop = true; s.playbackRate.value = r; s.connect(d); s.start(0, Math.random() * buf.duration); Z.push(s); return s; }; Object.assign(this, { E, c, g, f, pan, zr, u: E.u.bind(E) });
    const w = this.w = E.w.peleton = g(.68, E.kLu), okol = E.w.miejsce = g(1, E.szyny.okolica), odbite = E.w.odbicie = g(1, E.szyny.okolica); this.wyr = f('lowpass', 14000, .5, w);
    const loze = (buf) => { const s = c.createChannelSplitter(2); N.push(s); const L = [0, 1].map(k => { const x = g(0, pan(k ? .85 : -.85, this.wyr)); s.connect(x, k); return x; }); return { L, s: zr(buf, s) }; }; this.lan = loze(P.lan); this.odd = loze(P.odd); if (P.beb) this.beb = loze(P.beb);
    this.op = [0, 1].map(k => { const x = g(0, pan(k ? .8 : -.8, this.wyr)); zr(b.grys, f('lowpass', 3400, .5, f('highpass', 260, .5, x)), .8 + k * .07); return x; });
    // najbliżsi osobno
    this.os = Array.from({ length: OBOK }, () => { const p = pan(0, w), fl = f('lowpass', 9000, .5, p), G0 = g(0, fl), O = { i: -1, p, f: fl, g: G0, l: g(0, G0), o: g(0, f('lowpass', 5200, .5, G0)), b: g(0, G0), z: null }; return O; });
    // las: krótkie, rozproszone odbicie od pni i ścianę liści słychać zaraz po dźwięku; góry: rzadkie, późne i ciemne echo doliny
    const hz = c.sampleRate, len = floor(hz * .7), ir = c.createBuffer(2, len, hz); for (const k of [0, 1]) { const d = ir.getChannelData(k); let l = 0; for (let i = floor(hz * .009); i < len; i++) { const t = i / hz; l += ((Math.random() * 2 - 1) - l) * (.55 - .5 * min(1, t / .5)); d[i] = l * (exp(-t / .1) * .55 + exp(-t / .035)); } for (let j = 0; j < 46; j++) { const t = .012 + Math.random() ** 1.6 * .21, a = los(.6, 1.6) * exp(-t / .1) * (Math.random() < .5 ? -1 : 1), o = floor(t * hz); for (let i = 0; i < 26; i++) d[o + i] += a * exp(-i / 6) * los(.5, 1); } }
    this.odb = c.createConvolver(); N.push(this.odb); this.odb.buffer = ir; this.odG = g(0, odbite); this.odb.connect(this.odG); const do_ = (n, v, cel) => { const s = g(v, cel); E.w[n].connect(s); this.wys.push([E.w[n], s]); }; this.wys = []; for (const [n, v] of [['peleton', .8], ['krzyki', 1], ['tlum', .5], ['naped', .5], ['bebenek', .7], ['inne', .9], ['mijane', .4]]) do_(n, v, this.odb);
    this.ec = g(0, odbite); const ecF = f('lowpass', 1500, .5, this.ec), ecH = f('highpass', 260, .5, ecF); for (const [t, x, v] of [[.43, -.5, 1], [.78, .6, .6], [1.21, -.2, .35]]) { const d = c.createDelay(1.5); d.delayTime.value = t; N.push(d); d.connect(g(v, pan(x, ecH))); for (const n of ['krzyki', 'trasa', 'tlum']) { E.w[n].connect(d); this.wys.push([E.w[n], d]); } }
    // wiatr nad łąkami, szum koron, ptaki, gdy zrobi się pusto
    this.po = [-1, 1].map(k => { const x = g(0, pan(k * .8, okol)), fl = f('lowpass', 800, .5, x); if (b['e-wiatr']) zr(b['e-wiatr'], fl, .5 + k * .03); return { x, fl, k }; }); this.li = g(0, okol); zr(b.szum, f('bandpass', 3000, .5, this.li), .8); this.pt = g(0, okol); if (b['p-ptaki']) zr(b['p-ptaki'], this.pt); this.wT = {};
  }
  zwolnij() { for (const s of this.zrodla) try { s.stop(); s.disconnect(); } catch { /* już stoi */ } for (const o of this.os) o.z?.forEach(s => { s.stop(); s.disconnect(); }); for (const [a, b] of this.wys) try { a.disconnect(b); } catch { /* rozłączone */ } for (const n of this.wezly) n.disconnect(); this.odb.buffer = null; Object.assign(this.E, { nap: 0, pust: 0, las: 0 }); for (const n of ['peleton', 'miejsce', 'odbicie']) delete this.E.w[n]; }

  klatka(m) {
    const { u, E, c } = this, t = c.currentTime, las = m.las, v = m.v, k = m.siodlo ? 1 : .9; Object.assign(E, { nap: m.nap, pust: m.pust, las });
    // podkłady: energia sumuje się z ludzi, więc dwudziestu obok to nie to samo co trzech
    const wl = x => k * sqrt(x) / sqrt(1 + x * .22), ped = ogr(m.kad / 78, .6, 1.4), wys_ = ogr(m.dol * 9, 0, 1); for (const i of [0, 1]) { u(this.lan.L[i].gain, wl(m.P[i]) * .5, .12); u(this.odd.L[i].gain, wl(m.O[i]) * (.38 + .3 * wys_), .25); if (this.beb) u(this.beb.L[i].gain, wl(m.W[i]) * .55, .08); u(this.op[i].gain, wl(m.P[i] + m.W[i]) * .30 * ogr(v / 9, .15, 1.6), .2); }
    u(this.lan.s.playbackRate, ogr(.72 + .28 * ped, .7, 1.25), .3); u(this.odd.s.playbackRate, .9 + .16 * wys_, .6); if (this.beb) u(this.beb.s.playbackRate, ogr(v / 3.6, .6, 1.9), .15);
    u(this.w.gain, .7 * (.42 + .58 * min(1, m.g / .75)), .4); // im rzadziej wokół, tym wyraźniej ciszej: ucho ma liczyć ludzi
    const d0 = m.kol[0]?.[3] ?? 60; u(this.wyr.frequency, (1500 + 12500 * exp(-d0 / (26 - 12 * las))) * (1 - .4 * m.tyl), .2);
    this.osoby(m, t); for (const z of m.zm) this.zmiana(z, t); for (const z of m.ham) this.hamuje(z, t); for (const z of m.ok) this.okrzyk(z, t);
    u(this.odG.gain, .75 * las, .5); u(this.ec.gain, .3 * (1 - las) ** 2, .5);
    const pod = .5 + .28 * sin(t * .37) + .22 * sin(t * .83 + 1.3) * sin(t * .19), po = (1 - las) ** 1.5 * (.10 + .22 * pod * pod) * (1 + .5 * m.pust); for (const q of this.po) { u(q.x.gain, po * (1 + .35 * q.k * sin(t * .29)), .6); u(q.fl.frequency, 420 + 1500 * pod * pod, .6); } u(this.li.gain, las * (.012 + .03 * pod * pod), .6);
    // ptaki: dopiero gdy grupa odjedzie i nikt nie krzyczy
    const cisza = max(0, 1 - 3 * m.g) * max(0, 1 - 2.5 * max(E.hL || 0, E.hP || 0)); u(this.pt.gain, (m.siodlo ? .5 : .25) * las * cisza ** 2, 2.5);
    if (m.nap > .08 && m.siodlo) E.serce(.15 + .55 * m.nap, 112 + 56 * m.nap);
  }
  // Kto jest najbliżej, dostaje własny łańcuch, oddech i bębenek; zostaje na swoim miejscu, dopóki nie wypadnie wyraźnie dalej.
  osoby(m, t) {
    const { u, os, E } = this, K = m.kol, chce = K.slice(0, OBOK).map(k => k[0]), wolni = K.map(k => k[0]); for (const o of os) if (o.i >= 0 && !wolni.includes(o.i)) this.pusc(o, t);
    for (const i of chce) if (!os.some(o => o.i === i)) { let o = os.find(o => o.i < 0 && t > (o.od || 0)); if (!o) { const zb = os.filter(o => o.i >= 0 && !chce.includes(o.i)); if (zb.length) this.pusc(zb[0], t); continue; } this.wez(o, i); }
    for (const o of os) { const k = o.i < 0 ? null : K.find(k => k[0] === o.i); if (!k || !o.z?.length) continue; const [, x, y, d, v, kad, moc, st] = k, a = pol(d), luz = moc < 60; u(o.p.pan, .92 * y / sqrt(y * y + .2 * x * x + .4), .06); u(o.f.frequency, (1200 + 11500 * exp(-d / 13)) * (x < 0 ? .62 : 1), .1); u(o.g.gain, a, .1);
      u(o.l.gain, luz ? 0 : (.16 + .42 * min(1.4, moc / 420)) * o.sila, .08); u(o.z[0].playbackRate, ogr(kad / o.tempo, .6, 1.4), .2); const w = ogr(moc / 420, 0, 1.4); u(o.o.gain, (.06 + .62 * w * w) * (st === 1 || st === 2 ? 1.5 : 1) * (x < 0 ? 1.2 : .85) * o.pluca, .4); u(o.z[1].playbackRate, o.rytm * (.82 + .24 * w), .8); if (o.z[2]) { u(o.b.gain, luz && v > 1.5 ? .5 : 0, .04); u(o.z[2].playbackRate, ogr(v / 3.6, .5, 1.9), .06); } }
  }
  wez(o, i) { const h = hasz(i + .5), h2 = hasz(i + 40), b = this.E.b, la = b['p-lancuch' + (1 + floor(h * 3))], odd = b['p-oddech' + (1 + floor(h2 * 4))]; if (!la || !odd) return; const zr = (buf, d) => { const s = this.c.createBufferSource(); s.buffer = buf; s.loop = true; s.connect(d); s.start(0, Math.random() * buf.duration); return s; }; Object.assign(o, { i, tempo: 74 + 16 * h2, rytm: .86 + .3 * h, sila: .7 + .6 * h2, pluca: .55 + .8 * hasz(i + 80) }); o.z = [zr(la, o.l), zr(odd, o.o)]; if (this.E.beb) o.z.push(zr(this.E.beb[0].s.buffer, o.b)); for (const n of [o.p.pan, o.f.frequency, o.l.gain, o.o.gain, o.b.gain]) n._x = undefined; }
  pusc(o, t) { o.i = -1; o.od = t + .35; this.u(o.g.gain, 0, .07); for (const s of o.z || []) { s.stop(t + .4); s.onended = () => s.disconnect(); } o.z = []; }

  // jednorazowe: źródło w miejscu kolarza
  raz(buf, [x, y, d], glos, rate, { od = 0, dl, po = 0, f = 1, na = .004, zanik = .03, typ } = {}) { const c = this.c, t = c.currentTime + po, s = c.createBufferSource(), g = c.createGain(), fl = this.E.F('lowpass', (1200 + 12500 * exp(-d / 13)) * (x < 0 ? .6 : 1) * f, .5), p = c.createStereoPanner(); p.pan.value = .9 * y / sqrt(y * y + .2 * x * x + .4); s.buffer = buf; s.playbackRate.value = rate; let k = s; if (typ) { k = this.E.F(...typ); s.connect(k); } k.connect(fl); fl.connect(g); g.connect(p); p.connect(this.w); const D = dl ?? buf.duration / rate; g.gain.setValueAtTime(0, t); g.gain.setTargetAtTime(glos * pol(d), t, na); g.gain.setTargetAtTime(0, t + D - zanik * 2, zanik); s.start(t, od, D * rate + .3); s.stop(t + D + zanik * 3); s.onended = () => p.disconnect(); }
  zmiana([x, y, d, ile], t) { const b = this.E.b.bieg; if (!b) return; const r = los(.86, 1.2); for (let j = 0; j < ile; j++) this.raz(b, [x, y, d], los(.75, 1.15) * (j ? .7 : 1), r * los(.97, 1.03), { po: j * los(.09, .15) + los(0, .03) }); }
  // klamki: suchy szelest tarczy, u co trzeciego krótki pisk
  hamuje([x, y, d, s], t) { const b = this.E.b, dl = los(.25, .7); if (b.grys) this.raz(b.grys, [x, y, d], .9 * s, 1.5, { od: los(0, 3), dl, na: .03, zanik: .06, typ: ['bandpass', los(3300, 4600), .9] }); if (b['e-pisk'] && Math.random() < .4) this.raz(b['e-pisk'], [x, y, d], .5 * s, los(.95, 1.32), { od: los(0, .8), dl: dl * .8, na: .05, zanik: .05 }); }
  okrzyk([x, y, d, ktory, rate, g], t) { const b = this.E.b['p-glosy']; if (b) this.raz(b, [x, y, max(1.4, d)], 1.5 * g, rate, { od: ktory * .6 + .001, dl: .56 / rate, zanik: .02, f: .8 }); }
}
const pol = d => exp(-d / 70) / sqrt(1 + d * d / 2.25);

// kilkanaście pętli naraz, każda w swoim tempie i miejscu, policzone poza głównym wątkiem; głośność wyrównana do -20 dB
async function roj(L, sek, { od, do: d1, noga }) {
  const hz = 32000; let c; try { c = new OfflineAudioContext(2, hz * sek, hz); } catch { c = new OfflineAudioContext(2, 44100 * sek, 44100); }
  L.forEach((b, i) => { if (!b) return; const s = c.createBufferSource(), g = c.createGain(), p = c.createStereoPanner(); s.buffer = b; s.loop = true; s.playbackRate.value = los(od, d1); g.gain.value = los(.55, 1); p.pan.value = (i % 2 ? 1 : -1) * los(.35, 1); s.connect(g); if (noga) { const o = c.createOscillator(), a = c.createGain(); o.frequency.value = los(2.2, 2.9); a.gain.value = .3 * g.gain.value; o.connect(a); a.connect(g.gain); o.start(); } g.connect(p); p.connect(c.destination); s.start(0, Math.random() * b.duration); });
  const x = await c.startRendering(); let e = 0; const d = [x.getChannelData(0), x.getChannelData(1)]; for (const k of d) for (let i = 0; i < k.length; i += 7) e += k[i] * k[i]; const m = .1 / sqrt(e / (2 * d[0].length / 7) + 1e-12); for (const k of d) for (let i = 0; i < k.length; i++) k[i] *= m; return zapetl(x, .5);
}
// Pętla bez szwu: ucina ciszę dodaną przez mp3 i wtapia koniec w początek.
export function zapetl(b, x = .25) {
  const hz = b.sampleRate, d0 = b.getChannelData(0); let a = 0, k = d0.length; while (a < k && Math.abs(d0[a]) < 1e-4) a++; while (k > a && Math.abs(d0[k - 1]) < 1e-4) k--;
  const X = Math.min(Math.floor(x * hz), Math.floor((k - a) / 4)), n = k - a - X, w = new AudioBuffer({ length: n, numberOfChannels: b.numberOfChannels, sampleRate: hz });
  for (let c = 0; c < b.numberOfChannels; c++) { const z = b.getChannelData(c), y = w.getChannelData(c); y.set(z.subarray(a, a + n)); for (let i = 0; i < X; i++) { const u = i / X * Math.PI / 2; y[i] = z[a + i] * Math.sin(u) + z[a + n + i] * Math.cos(u); } } return w;
}
