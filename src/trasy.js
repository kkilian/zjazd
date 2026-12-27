// Wszystko, czym trasy różnią się od siebie.
export const TRASY = {
  stelvio: { id: 'stelvio', dat: 'teren.dat', nad: 'Passo dello', nazwa: 'Stelvio', npm: '2757 m n.p.m.', opis: 'Prawdziwa droga, prawdziwe góry. Dwanaście agrafek w dół, dwa osobne hamulce.', numer: n => 48 - n, koniec: 'Ostatnia prosta', stada: ['krowa', 'koza', 'krowa', 'owca', 'krowa', 'krowa'], autobus: .26, murki: true, las: false, modele: ['krowa1', 'krowa2', 'krowa3', 'krowa4', 'koza', 'owca', 'sedan', 'peugeot', 'autobus'] },
  rownica: { id: 'rownica', dat: 'teren-rownica.dat', nad: 'Ustroń', nazwa: 'Równica', npm: '750 m n.p.m.', opis: 'Prawdziwa droga metr w metr: rzeźba, zakręty i drzewa z pomiarów. 370 metrów w dół, meta na wiadukcie nad Wisłą.', numer: n => n + 1, koniec: 'Do mety', stada: [], pusto: true, autobus: 0, murki: false, las: true, rywal: true, modele: [], dzwieki: ['ptaki', 'gleba'], punkty: 5, pam: 'rownica2' },
};
