// Szkielet kolarza na rowerze szosowym: z kilku liczb (postawa, kąt korby, hamulce, skręt) liczy macierze wszystkich kości.
// Nogi i ręce to dwa odcinki rozpięte między stawem a pedałem albo chwytem (IK), reszta to odchylenia od pozy spoczynkowej z pliku.
const BB = [0, .27, -.029], TYL = [0, .34, .37], PRZ = [0, .34, -.629], GLO = [0, .885, -.4155], OSK = [0, .956, .2935], KOR = .1725, ST = Math.PI / 180;
const { sin, cos, sqrt, max, min, hypot } = Math, od = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], il = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], we = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], jd = a => { const l = hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, dod = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], lerp = (a, b, t) => a + (b - a) * t, mix = (a, b, t) => a.map((x, i) => lerp(x, b[i], t));
// macierze 3x3 kolumnami
const mm = (a, b) => { const o = new Array(9); for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) o[c * 3 + r] = a[r] * b[c * 3] + a[3 + r] * b[c * 3 + 1] + a[6 + r] * b[c * 3 + 2]; return o; }, mv = (a, v) => [a[0] * v[0] + a[3] * v[1] + a[6] * v[2], a[1] * v[0] + a[4] * v[1] + a[7] * v[2], a[2] * v[0] + a[5] * v[1] + a[8] * v[2]], mt = a => [a[0], a[3], a[6], a[1], a[4], a[7], a[2], a[5], a[8]];
const Rx = k => [1, 0, 0, 0, cos(k), sin(k), 0, -sin(k), cos(k)], Ry = k => [cos(k), 0, -sin(k), 0, 1, 0, sin(k), 0, cos(k)], Rz = k => [cos(k), sin(k), 0, -sin(k), cos(k), 0, 0, 0, 1], JED = Rx(0);
const Ro = (o, k) => { const c = cos(k), s = sin(k), t = 1 - c, [x, y, z] = o; return [t * x * x + c, t * x * y + s * z, t * x * z - s * y, t * x * y - s * z, t * y * y + c, t * y * z + s * x, t * x * z + s * y, t * y * z - s * x, t * z * z + c]; };
const rama = (o, b) => { o = jd(o); b = jd(dod(b, o, -il(b, o))); return [...o, ...b, ...we(o, b)]; };
// Postawy: biodra y z · pochylenie miednicy, brzucha, klatki, karku, głowy względem siedzenia na klamkach (stopnie) · łokieć w bok, w dół, w tył · kolana w bok · barki do przodu
export const POSTAWY = {
  siedzi:   [1.070, .168,   2,   3,   3,  -3,  -7, .75, -.66, .10, -.02, 0],
  dolny:    [1.066, .179,  10,  15,  17,   3,  -7, .70, -.66, .16, -.02, 2],
  schowany: [1.058, .206,  21,  28,  29,  10,  -4, .34, -.90, .20, -.10, 5],
  stojka:   [1.118, -.055, -1,  -3,  -4,  -4,  -5, .84, -.50, .22, -.03, 0],
  luz:      [1.070, .174,  -4,  -7, -11, -11,  -5, .62, -.75, .10,  .10, -3],
  triumf:   [1.070, .176, -16, -28, -40, -30, -10, .60, -.30, .60,  .06, -8],
};
// Chwyty prawej ręki: nadgarstek, kierunek dłoni, kierunek od małego palca do wskazującego, dogięcie wskazującego i pozostałych (dwa stawy)
const CHWYTY = { klamki: null, dolny: [[.2310, .8960, -.5010], [-.08, -.20, -1], [-.30, .95, .05], [-14, -44], [16, 14]], gora: [[.118, .9880, -.4640], [.02, -.20, -1], [-1, .16, 0], [26, 20], [2, 0]], wiwat: [[.50, 1.93, -.10], [.34, 1, -.12], [-1, .30, .25], [-14, -28], [-40, -48]] };
export class Szkielet {
  constructor(j) {
    this.nr = Object.fromEntries([...j.kosci.map(k => k.n), ...j.rower].map((n, i) => [n, i])); this.k = j.kosci; this.o0 = j.kosci.map(k => k.o); this.F0t = j.kosci.map(k => mt(k.F)); this.F0 = j.kosci.map(k => k.F); this.ile = j.kosci.length + j.rower.length;
    const o = n => this.o0[this.nr[n]]; this.bio0 = mix(o('udoL'), o('udoP'), .5); this.gl0 = j.glowa; this.B = {};
    for (const s of 'LP') { const x = s === 'P' ? 1 : -1; this.B[s] = { x, u1: hypot(...od(o('podudzie' + s), o('udo' + s))), u2: hypot(...od(o('stopa' + s), o('podudzie' + s))), r1: hypot(...od(o('przed' + s), o('ramie' + s))), r2: hypot(...od(o('dlon' + s), o('przed' + s))), dl: this.F0[this.nr['dlon' + s]] }; }
    this.b = mix(o('ramieL'), o('ramieP'), .5);
  }
  kosc(out, i, A, o, o0) { const t = od(o, mv(A, o0)); out.set([A[0], A[1], A[2], 0, A[3], A[4], A[5], 0, A[6], A[7], A[8], 0, t[0], t[1], t[2], 1], i * 16); }
  // p: { postawa: 12 liczb, chwyt: {nazwa: udział}, f korba, kolo, przech (kołysanie ramy), ster, ham:[lewy, prawy], stoi, glowa:[obrót, skłon, przechył], bok, oddech, siodlo }
  licz(p, out) {
    const { nr, o0, B } = this, q = p.postawa, S = Rz(p.przech || 0), K = (n, A, o) => this.kosc(out, nr[n], A, o, o0[nr[n]]), R = (n, A, o, o0_) => this.kosc(out, nr[n], A, o, o0_), st = p.stoi || 0, si = p.siodlo || 0;
    // rower
    R('rama', S, [0, 0, 0], [0, 0, 0]); const Ks = mm(S, Ro(OSK, p.ster || 0)), gl = mv(S, GLO), zK = v => dod(gl, mv(Ks, od(v, GLO))); R('kier', Ks, gl, GLO); R('przod', mm(Ks, Rx(p.kolo || 0)), zK(PRZ), PRZ); R('tyl', mm(S, Rx(p.kolo || 0)), mv(S, TYL), TYL);
    const aP = p.f + 4.712389; R('korba', mm(S, Rx(Math.PI / 2 - aP)), mv(S, BB), BB); for (const s of 'LP') { const x = B[s].x, z0 = [x * .203, .938, -.660]; R('klamka' + s, mm(Ks, Rx(-.26 * (p.ham ? p.ham[x > 0 ? 1 : 0] : 0))), zK(z0), z0); }
    // tułów: biodra trochę pracują razem z korbą, w stójce wyraźnie
    const fala = sin(aP - .35), kol = p.kol ?? 1, H = [(p.bok || 0) * .5 - (.004 + .020 * st) * fala * kol, q[0] + .010 * st * cos(2 * aP) * kol, q[1]], Am = mm(Ry((.016 + .05 * st) * fala * kol), mm(Rz((-.018 - .035 * st) * fala * kol - (p.zg || 0) * .03), Rx(-q[2] * ST)));
    let oM = dod(H, mv(Am, od(o0[nr.miednica], this.bio0))); const dz = (n, A, r, Ar, or) => dod(or, mv(Ar, od(o0[nr[n]], o0[nr[r]]))), od_ = p.oddech || 0, zg = p.zg || 0;
    const Ab = mm(Rz(-zg * .045), Rx(-(q[3] + od_ * .6) * ST)), Ak = mm(Ry(-(.012 + .035 * st) * fala * kol - zg * .05), mm(Rz(-zg * .07 + (p.garb || 0) * fala), Rx(-(q[4] - od_) * ST)));
    let oB = dz('brzuch', Ab, 'miednica', Am, oM), oK = dz('klatka', Ak, 'brzuch', Ab, oB); const g = p.glowa || [0, 0, 0], Asz = mm(Ry(g[0] * .45), mm(Rz(g[2] * .5), Rx(-(q[5] + g[1] * .45) * ST))), Agl = mm(Ry(g[0]), mm(Rz(g[2]), Rx(-(q[6] + g[1]) * ST)));
    const barki = {}; for (const s of 'LP') { const Ao = mm(Ak, Ry(B[s].x * (q[11] + od_ * .5) * ST)), oO = dz('obojczyk' + s, Ao, 'klatka', Ak, oK); barki[s] = { Ao, oO, S: dod(oO, mv(Ao, od(o0[nr['ramie' + s]], o0[nr['obojczyk' + s]]))) }; }
    let As_ = Asz, Ag_ = Agl, Ak_ = Ak; const no = (p.nogi || [0, 0, 0]).map(v => v * si);
    if (si) { // z siodła barki stoją pod okiem i obracają się ze wzrokiem, żeby skraj rękawa nigdy nie wszedł w kadr; biodra i brzuch zostają na siodle, za kadrem
      const m = mix(barki.L.S, barki.P.S, .5), c = mix(m, p.oko, si), Y = Ry(-(p.wzrok || 0) * si), prz = v => dod(c, mv(Y, od(v, m))); oK = prz(oK); Ak_ = mm(Y, Ak); As_ = mm(Y, Asz); Ag_ = mm(Y, Agl); for (const s of 'LP') { barki[s].oO = prz(barki[s].oO); barki[s].S = prz(barki[s].S); barki[s].Ao = mm(Y, barki[s].Ao); } const bi_ = p.biodra || [0, 0, 0]; oM = dod(oM, bi_, si); oB = dod(oB, bi_, si); }
    K('miednica', Am, oM); K('brzuch', Ab, oB); K('klatka', Ak_, oK); const oS = dz('szyja', As_, 'klatka', Ak_, oK); K('szyja', As_, oS); K('glowa', Ag_, dz('glowa', Ag_, 'szyja', As_, oS)); this.okoS = dod(oS, mv(Ag_, od([0, 1.515, -.46], o0[nr.szyja])));
    for (const s of 'LP') {
      // ręka
      const { x, r1, r2, u1, u2, dl } = B[s], { Ao, oO, S: Sb } = barki[s]; K('obojczyk' + s, Ao, oO); let W = [0, 0, 0], o = [0, 0, 0], bo = [0, 0, 0], w1 = 0, w2 = 0, p1 = 0, p2 = 0;
      for (const n in p.chwyt) { const u = p.chwyt[n]; if (u < .001) continue; const c = CHWYTY[n], M = n === 'wiwat' ? JED : Ks, z = v => mv(M, [v[0] * x, v[1], v[2]]); if (!c) { W = dod(W, zK(o0[nr['dlon' + s]]), u); o = dod(o, mv(Ks, dl.slice(0, 3)), u); bo = dod(bo, mv(Ks, dl.slice(3, 6)), u); } else { W = dod(W, n === 'wiwat' ? [c[0][0] * x, c[0][1], c[0][2]] : zK([c[0][0] * x, c[0][1], c[0][2]]), u); o = dod(o, z(c[1]), u); bo = dod(bo, z(c[2]), u); w1 += c[3][0] * u; w2 += c[3][1] * u; p1 += c[4][0] * u; p2 += c[4][1] * u; } }
      if (p.lukChwytu) W = dod(W, [x * .03 * p.lukChwytu, .022 * p.lukChwytu, 0]);
      const Fd = rama(o, bo), Ad = mm(Fd, this.F0t[nr['dlon' + s]]); let d = od(W, Sb), l = hypot(...d); const sk = max(1, l / ((r1 + r2) * .985)), a1 = r1 * sk, a2 = r2 * sk; d = jd(d); const e = (a1 * a1 - a2 * a2 + l * l) / (2 * l), h = sqrt(max(0, a1 * a1 - e * e)), bi = [q[7] * x, q[8], q[9]], pb = jd(dod(bi, d, -il(bi, d))), E = dod(dod(Sb, d, e), pb, h), zz = we(pb, d), zn = il(we(od(E, Sb), od(W, E)), zz) < 0 ? zz.map(v => -v) : zz;
      const rozc = (F, A0) => mm(sk > 1.001 ? F.map((v, i) => i < 3 ? v * sk : v) : F, A0), F1 = rama(od(E, Sb), zn), F2 = rama(od(W, E), zn); K('ramie' + s, rozc(F1, this.F0t[nr['ramie' + s]]), Sb); const A2 = rozc(F2, this.F0t[nr['przed' + s]]); K('przed' + s, A2, E);
      { const u = F2.slice(0, 3), b0 = mv(mm(F2, this.F0t[nr['przed' + s]]), dl.slice(3, 6)), b1 = Fd.slice(3, 6), v0 = jd(dod(b0, u, -il(b0, u))), v1 = jd(dod(b1, u, -il(b1, u))), kt = Math.atan2(il(we(v0, v1), u), il(v0, v1)); K('nadg' + s, mm(Ro(u, kt * .55), A2), dod(E, mv(mm(Ro(u, kt * .55), A2), od(o0[nr['nadg' + s]], o0[nr['przed' + s]])))); }
      K('dlon' + s, Ad, W); const hm = p.ham ? p.ham[x > 0 ? 1 : 0] : 0; for (const [a, b, k1, k2] of [['wsk1', 'wsk2', w1 + hm * 10, w2 + hm * 16], ['pal1', 'pal2', p1, p2]]) { const i1 = nr[a + s], i2 = nr[b + s], Aa = mm(Ad, Ro(this.F0[i1].slice(3, 6), -x * k1 * ST)), oa = dod(W, mv(Ad, od(o0[i1], o0[nr['dlon' + s]]))), Ac = mm(Aa, Ro(this.F0[i2].slice(3, 6), -x * k2 * ST)); K(a + s, Aa, oa); K(b + s, Ac, dod(oa, mv(Aa, od(o0[i2], o0[i1])))); }
      // noga: stopa pochyla się z kątem korby, kolano wynika z długości uda i podudzia
      const a = p.f + (x > 0 ? 4.712389 : 1.570796), pal = (19 - 11 * cos(a - 1.4) + 5 * st * sin(a) + (p.pieta || 0)) * ST, As = mm(S, Rx(-(pal - .0997))), pe = mv(S, dod(BB, [x * .127, KOR * cos(a), -KOR * sin(a)])), Wk = dod(pe, mv(As, [-x * .009, .108, .118])); K('stopa' + s, As, Wk); { const e0 = [x * .0705, BB[1], BB[2] - x * KOR]; R('pedal' + s, As, mv(S, dod(BB, [x * .0705, KOR * cos(a), -KOR * sin(a)])), e0); }
      const Hb = dod(oM, mv(Am, od(o0[nr['udo' + s]], o0[nr.miednica]))); d = od(Wk, Hb); l = hypot(...d); const sn = max(1, l / ((u1 + u2) * .992)), b1 = u1 * sn, b2 = u2 * sn; d = jd(d); const en = (b1 * b1 - b2 * b2 + l * l) / (2 * l), hn = sqrt(max(0, b1 * b1 - en * en)), bk = [x * q[10] - zg * .10 * (x * zg > 0 ? 1.6 : .3), .4, -1], pn = jd(dod(bk, d, -il(bk, d))), Kn = dod(dod(dod(Hb, d, en), pn, hn), no); let zk = we(pn, d); if (zk[0] < 0) zk = zk.map(v => -v);
      const noga = (n, A, C, u) => K(n + s, mm(rama(od(C, A), zk).map((v, i) => i < 3 && si ? v * hypot(...od(C, A)) / u : v), this.F0t[nr[n + s]]), A); noga('udo', Hb, Kn, u1); noga('podudzie', Kn, Wk, u2); // z siodła kolana są bliżej kierownicy, więc uda się wydłużają if (p.diag) (p.diag[s] = { kolano: Kn, biodro: Hb, lokiec: E, bark: Sb, nadg: W, sn, sk, zgK: 180 - Math.acos(max(-1, min(1, il(jd(od(Hb, Kn)), jd(od(Wk, Kn)))))) / ST, zgL: 180 - Math.acos(max(-1, min(1, il(jd(od(Sb, E)), jd(od(W, E)))))) / ST });
    }
    return out;
  }
}
