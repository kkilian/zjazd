// Wyścig bez grafiki: boty jadą każdym typem kolarza w kilku stylach. node tools/test_wyscig.mjs [ziaren] [typ] ; SLAD=1 pokazuje jeden przejazd
import fs from 'fs'; import zlib from 'zlib'; import { Droga, Rower, vBezp, G, KOLARZE, wTlumie } from '../src/fizyka.js'; import { Wyscig, KOMUNIKATY } from '../src/wyscig.js';
const GRA = new URL('../build/gra/', import.meta.url).pathname;
function plik(n) { const b = zlib.gunzipSync(fs.readFileSync(GRA + n)), nh = b.readUInt32LE(0), j = JSON.parse(b.subarray(4, 4 + nh)), dd = j.dane.find(q => q.n === 'droga'), p0 = 4 + nh + dd.o; return { j, d: new Float32Array(b.buffer.slice(b.byteOffset + p0, b.byteOffset + p0 + dd.k[0] * dd.k[1] * 4)) }; }
// prawdziwa trasa albo, dopóki jej nie ma, Stelvio z doklejonym podjazdem
export function trasa() {
  if (!process.env.SZTUCZNA && fs.existsSync(GRA + 'teren-ucieczka.dat')) { const { j, d } = plik('teren-ucieczka.dat'); return { dr: new Droga(d, j.meta, j.agrafki), start: j.start, szczyt: j.szczyt, nazwa: 'teren-ucieczka.dat' }; }
  const { j, d } = plik('teren.dat'), od = 46, L = 1060, wyn = new Float32Array((L + d.length / 7 - od) * 7), k = new Float32Array(L), sl = new Float32Array(L);
  for (let i = 0; i < L; i++) { sl[i] = i > L - 45 ? 0 : .088 + .018 * Math.sin(i / 90) + (i > 480 && i < 620 ? .012 : 0); } for (const [s, z] of [[270, 1], [560, -1], [800, 1]]) for (let i = -9; i <= 9; i++) { k[s + i] = z * .155 * Math.cos(i / 9.5 * Math.PI / 2) ** .5; } for (const s of [270, 560, 800]) for (let i = -14; i <= 14; i++) sl[s + i] = .05;
  let [x, y, z, th] = d.subarray(od * 7, od * 7 + 4); for (let i = L - 1; i >= 0; i--) { th -= k[i]; x -= Math.cos(th); z -= Math.sin(th); y -= sl[i]; wyn.set([x, y, z, th, k[i], 2.9 + .3 * Math.sin(i / 40), 0], i * 7); }
  wyn.set(d.subarray(od * 7), L * 7); const p = L - od; return { dr: new Droga(wyn, j.meta + p, [270, 560, 800, ...j.agrafki.map(a => a + p)]), start: 60, szczyt: L - 25, nazwa: 'sztuczny podjazd + teren.dat' };
}
const { dr, start, szczyt, nazwa } = trasa(), VB = (dr.tlum = [{ od: szczyt - 170, do: szczyt - 12, pol: 1.7 }], Float32Array.from({ length: dr.n }, (_, i) => vBezp(dr, i)));
const kat = a => Math.atan2(Math.sin(a), Math.cos(a));
// kieruje jak człowiek klawiszami: skręt 0/1, cel przed kołem; z = odwaga w zakrętach, sch = chowanie się
const jedz = (z, sch) => (r, w) => {
  const pod = r.s < szczyt, L = Math.max(pod ? 4 : 5, r.v * .75), c = dr.wez(r.s + L, {}); let cel = 1 + Math.sign(c.k) * Math.min(1, Math.abs(c.k) * 14) * .9; const ry = w.ry;
  if (pod) { let k = null; for (const o of ry) { const d = o.s - r.s; if (d > .5 && d < 9 && o.tryb !== 'zmiana' && (!k || o.s < k.s)) k = o; } if (w.w.tryb === 'ciagnie' && w.w.s > r.s) k = w.w; cel = k ? k.off : clamp(1 - c.k * 5, -1.5, 1.8); } 
  if (r.omija) { let k = null; for (const o of ry) { const d = o.s - r.s; if (d > .3 && d < 7 && (!k || o.s < k.s)) k = o; } if (k && Math.abs(cel - k.off) < 1.1) cel = k.off + (k.off > 0 ? -1.2 : 1.2); }
  cel = clamp(cel, -(c.hw - .7), c.hw - .7); if (wTlumie(dr, r.s + L)) cel = clamp(cel, -.9, .9);
  const p = dr.punkt(r.s + L, cel, {}), e = kat(Math.atan2(p.pz - r.z, p.px - r.x) - r.th), f = Math.atan(2 * Math.sin(e) / L * Math.max(r.v * r.v, 5.2) / G) - r.fi, vb = VB[Math.floor(r.s + 2)] * z;
  return { skret: Math.abs(f) < .06 ? 0 : Math.sign(f), przod: !pod && r.v > vb * 1.05 ? 1 : 0, tyl: !pod && r.v > vb ? 1 : 0, tuck: !pod && sch && r.v < vb - 1 && r.v > 10, pedal: 0, vb };
};
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
// Ile nóg i kiedy: to jest cała różnica między stylami. .5 = trzyma klawisz (swoje tempo), 1 = stuka najmocniej, calosc = Shift, winda = gdzie naciska E (metry od startu).
const wDol = (r, q, prog) => r.v > q.vb - 1 ? 0 : r.v < r.typ.obroty + 2 && r.nogi > prog && !r.pusto && r.bomba <= 0 ? 1 : .5;
const kogo = w => w.ry.filter(r => r.atak && r.s > w.ja.s - 3 && r.s - w.ja.s < 16)[0], ATAK = { goral: 300, wszechstronny: 270, zjazdowiec: 190 };
const madrze = (r, w, q) => r.s < szczyt ? { pedal: (r.s > szczyt - ATAK[w.typ.id] && r.nogi > .05 || (w.typ.id !== 'zjazdowiec' && r.nogi > .55 && kogo(w))) && !r.pusto ? 1 : .5 } : { pedal: wDol(r, q, r.s > dr.meta - 1000 ? .02 : .15) };
const poczatek = (r, w, q, t) => t % 23 < 1.5 ? {} : { pedal: r.s < szczyt ? (r.nogi > .5 && t % 40 < 8 ? .8 : .5) : r.v > q.vb - 2 || r.v > 12 ? 0 : .5 };
const DOBRY = { z: 1.15, sch: true, o: .18 }, SLABY = { z: .97, sch: false, o: .36 };
const STYLE = {
  mądry: { ...DOBRY, moc: madrze },
  'mądry + Winda': { ...DOBRY, moc: madrze, winda: { goral: [240, 500, 690], wszechstronny: [240, 500, 690], zjazdowiec: [240, 500, 760] } },
  'całość na premię': { ...DOBRY, moc: (r, w, q) => r.s > szczyt - 225 && r.s < szczyt + 3 && r.bomba <= 0 && w.premia === null ? { pedal: .5, calosc: true } : madrze(r, w, q) },
  zwykły: { z: 1.05, sch: true, o: .25, moc: (r, w, q) => r.s < szczyt ? { pedal: (r.nogi > .4 && kogo(w) || r.s > szczyt - 260 && r.nogi > .15) && !r.pusto ? .85 : .5 } : { pedal: Math.min(.8, wDol(r, q, .25)) } },
  'zwykły + Winda': { z: 1.05, sch: true, o: .25, moc: (r, w, q, t) => STYLE.zwykły.moc(r, w, q, t), winda: { goral: [240, 500, 760], wszechstronny: [240, 500, 760], zjazdowiec: [240, 500, 760] } },
  początkujący: { ...SLABY, moc: poczatek },
  'pocz. + Winda': { ...SLABY, moc: poczatek, winda: { goral: [120, 500, 750], wszechstronny: [120, 500, 750], zjazdowiec: [120, 500, 750] } },
  'tylko trzyma ↑': { ...DOBRY, moc: (r, w, q) => ({ pedal: .5 }) },
  'ciągle mocniej': { ...DOBRY, moc: () => ({ pedal: 1 }) },
};
export function przejazd(typ, styl, ziarno, poz = 0, slad = null) {
  const S = STYLE[styl], g = jedz(S.z * (1 + ((ziarno * 37) % 11 - 5) * .004), S.sch), r = new Rower(dr, typ), w = new Wyscig(dr, null, { id: 'test', szczyt, typ, ziarno }), dt = 1 / 120, kol = [], st = {}, radio = []; w.poz = poz; r.reset(start); w.nowy(start, r, ziarno);
  let t = 0, we = { skret: 0, przod: 0, tyl: 0, pedal: 0, tuck: false, calosc: false }, n = 0, up = 0, lid = null, kand = null, kandT = 0, zmian = 0, widac = 0, dolT = 0, tSz = null, nak = 0, ost = 0, kl = 0, tk = 0, gora = null, stan = null, zj = 0, nogi = 1, pSz = 0, minPel = 99, klN = 0, klS = 0, sam = 0, podT = 0;
  while (r.s < dr.meta && t < 1100) {
    if (n % 6 === 0) { const q = g(r, w), a = S.moc(r, w, q, t); q.pedal = a.pedal || 0; q.calosc = !!a.calosc; r.omija = (q.pedal > .6 || q.calosc) && r.s < szczyt; if (S.winda) for (const x of S.winda[typ]) if (r.s > start + x && !st[x]) { st[x] = 1; w.pomoc(); } kol.push([t + S.o, q]); } while (kol.length && kol[0][0] <= t) we = kol.shift()[1];
    r.krok(dt, we); t += dt;
    if (n++ % 2) { const a = performance.now(); w.klatka(dt * 2, r, t, true); kl += performance.now() - a; tk++; const k = w.radio(); if (k) radio.push(`${t.toFixed(0)}s ${k.klucz}: ${k.tekst}`);
      { let l = w.jada[0]; for (const x of w.jada) if (x.s > l.s) l = x; if (l !== kand) { kand = l; kandT = 0; } else if ((kandT += dt * 2) > 1 && l !== lid) { if (lid) zmian++; lid = l; } if (r.s > szczyt + 200) { dolT++; if (Math.min(w.przod?.sek ?? 99, w.tyl?.sek ?? 99) < 4) widac++; } }
      if (r.s < szczyt) { podT++; if (!w.ry.some(a => Math.abs(a.s - r.s) < 14)) sam++; }
      for (let i = 0; i < 7; i++) for (let j = i + 1; j < 7; j++) { const A = w.wsz[i], B = w.wsz[j]; if (Math.abs(A.s - B.s) < 1.5 && Math.abs(A.off - B.off) < .42) nak += dt * 2; } }
    if (tSz === null && r.s >= szczyt) { tSz = t; nogi = r.nogi; pSz = w.peloton.sek; gora = w.jada.map(a => `${a.nazwa} ${((a.s - r.s)).toFixed(0)}m n${a.nogi.toFixed(2)}`).join(', '); stan = w.miejsce; zj = Math.min(...w.ry.filter(a => a.typ === 'zjazdowiec').map(a => a.s < r.s ? t - w.kiedy(w.ja, a.s) : -(t - w.kiedy(a, r.s)))); }
    if (r.upadek) { up++; const s = r.s; for (let i = 0; i < 30; i++) { t += .05; w.klatka(.05, r, t, true); } r.reset(s, .8); r.v = s < szczyt ? 4 : Math.max(5, Math.min(11, vBezp(dr, s) * .7)); if (up > 30) break; }
    minPel = Math.min(minPel, w.peloton.sek); if (r.s > szczyt + 400) { klN++; klS += w.klasa; }
    if (slad && t > ost) { ost += slad; console.log(`${t.toFixed(0).padStart(4)}s ${String(Math.round(r.s - start)).padStart(5)}m ${(r.v * 3.6).toFixed(0).padStart(3)} km/h nogi ${r.nogi.toFixed(2)} kolo ${r.oslona.toFixed(1)} off ${r.off.toFixed(1)} pel ${w.peloton.sek.toFixed(0)} m${w.miejsce} ${r.naKole || ''} gl${r.glebia.toFixed(1)} bo${r.bomba.toFixed(0)} su${r.sufit.toFixed(2)} W:${w.w.tryb} ${(w.w.s - r.s).toFixed(1)}/${w.w.off.toFixed(1)} | ` + w.ry.map(a => `${a.nazwa.slice(0, 4)} ${(a.s - r.s).toFixed(0).padStart(4)}m ${(a.v * 3.6).toFixed(0)} ${a.nogi.toFixed(2)} ${a.bomba > 0 ? 'BOMBA' : a.stojka ? 'STOJKA' : a.s < szczyt ? a.tryb : a.atak ? 'ATAK' : ''}/${a.off.toFixed(1)}`).join(' | ')); }
  }
  w.klatka(1 / 240, r, t, true); for (let i = 0, x = t; i < 240; i++) w.klatka(1 / 60, r, x += 1 / 60, true); const wy = w.wynik(), fin = Math.min(...w.ry.map(a => Math.abs((a.t ?? 1e9) - w.ja.t))); return { sam: sam / podT, fin, zmian, widac: widac / dolT, m: wy.miejsce, t, tSz, pod: tSz, premia: wy.premiaMiejsce, pel: w.peloton.sek, zl: wy.peleton, minPel, pSz, up, strata: wy.strata, zdanie: wy.zdanie, radio, nak, stan, zj, klasa: klS / klN, wPel: w.ry.filter(a => a.wP).length, ms: kl / tk, gora, nogi, w, r };
}
const sr = (a, f) => a.reduce((s, x) => s + f(x), 0) / a.length, mm = t => `${Math.floor(t / 60)}:${String(Math.round(t % 60)).padStart(2, '0')}`;
if (import.meta.url !== 'file://' + process.argv[1]) { /* tylko funkcje */ } else if (process.env.SLAD) { const [typ, styl, z] = [process.argv[3] || 'wszechstronny', process.argv[4] || 'mądry', +(process.argv[2] || 1)], a = przejazd(typ, styl, z, +(process.env.POZ || 0), +process.env.SLAD); console.log(a.gora); console.log(a.radio.join('\n')); console.log(a.w.wynik().tabela.map(q => `${q.miejsce}. ${q.nazwa} +${q.strata.toFixed(1)}`).join('  ')); console.log(a.zdanie, '| nakładanie', a.nak.toFixed(2), 's | klatka', a.ms.toFixed(4), 'ms'); }
else {
  const K = Object.entries(KOMUNIKATY), zle = K.filter(([, t]) => t.length > 60 || t.includes('—')); if (K.length > 125 || zle.length) throw new Error(`radio: ${K.length} zdań, do poprawy: ${zle.map(k => k[0])}`);
  const ile = +(process.argv[2] || 12), typy = process.argv[3] ? process.argv[3].split(',') : Object.keys(KOLARZE), P = +(process.env.POZ || 0); console.log(`${nazwa}: ${dr.n} m, start ${start}, szczyt ${szczyt}, meta ${dr.meta}, poziom ${P}, ziaren ${ile}`);
  console.log('typ            sposób             śr.miejsce  wygrane  premia  podjazd  całość  do 1.  peleton szczyt/meta (złap.)  nogi/miejsce/do zjazdowców na szczycie  upadki  nakł. s  ms/kl  klasa  rywali w peletonie  ktoś w 2 s na mecie  zmian prowadzącego  ktoś w zasięgu na zjeździe');
  for (const typ of typy) for (const styl of Object.keys(STYLE)) { const W = []; for (let z = 1; z <= ile; z++) W.push(przejazd(typ, styl, z, P)); console.log(`${typ.padEnd(14)} ${styl.padEnd(18)} ${sr(W, x => x.m).toFixed(1).padStart(6)} [${[1, 2, 3, 4, 5, 6].map(m => W.filter(x => x.m === m).length).join(' ')}] ${String(Math.round(sr(W, x => x.m === 1) * 100)).padStart(4)}% ${String(Math.round(sr(W, x => x.premia === 1) * 100)).padStart(5)}%   ${mm(sr(W, x => x.pod))}    ${mm(sr(W, x => x.t))}  ${sr(W, x => x.strata).toFixed(1).padStart(5)}   ${sr(W, x => x.pSz).toFixed(0).padStart(4)} / ${sr(W, x => x.pel).toFixed(0).padStart(3)} (${W.filter(x => x.zl).length})   ${sr(W, x => x.nogi).toFixed(2)} ${sr(W, x => x.stan).toFixed(1)} ${sr(W, x => x.zj).toFixed(1).padStart(5)}   ${sr(W, x => x.up).toFixed(1)}   ${sr(W, x => x.nak).toFixed(2)}  ${sr(W, x => x.ms).toFixed(4)} ${sr(W, x => x.klasa).toFixed(2)}  ${sr(W, x => x.wPel).toFixed(1)}   ${Math.round(sr(W, x => x.fin <= 2) * 100)}%  ${sr(W, x => x.zmian).toFixed(1)}  ${Math.round(sr(W, x => x.widac) * 100)}%`); }
}
