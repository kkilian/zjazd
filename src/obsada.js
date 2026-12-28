// Kto jedzie w ucieczce: numer, nazwisko, kraj i drużyna tak, jak pokazuje je telewizja, licznik i wyniki. Wszyscy wymyśleni.
const L = [
  { id: 'salcedo', nr: 11, nazwisko: 'SALCEDO', kraj: 'ESP', druzyna: 'Sierra Nova', stare: 'kozica' },
  { id: 'ocampo', nr: 24, nazwisko: 'OCAMPO', kraj: 'COL', druzyna: 'Cafetal', stare: 'swistak' },
  { id: 'brandvold', nr: 37, nazwisko: 'BRANDVOLD', kraj: 'NOR', druzyna: 'Fjellkraft', stare: 'kamikadze' },
  { id: 'hoekstra', nr: 52, nazwisko: 'HOEKSTRA', kraj: 'NED', druzyna: 'Polderhuis', stare: 'kula' },
  { id: 'lindner', nr: 86, nazwisko: 'LINDNER', kraj: 'AUT', druzyna: 'Eisenwerk', stare: 'zegarek' },
  { id: 'sartori', nr: 78, nazwisko: 'SARTORI', kraj: 'ITA', druzyna: 'Traguardo', stare: 'winda' },
];
const K = 'zjazd.nazwisko', DOM = 'ZARĘBA', czyste = t => t.toUpperCase().replace(/[^\p{L} '.-]/gu, '').replace(/\s+/g, ' ').slice(0, 12).trim(), bez = t => String(t || '').toLowerCase().normalize('NFD').replace(/[^a-z]/g, '');
let moje = DOM; try { moje = czyste(localStorage.getItem(K) || '') || DOM; } catch { /* prywatne okno */ }
export const nazwisko = () => moje, domyslne = () => moje === DOM;
export function ustawNazwisko(t) { moje = czyste(t) || DOM; try { if (moje === DOM) localStorage.removeItem(K); else localStorage.setItem(K, moje); } catch { /* trudno */ } }
// po id, po samej nazwie albo po obiekcie kolarza z wyścigu
export function osoba(r) {
  const k = typeof r === 'string' ? r : r?.id ?? r?.nazwa; if (r?.gracz || ['ty', 'gracz', 'ja'].includes(bez(k))) return { id: 'ty', nr: 73, nazwisko: moje, kraj: 'POL', druzyna: 'Traguardo', gracz: true };
  const b = bez(k), o = L.find(x => x.id === b || x.stare === b); return o || { id: b, nr: '', nazwisko: String(r?.nazwa ?? k ?? '').toUpperCase(), kraj: r?.kraj || '', druzyna: r?.druzyna || '' };
}
export const kolor = k => '#' + (k ?? 0xf6f3ea).toString(16).padStart(6, '0');
// różnica tak, jak na ekranie transmisji: dziesiąte tylko wtedy, gdy coś znaczą
export const roznica = x => { x = Math.max(0, x || 0); return x < 10 ? x.toFixed(1).replace('.', ',') : `${Math.floor(Math.round(x) / 60)}:${String(Math.round(x) % 60).padStart(2, '0')}`; };
