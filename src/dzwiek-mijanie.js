// Mijanie: najbliżsi kolarze jako osobne źródła dźwięku. Z tyłu narasta szum opon i wolnobieg, przy uchu podmuch, potem dźwięk ucieka do przodu.
// W dół: guma, powietrze, niskie „wuu” wysokiej obręczy, cykanie piasty, tarcze przed zakrętem. Pod górę: łańcuch i oddech. Kto gdzie jest i jak szybko, liczy Sluch (dzwiek-tlum.js).
const { min, max, abs, exp, floor, sin, sqrt } = Math, ogr = (v, a, b) => min(b, max(a, v)), los = (a, b) => a + Math.random() * (b - a), hasz = i => { const x = sin(i * 91.7 + 13.1) * 43758.5453; return x - floor(x); };
const ILE = 5, pol = d => 1.9 * exp(-d / 45) / (1 + d * d / 2.6) ** .6, bok = (x, y) => .95 * y / sqrt(y * y + .22 * x * x + .25);
// Doppler z prawdziwej prędkości zbliżania. Przy kilku m/s różnicy to ledwie ćwierć tonu, więc wolne mijanie liczy się podwójnie, szybkie (kamera przy drodze) już nie.
export const doppler = vr => 1 - vr * (1 + 1 / (1 + (vr / 6) ** 2)) / 343;

