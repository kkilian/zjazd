// Trzy grane kawałki etapu. `peleton`: jedzie cały tłum, `akt`: numer od zera (brak = finał), `ort`: zdjęcia ziemi.
const wspolne = { stada: [], pusto: true, autobus: 0, rywal: false, wyscig: true, modele: [], punkty: [] }, dzw = ['gleba', 'oddech', 'tlum', 'smiglo', 'bieg', 'lancuch', 'gong', 'radio'];
export const TRASY = {
  gavia: { ...wspolne, id: 'gavia', akt: 1, peleton: true, dat: 'teren-gavia.dat', nazwa: 'Passo Gavia', skrot: 'Gavia', npm: 2621, las: true, murki: true, dzwieki: dzw, ort: ['gavia-blisko', 'gavia-szeroko'] },
  mortirolo: { ...wspolne, id: 'mortirolo', akt: 2, peleton: true, dat: 'teren-mortirolo.dat', nazwa: 'Passo del Mortirolo', skrot: 'Mortirolo', npm: 1852, las: true, murki: true, dzwieki: dzw, ort: ['mortirolo-blisko', 'mortirolo-szeroko'] },
  ucieczka: { ...wspolne, id: 'ucieczka', dat: 'teren-ucieczka.dat', nazwa: 'Passo dello Stelvio', skrot: 'Stelvio', npm: 2757, numer: n => n + 1, koniec: 'Ostatnia prosta', murki: true, las: false, dzwieki: dzw, pam: 'etap3', ort: ['ucieczka-blisko', 'ucieczka-szeroko'] },
};
export const KOLEJ = ['gavia', 'mortirolo', 'ucieczka'];
// dopóki nie ma terenu przełęczy, akt jedzie po podjeździe Stelvio
export const ZASTEPCZY = tr => ({ ...TRASY.ucieczka, ...tr, dat: TRASY.ucieczka.dat, ort: TRASY.ucieczka.ort, las: false, zastepczy: true, koniec_: j => j.szczyt + 30 });
