// Kto jedzie w ucieczce: numer, nazwisko, kraj i drużyna tak, jak pokazuje je telewizja, licznik i wyniki. Wszyscy wymyśleni.
const L = [
  { id: 'ty', nr: 73, imie: 'Kuba', nazwisko: 'ZARĘBA', kraj: 'POL', druzyna: 'Traguardo', skrot: 'TRG', gracz: true },
  { id: 'salcedo', nr: 11, nazwisko: 'SALCEDO', kraj: 'ESP', druzyna: 'Sierra Nova', skrot: 'SNV', stare: 'kozica' },
  { id: 'ocampo', nr: 24, nazwisko: 'OCAMPO', kraj: 'COL', druzyna: 'Cafetal', skrot: 'CAF', stare: 'swistak' },
  { id: 'brandvold', nr: 37, nazwisko: 'BRANDVOLD', kraj: 'NOR', druzyna: 'Fjellkraft', skrot: 'FJK', stare: 'kamikadze' },
  { id: 'hoekstra', nr: 52, nazwisko: 'HOEKSTRA', kraj: 'NED', druzyna: 'Polderhuis', skrot: 'PHS', stare: 'kula' },
  { id: 'lindner', nr: 86, nazwisko: 'LINDNER', kraj: 'AUT', druzyna: 'Eisenwerk', skrot: 'EWK', stare: 'zegarek' },
  { id: 'sartori', nr: 78, nazwisko: 'SARTORI', kraj: 'ITA', druzyna: 'Traguardo', skrot: 'TRG', stare: 'winda' },
];
const bez = t => String(t || '').toLowerCase().normalize('NFD').replace(/[^a-z]/g, '');
try { localStorage.removeItem('zjazd.nazwisko'); } catch { /* prywatne okno */ } // zostało po wersji z własnym nazwiskiem
export const TY = L[0], nazwisko = () => TY.nazwisko;
// po id, po samej nazwie albo po obiekcie kolarza z wyścigu
export function osoba(r) {
  const k = typeof r === 'string' ? r : r?.id ?? r?.nazwa; if (r?.gracz || ['ty', 'gracz', 'ja', 'zareba'].includes(bez(k))) return TY;
  const b = bez(k); return L.find(x => x.id === b || x.stare === b) || { id: b, nr: '', nazwisko: String(r?.nazwa ?? k ?? '').toUpperCase(), kraj: r?.kraj || '', druzyna: r?.druzyna || '', skrot: '' };
}
export const kolor = k => '#' + (k ?? 0xf6f3ea).toString(16).padStart(6, '0');
// różnica tak, jak na ekranie transmisji: dziesiąte tylko wtedy, gdy coś znaczą
export const roznica = x => { x = Math.max(0, x || 0); return x < 10 ? x.toFixed(1).replace('.', ',') : `${Math.floor(Math.round(x) / 60)}:${String(Math.round(x) % 60).padStart(2, '0')}`; };