export class Mijani {
  constructor(E) { this.E = E; this.os = []; this.w = E.w.mijani; this.cien = [0, 0]; this.scisk = 1; this.odP = -9; }
  gotowe() { const b = this.E.b; return this.E.beb && b.grys && b.wuu && b.lancuch && b['e-naped']; }
  zrob() { const { c, G, F } = this.E, p = c.createStereoPanner(); p.connect(this.w); const f = F('lowpass', 9000, .5, p), g = G(0, f), o = { i: -1, p, f, g, wolny: 0, z: {} }; for (const n of ['po', 'wu', 'b1', 'b2', 'la', 'od', 'ta']) o[n] = G(0, g); o.pf = F('bandpass', 1300, .5, o.po); o.tf = F('bandpass', 3900, 1, o.ta); return o; }
  wez(o, i, st) {
    const { c, b, beb } = this.E, zr = (buf, d, r = 1) => { const s = c.createBufferSource(); s.buffer = buf; s.loop = true; s.playbackRate.value = r; s.connect(d); s.start(0, Math.random() * buf.duration); return s; }, h = hasz(i + .3), h2 = hasz(i + 17), od = b['p-oddech' + (h2 < .5 ? 1 : 3)] || b['e-oddech'] || b.szum, la = b['p-lancuch2'] || b.lancuch, b1 = beb[1]?.s.buffer, b2 = beb[2]?.s.buffer; if (!st || ![od, la, b1, b2, b.szum, b.wuu, b.grys].every(Boolean)) return; Object.assign(o, { i, obr: .45 + .75 * h, pia: .7 + .5 * h2, rytm: .84 + .32 * h });
    o.z = { po: zr(b.szum, o.pf, 1 + h * .3), wu: zr(b.wuu, o.wu), b1: zr(b1, o.b1), b2: zr(b2, o.b2), la: zr(la, o.la), od: zr(od, o.od), ta: zr(b.grys, o.tf, 1.5) }; for (const n of ['po', 'wu', 'b1', 'b2', 'la', 'od', 'ta']) o[n].gain._x = undefined; for (const n of [o.p.pan, o.f.frequency]) { n._x = undefined; n.cancelScheduledValues(0); } o.p.pan.value = bok(st[1], st[2]); o.g.gain._x = undefined;
  }
  pusc(o, t) { o.i = -1; o.wolny = t + .5; this.E.u(o.g.gain, 0, .08); for (const s of Object.values(o.z)) { s.stop(t + .45); s.onended = () => s.disconnect(); } o.z = {}; }
  // m: migawka ze Sluchu; peleton: gra już Tlum, więc pojedynczych słychać dopiero, gdy robi się szybko
  klatka(m, peleton) {
    if (!this.gotowe()) return; const E = this.E, u = E.u.bind(E), t = E.c.currentTime, { os } = this, szybko = max(m.vj, m.kol[0]?.[4] || 0), ile = peleton ? ogr((szybko - 7) / 3, 0, 1) : 1, K = ile > 0 ? m.kol : [], chce = K.slice(0, ILE).map(k => k[0]);
    for (const o of os) if (o.i >= 0 && !K.some(k => k[0] === o.i)) this.pusc(o, t);
    for (const i of chce) if (!os.some(o => o.i === i)) { let o = os.find(o => o.i < 0 && t >= o.wolny); if (!o && os.length < ILE + 2) os.push(o = this.zrob()); if (!o) { const zb = os.find(o => o.i >= 0 && !chce.includes(o.i)); if (zb) this.pusc(zb, t); continue; } this.wez(o, i, K.find(k => k[0] === i)); }
    // cała grupa naraz to nie pięć razy głośniej, tylko gęściej: każdy cichnie z liczbą sąsiadów, a na wierzch wychodzi ten, kto właśnie jest najbliżej
    let tlok = 0; for (const k of K) tlok += exp(-((k[3] / 3.5) ** 2)); this.scisk += (1 / sqrt(1 + .8 * max(0, tlok - 1)) - this.scisk) * .12; const naj = pol(K[0]?.[3] ?? 9);
    const C = [0, 0]; for (const o of os) { if (o.i < 0) continue; const [, x, y, d, v, kad, moc, st, a, vr] = K.find(k => k[0] === o.i), R = ogr(doppler(vr), .8, 1.25), w = v / 19.4, luz = moc < 30, gora = ogr((9 - v) / 3, 0, 1), za = x < 0;
      u(o.p.pan, bok(x, y), .03); u(o.g.gain, pol(d) * ile * this.scisk * min(1, pol(d) / naj) ** .8 * (1 - .4 * ogr(x / 1.5, 0, 1) * ogr(1 - abs(vr) / 1.2, 0, 1) * ogr(1.2 - abs(y), 0, 1)), .06); /* jadę mu na kole: gra ciszej, inaczej po minucie męczy */ u(o.f.frequency, (1500 + 13000 * exp(-d / 13)) * (za ? .62 : 1), .06);
      u(o.po.gain, 1.15 * min(1.5, w ** 1.6), .1); u(o.pf.frequency, 900 + 1500 * w, .2); u(o.z.po.playbackRate, (.8 + .4 * min(1.3, w)) * R, .04);
      u(o.wu.gain, o.obr * .3 * min(1.5, w * w), .1); u(o.z.wu.playbackRate, ogr(v / 15, .3, 1.8) * R, .04);
      const mx = ogr(Math.log2(max(v, 4) / 7.6) / 1.03, 0, 1), bg = luz && v > 1.5 ? 3.2 * o.pia * ogr(.4 + .7 * w, 0, 1.2) : 0; u(o.b1.gain, bg * sqrt(1 - mx), .05); u(o.b2.gain, bg * sqrt(mx), .05); u(o.z.b1.playbackRate, ogr(v / 7.6, .4, 1.8) * R, .04); u(o.z.b2.playbackRate, ogr(v / 15.5, .4, 1.8) * R, .04);
      u(o.la.gain, luz ? 0 : (.16 + .4 * min(1.4, moc / 420)) * (1 - .35 * min(1, w)), .08); u(o.z.la.playbackRate, ogr((kad || 80) / 84, .6, 1.4) * R, .1); const wy = ogr(moc / 420, 0, 1.3); u(o.od.gain, gora * (.05 + .5 * wy * wy) * (st === 1 ? 1.5 : 1) * (za ? 1.2 : .85), .4); u(o.z.od.playbackRate, o.rytm * (.84 + .22 * wy), .8);
      const ha = v > 4 ? ogr((-a - 1.1) / 3, 0, 1) : 0; u(o.ta.gain, ha * 1.5, .05); if (ha > .45 && !o.ham && d < 14 && t - (o.piT || -9) > 4) { o.piT = t; if (hasz(o.i + floor(t)) < .55) this.pisk(x, y, d, ha); } o.ham = ha > .3;
      // kolarz obok ucha zasłania je przed wiatrem: na chwilę robi się miejsce na jego dźwięk
      const k = y > 0 ? 1 : 0; C[k] = max(C[k], exp(-(((x - .3) / 1.1) ** 2)) * ogr((2.6 - abs(y)) / 1.6, 0, 1)); }
    this.cien = C; if (m.siodlo) { E.cien = C; } else E.cien = [0, 0]; for (const z of m.mij) if (t - this.odP > .22) { this.odP = t; this.podmuch(z, m.siodlo, .35 + .65 * this.scisk); }
  }
  // Podmuch w chwili mijania: uderzenie powietrza trwa tyle, ile rower mija ucho; rośnie z prędkością, różnicą prędkości i bliskością
  podmuch([x, y, d, vw, v], siodlo, ile = 1) {
    const E = this.E, { c, b, G, F } = E, t = c.currentTime, S = ogr((max(v, siodlo ? this.E.v : v) / 19.4) ** 1.8, 0, 1.5) * ogr(.25 + vw / 5, .3, 1.5) / (1 + max(0, d - .7) ** 2 * .45), T = ogr(2 / max(vw, 1), .16, .75); if (S < .05 || !b.szum) return; const s = c.createBufferSource(), g = G(0), p = c.createStereoPanner(), st = Math.sign(y) || 1; s.buffer = b.szum; s.playbackRate.value = los(.85, 1.1);
    const dol = F('lowpass', 240, .7, G(1.5, g)), sr = F('bandpass', 900, .6, G(2.1, g)), go = F('highpass', 2600, .5, G(1.1, g)); for (const f of [dol, sr, go]) s.connect(f); sr.frequency.setValueAtTime(1500, t); sr.frequency.exponentialRampToValueAtTime(520, t + T * 1.6); g.connect(p); p.connect(this.w); p.pan.setValueAtTime(st * .95, t); p.pan.linearRampToValueAtTime(st * .4, t + T * 2);
    g.gain.setTargetAtTime(S * 1.5 * ile, t, T * .12); g.gain.setTargetAtTime(0, t + T * .6, T * .36); s.start(t, los(0, 4), T * 3 + .3); s.onended = () => p.disconnect();
  }
  pisk(x, y, d, s) { const { c, b, G } = this.E, t = c.currentTime; if (!b['e-pisk']) return; const q = c.createBufferSource(), p = c.createStereoPanner(), g = G(0, this.E.F('lowpass', 1500 + 9000 * exp(-d / 13), .5, p)), dl = los(.35, .9); q.buffer = b['e-pisk']; q.playbackRate.value = los(1, 1.25); q.connect(g); p.pan.value = bok(x, y); p.connect(this.w); g.gain.setTargetAtTime(.55 * s * pol(d), t, .06); g.gain.setTargetAtTime(0, t + dl, .07); q.start(t, los(0, .7), dl + .4); q.onended = () => p.disconnect(); }
}
