// Plan etapu dla ekranów: trasa na mapie, profil, przełęcze i zegar wyścigu, wszystko policzone z mapa.js (tools/mapa.py).
import { TRASA, PUNKTY, PROFIL, PRZELECZE } from './mapa.js';
export { TRASA, PROFIL, PRZELECZE };
export const DL = PROFIL[PROFIL.length - 1][0];
export const KROTKO = ['Gavia', 'Mortirolo', 'Stelvio'], DO = ['Gavii', 'Mortirolo', 'Stelvio'], przelecz = i => PRZELECZE[typeof i === 'number' ? i : Math.max(0, PRZELECZE.findIndex(p => p.id === i || i === 'ucieczka' && p.id === 'stelvio'))];
const wTab = (L, x, a = 0, b = 1) => { if (x <= L[0][a]) return L[0][b]; for (let i = 1; i < L.length; i++) if (x <= L[i][a]) { const p = L[i - 1], q = L[i]; return p[b] + (q[b] - p[b]) * (x - p[a]) / (q[a] - p[a] || 1); } return L[L.length - 1][b]; };
export const wysokosc = km => wTab(PROFIL, km), nachylenie = (a, b) => (wysokosc(b) - wysokosc(a)) / (b - a) / 10; // % między kilometrami

// Trasa: punkt mapy (0..1000) na danym kilometrze. Kilometry etapu i długość kreski godzą się w miejscowościach i na przełęczach.
export const LINIA = TRASA.slice(1).split(' ').map(p => p.split(',').map(Number)); const W = [0]; for (let i = 1; i < LINIA.length; i++) W.push(W[i - 1] + Math.hypot(LINIA[i][0] - LINIA[i - 1][0], LINIA[i][1] - LINIA[i - 1][1]));
const caly = W[W.length - 1], KM = { 'Ponte di Legno': 0, Gavia: PRZELECZE[0].do, Mortirolo: PRZELECZE[1].do, Mazzo: PRZELECZE[1].od, Stelvio: PRZELECZE[2].do };
export const MIEJSCA = PUNKTY.map(([n, x, y, f]) => ({ n, x, y, f }));
const WEZLY = [[0, 0], ...MIEJSCA.filter(m => KM[m.n] > 0).map(m => [KM[m.n], m.f]), [DL, 1]].filter((w, i, L) => !i || w[0] > L[i - 1][0] && w[1] > L[i - 1][1]);
export const czesc = km => wTab(WEZLY, km), kmZ = f => wTab(WEZLY, f, 1, 0);
export function punkt(f) { const w = f * caly; let a = 0, b = W.length - 1; while (b - a > 1) { const m = a + b >> 1; W[m] <= w ? a = m : b = m; } const t = (w - W[a]) / (W[b] - W[a] || 1); return [LINIA[a][0] + (LINIA[b][0] - LINIA[a][0]) * t, LINIA[a][1] + (LINIA[b][1] - LINIA[a][1]) * t]; }
export const odcinek = (a, b) => [punkt(a), ...LINIA.filter((_, i) => W[i] / caly > a && W[i] / caly < b), punkt(b)];

// Zegar wyścigu: tyle sekund od startu mija do danego kilometra (pod górę wolno, w dół szybko).
const CZ = [0]; for (let i = 1; i < PROFIL.length; i++) { const d = PROFIL[i][0] - PROFIL[i - 1][0], g = (PROFIL[i][1] - PROFIL[i - 1][1]) / d / 10; CZ.push(CZ[i - 1] + d / Math.max(15, Math.min(66, 43 - (g > 0 ? 3.6 : 3.1) * g)) * 3600); }
const TAB = PROFIL.map((p, i) => [p[0], CZ[i]]); export const czasDo = km => wTab(TAB, km), START = 16 * 3600 + 41 * 60 - czasDo(PRZELECZE[2].grane[0]); // końcówka zawsze o 16:41
export const godzina = s => `${Math.floor(s / 3600) % 24}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}`;
// ścieżka profilu: szerokość w px na km, góra i dół w px
export function profil(w, h, { od = 0, do: k = DL, dol = .12, gora = .1, krok = 0 } = {}) { const L = PROFIL.filter(p => p[0] > od && p[0] < k); L.unshift([od, wysokosc(od)]); L.push([k, wysokosc(k)]); const lo = Math.min(...L.map(p => p[1])), hi = Math.max(...L.map(p => p[1])), x = q => (q - od) / (k - od) * w, y = m => h * (1 - dol) - (m - lo) / (hi - lo || 1) * h * (1 - dol - gora); return { d: 'M' + L.map(p => `${x(p[0]).toFixed(1)},${y(p[1]).toFixed(1)}`).join(' '), x, y, yKm: q => y(wysokosc(q)) }; }
// kilometr etapu z metrów granego kawałka: kawałek kończy się tam, gdzie `grane`
export const kmEtapu = (akt, s, meta) => PRZELECZE[akt].grane[1] - (meta - s) / 1000;
