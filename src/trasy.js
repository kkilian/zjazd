// Wszystko, czym trasy różnią się od siebie.
export const TRASY = {
  stelvio: { id: 'stelvio', dat: 'teren.dat', nad: 'Passo dello', nazwa: 'Stelvio', npm: '2757 m n.p.m.', opis: 'Prawdziwa droga, prawdziwe góry. Dwanaście agrafek w dół, dwa osobne hamulce.', numer: n => 48 - n, koniec: 'Ostatnia prosta', stada: ['krowa', 'koza', 'krowa', 'owca', 'krowa', 'krowa'], autobus: .26, murki: true, las: false, modele: ['krowa1', 'krowa2', 'krowa3', 'krowa4', 'koza', 'owca', 'sedan', 'peugeot', 'autobus'] },
  rownica: { id: 'rownica', dat: 'teren-rownica.dat', nad: 'Ustroń', nazwa: 'Równica', npm: '765 m n.p.m.', opis: 'Prawdziwa droga spod schroniska w dół, przez las. Dwie agrafki, pięć punktów pomiaru.', numer: n => n + 1, koniec: 'Do mety', stada: [], pusto: true, autobus: 0, murki: false, las: true, rywal: true, modele: [], dzwieki: ['ptaki', 'gleba'], punkty: [880, 1700, 2330, 3250, 4130] },
};
