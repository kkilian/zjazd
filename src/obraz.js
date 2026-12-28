// Wspólny stan obrazu: kto patrzy (siodło czy kamera telewizyjna) i jak mocno przybliża obiektyw. Na Równicy i Stelvio zostaje spokojny.
const SIODLO = Math.tan(31.5 * Math.PI / 180);
export const obraz = { tv: 0, lupa: 1, ostrosc: 60, nasycenie: 1.10, jasnosc: 1 }; // lupa: ile razy większe jest wszystko na ekranie niż widziane z siodła; odległość / lupa mówi, ile szczegółu trzeba
export const obiektyw = kam => obraz.lupa = Math.min(5, Math.max(1, SIODLO / Math.tan(kam.fov * Math.PI / 360)));
