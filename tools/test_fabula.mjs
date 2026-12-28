// Czy coś się dzieje? Dla różnych stylów jazdy liczy najdłuższą przerwę między zdarzeniami, które gracz widzi albo czuje, i pokazuje, gdzie na trasie są dziury.
// node tools/test_fabula.mjs [ziaren] [typ] ; TV=1 sam automat (jak kończy się transmisja), LISTA=1 dobre ziarna dla transmisji, DZIURY=1 co było przed każdą długą przerwą
import { trasa, przejazd } from './test_wyscig.mjs'; import { Wyscig, KOLARZE } from '../src/wyscig.js'; import { Autopilot } from '../src/autopilot.js'; import { Rower } from '../src/fizyka.js';
const T = trasa(), { dr, start, szczyt } = T, POD = 12, DOL = 15, n = +(process.argv[2] || 6), typy = process.argv[3] ? [process.argv[3]] : ['goral', 'wszechstronny', 'zjazdowiec'];
const WAZNE = new Set(['atak', 'kontra', 'doskok', 'wyprzedzenie', 'odpada', 'bomba', 'szeroko', 'gleba', 'tunel', 'premia', 'winda_rusza', 'winda_koniec', 'na_kole', 'styk', 'zmiana', 'zmiana_lidera']);
// zdarzenia dla gracza: jego własne, agrafki, kilometry, peleton na ekranie i wszystko, co dzieje się najwyżej 60 m przed nim albo 10 m za nim
export function widziane(w) {
  const gdzie = t => { let a = Math.floor(w.start), b = Math.min(Math.floor(w.ja.do ?? w.ja.s), dr.meta); while (b - a > 1) { const m = (a + b) >> 1; if (w.ja.cz[m] <= t) a = m; else b = m; } return a; }, wyn = [];
  for (const z of w.dziennik) { if (w.ja.t !== null && z.t > w.ja.t) break; const s = gdzie(z.t), moje = z.kto === 'ty' || z.komu === 'ty', d = z.s - s; if (['agrafka', 'km', 'peleton', 'finisz'].includes(z.co) || WAZNE.has(z.co) && (moje || d > -10 && d < 60)) wyn.push({ t: z.t, s, co: z.co, kto: z.kto, komu: z.komu }); }
  return wyn;
}
export function przerwy(w) {
  const E = [{ t: 0, s: w.start, co: 'start' }, ...widziane(w), { t: w.ja.t ?? w.czas, s: dr.meta, co: 'meta' }], P = []; for (let i = 1; i < E.length; i++) { const a = E[i - 1], b = E[i], dt = b.t - a.t; const t = (a.t + b.t) / 2, L = w.ry.map(r => { let s = r.do; for (let m = Math.max(0, Math.floor(a.s) - 400); m < r.do; m += 5) if (r.cz[m] > t) { s = m; break; } return Math.round(s - (a.s + b.s) / 2); }).sort((x, y) => x - y); P.push({ dt, od: a.s, do: b.s, pod: a.s < szczyt, po: a, L }); } return P;
}
export function transmisja(typ, z, poBledzie) {
  const w = new Wyscig(dr, null, { id: 'f', szczyt, typ: KOLARZE[typ] }), b = new Rower(dr, KOLARZE[typ]), a = new Autopilot(dr, { szczyt, ziarno: z, typ }), we = {}; b.reset(start); w.nowy(start, b, z, true); let gl = 0, lez = false; while (w.ja.t === null && w.tn < 120 * 1100) { w.tyk(b, we, a); if (b.upadek && !lez) gl++; lez = !!b.upadek; } let k = 0; while (w.jada.some(r => r.t === null) && k++ < 20000) w.dalej(b); return { w, b, a, gl };
}
const sr = a => a.reduce((x, y) => x + y, 0) / Math.max(1, a.length), kw = (a, q) => [...a].sort((x, y) => x - y)[Math.min(a.length - 1, Math.floor(a.length * q))];
function tabela(nazwa, W) {
  const mx = pod => W.map(w => Math.max(0, ...przerwy(w).filter(p => p.pod === pod).map(p => p.dt))), a = mx(true), b = mx(false), dl = W.flatMap(w => przerwy(w).filter(p => p.dt > (p.pod ? POD : DOL))), ile = pod => (dl.filter(p => p.pod === pod).length / W.length).toFixed(1);
  console.log(`${nazwa.padEnd(32)} podjazd: najdłuższa ${kw(a, .5).toFixed(0).padStart(3)} s (naj ${Math.max(...a).toFixed(0)}), ponad ${POD} s: ${ile(true)}   zjazd: ${kw(b, .5).toFixed(0).padStart(3)} s (naj ${Math.max(...b).toFixed(0)}), ponad ${DOL} s: ${ile(false)}   zdarzeń ${sr(W.map(w => widziane(w).length)).toFixed(0)}`); return dl;
}
if (import.meta.url === 'file://' + process.argv[1]) {
  const dz = [];
  if (process.env.TV || process.env.LISTA) for (const typ of typy) { const od = +(process.env.OD || 1), W = [], R = {}, M = {}, dobre = []; let str = [], gl = 0; for (let z = od; z < od + n; z++) { const x = transmisja(typ, z), q = x.w.wynik(); W.push(x.w); gl += x.gl; const r = x.a.blad.rodzaj; (R[r] ||= []).push(q.miejsce); M[q.miejsce] = (M[q.miejsce] || 0) + 1; str.push(q.strata || 0); const pr = Math.max(...przerwy(x.w).map(p => p.dt)); if (q.miejsce > 1 && q.miejsce < 6 && q.strata > .6 && q.strata < 14 && !x.gl && pr < 26) dobre.push(z); }
    if (process.env.LISTA) { console.log(typ, dobre.length + '/' + n, JSON.stringify(dobre)); continue; } dz.push(...tabela('transmisja ' + typ, W)); console.log('   miejsca', JSON.stringify(M), 'śr. strata', sr(str).toFixed(1), 'upadki', gl, Object.entries(R).map(([k, v]) => `${k}: ${v.join('')}`).join('  ')); }
  else for (const typ of typy) for (const st of (process.env.STYLE || 'mądry,mądry + Winda,zwykły,początkujący,tylko trzyma ↑,ciągle mocniej').split(',')) dz.push(...tabela(`${typ} ${st}`, Array.from({ length: n }, (_, i) => przejazd(typ, st, i + 1).w)));
  if (!process.env.LISTA) { const B = {}; for (const p of dz) for (let x = Math.floor(p.od / 100); x <= Math.floor(p.do / 100); x++) B[x] = (B[x] || 0) + 1; console.log('dziury co 100 m trasy (ile razy):', Object.entries(B).sort((a, b) => b[1] - a[1]).slice(0, 24).map(([k, v]) => `${k}00:${v}`).join(' ')); }
  if (process.env.DZIURY) for (const p of dz.sort((a, b) => b.dt - a.dt).slice(0, 40)) console.log(p.dt.toFixed(0) + ' s', Math.round(p.od), '-', Math.round(p.do), 'po:', p.po.co, p.po.kto || '', p.po.komu || '', '  rywale w połowie:', p.L.join(' '));
}
