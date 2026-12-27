// Boty jeżdżą trasą w samym Node. „Człowiek” = klawisze 0/1, opóźnienie reakcji, błąd oceny.
import fs from 'fs'; import zlib from 'zlib'; import { Droga, Rower, vBezp, G } from '../src/fizyka.js';
// TRASA=rownica zmienia trasę; droga prosto z pliku, który wczytuje gra
const b = zlib.gunzipSync(fs.readFileSync(process.env.HOME + '/zjazd/build/gra/' + (process.env.TRASA === 'rownica' ? 'teren-rownica.dat' : 'teren.dat'))), nh = b.readUInt32LE(0), j = JSON.parse(b.subarray(4, 4 + nh)), dd = j.dane.find(q => q.n === 'droga'), p0 = 4 + nh + dd.o;
const dr = new Droga(new Float32Array(b.buffer.slice(b.byteOffset + p0, b.byteOffset + p0 + dd.k[0] * dd.k[1] * 4)), j.meta, j.agrafki);
function jazda({ opoz = .2, zapas = 1, klawisze = true, hamP = true, hamT = true, tuck = true, ziarno = 1 }) {
  let r = ziarno; const los = () => (r = (r * 16807) % 2147483647) / 2147483647, bike = new Rower(dr), dt = 1 / 120, kol = []; let t = 0, up = [], vmax = 0, fimax = 0, otar = 0, bl = 1, ost = -1, start = 0;
  const we = { skret: 0, przod: 0, tyl: 0, pedal: 0, tuck: false }, q = {};
  while (bike.s < j.meta && t < 1500) {
    if (Math.floor(t * 20) !== ost) { // decyzje 20 razy na sekundę
      ost = Math.floor(t * 20); if (ost % 40 === 0) bl = 1 + (los() - .5) * .16;
      const L = Math.max(5, bike.v * .75), c = dr.wez(bike.s + L, q), wew = Math.sign(c.k) * Math.min(1, Math.abs(c.k) * 14) * .9, cel = dr.punkt(bike.s + L, 1.0 + wew, {}), kat = Math.atan2(cel.pz - bike.z, cel.px - bike.x) - bike.th, e = Math.atan2(Math.sin(kat), Math.cos(kat));
      const fiC = Math.atan(2 * Math.sin(e) / L * bike.v * bike.v / G), rozn = fiC - bike.fi, vb = vBezp(dr, bike.s + 2) * zapas * bl;
      kol.push({ t: t + opoz, skret: klawisze ? (Math.abs(rozn) < .06 && Math.abs(fiC) < .12 ? 0 : (Math.abs(rozn) < .05 ? 0 : Math.sign(rozn))) : Math.max(-1, Math.min(1, rozn * 3)), przod: hamP && bike.v > vb * 1.05 ? 1 : 0, tyl: hamT && bike.v > vb ? 1 : 0, pedal: bike.v < vb - 2 && bike.v < 12 ? 1 : 0, tuck: tuck && bike.v < vb - 5 && bike.v > 11 });
    }
    while (kol.length && kol[0].t <= t) Object.assign(we, kol.shift());
    bike.krok(dt, we); t += dt; vmax = Math.max(vmax, bike.v); fimax = Math.max(fimax, Math.abs(bike.fi)); if (bike.otarcie > .99) otar += dt;
    if (bike.upadek) { up.push(Math.round(bike.s) + ':' + bike.upadek.co); const s = bike.s; bike.reset(Math.max(4, s - 12)); kol.length = 0; t += 4; if (up.length > 40) break; }
  }
  return `czas ${Math.floor(t / 60)}:${String(Math.round(t % 60)).padStart(2, '0')}  vmax ${(vmax * 3.6).toFixed(0)} km/h  pochylenie ${(fimax * 57.3).toFixed(0)}°  otarcia ${otar.toFixed(1)} s  upadki ${up.length} ${up.slice(0, 6).join(' | ')}`;
}
const P = { 'analog, bez opóźnienia': { opoz: 0, klawisze: false }, 'klawisze 0,2 s, ostrożny': { zapas: .85 }, 'klawisze 0,2 s, zwykły': {}, 'klawisze 0,25 s, szybki': { zapas: 1.12, opoz: .25 }, 'klawisze, wariat': { zapas: 1.45 }, 'tylko przedni': { hamT: false }, 'tylko tylny': { hamP: false }, 'inne ziarno': { ziarno: 77 } };
for (const [n, p] of Object.entries(P)) console.log(n.padEnd(28), jazda(p));
