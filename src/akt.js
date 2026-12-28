// Jedna przełęcz: własna scena, własny wyścig. W pamięci jest naraz jeden świat, po `zwolnij()` nie zostaje po nim nic.
import * as THREE from 'three';
import { Teren, budujSwiat, wczytajTekstury } from './swiat.js';
import { Rower } from './fizyka.js';
import { Wyscig, RYWALE, POMOCNIK } from './wyscig.js';
import { Peleton } from './peletonik.js';
import { PelotonWidok } from './peloton.js';
import { Kibice, TUNEL } from './kibice.js';
import { Strzalki } from './strzalki.js';
import { zrobKolarza } from './kolarz.js';
import { bramki, Slad } from './punkty.js';
import { Las, domy } from './las.js';
import { Przeszkody } from './przeszkody.js';
import { oprawa } from './oprawa.js';
const teren = new Map(); // przełęcz wczytana na zapas pod koniec poprzedniej
export const naZapas = (tr, wer) => { if (!teren.has(tr.dat)) teren.set(tr.dat, Teren.wczytaj(tr.dat + wer).catch(e => { teren.delete(tr.dat); throw e; })); return teren.get(tr.dat); };

export class Akt {
  // w: { R, telefon, post, postep, dz, typ, ludzie, modele, logo, wer, pusto }
  static async wczytaj(tr, w) {
    const [T, tex] = await Promise.all([naZapas(tr, w.wer).then(t => (w.postep(), t)), wczytajTekstury(w.R, w.postep, w.telefon, tr)]); teren.delete(tr.dat); return new Akt(tr, w, T, tex);
  }
  constructor(tr, w, T, tex) {
    const { telefon } = w, scena = new THREE.Scene(), dr = T.droga, j = T.j; Object.assign(this, { tr, T, tex, scena, dr, start: j.start || 4 }); if (tr.koniec_) dr.meta = tr.koniec_(j); this.meta = dr.meta; this.szczyt = Math.min(j.szczyt ?? dr.meta, dr.meta); this.wspin = this.szczyt >= dr.meta - 40; // cały akt pod górę
    scena.environment = tex.env; scena.environmentIntensity = .55; const obrot = .5952 - Math.atan2(T.sun.z, T.sun.x) / (2 * Math.PI) - .5; scena.environmentRotation.y = obrot * Math.PI * 2;
    this.swiat = budujSwiat(T, tex, scena, { tr, post: w.post, obrot, cien: telefon ? 1024 : 2048 }); this.las = tr.las ? new Las(T, scena, tex, w.R, telefon) : null; if (tr.las && j.domy) domy(T, scena); else if (j.bud) domy(T, scena, true); this.kamery = dr.agrafki.filter(a => a < dr.meta);
    const { start, szczyt, meta } = this; this.kib = w.ludzie && !w.pusto ? new Kibice(T, scena, w.ludzie, { start, szczyt, meta, telefon, tr }) : null; if (this.kib && !tr.akt) dr.tlum = [{ od: szczyt + TUNEL.od, do: szczyt + TUNEL.do, pol: TUNEL.pol }]; if (this.kib?.przejazd) dr.tlum = this.kib.przejazd;
    this.wys = new (tr.peleton ? Peleton : Wyscig)(dr, scena, { id: tr.id, szczyt, typ: w.typ, telefon, wasko: j.wasko, zrob: (sc, kol, r) => zrobKolarza(sc, kol, { lekki: true, numer: r?.nr ?? ([...RYWALE, POMOCNIK].find(q => q.kolor === kol)?.nr || 0) }) }); this.pel = new PelotonWidok(dr, scena, { telefon, wys: this.wys });
    oprawa(T, scena, { start, szczyt, meta, logo: w.logo, tr }); this.strz = new Strzalki(dr, scena); const bike = this.bike = new Rower(dr); bike.scena = (s, st) => { const b = this.swiat.brzeg[st][Math.floor(s)]; return b === 1 ? 'Prosto w murek' : b === 2 ? 'Prosto w barierę' : b === 3 ? 'Prosto w mur' : tr.las ? 'Prosto w drzewo' : 'Prosto w skały'; };
    this.prz = new Przeszkody(T, scena, w.modele, tex, w.dz, telefon, this.swiat.brzeg, tr); this.slad = new Slad(dr, scena); if (!tr.peleton) bramki(dr, scena, [], w.logo, j.start); w.postep();
  }
  // gracz i jego rower przechodzą do następnego świata, wszystko inne znika z karty graficznej
  zwolnij(R, zostaje) {
    if (zostaje) this.scena.remove(zostaje); for (const k of ['kib', 'prz', 'pel', 'las', 'swiat', 'strz', 'wys']) this[k]?.zwolnij?.(); const tekstury = new Set(), wyrzuc = v => { if (v?.isTexture) tekstury.add(v); };
    this.scena.traverse(o => { o.geometry?.dispose(); o.skeleton?.dispose(); o.dispose?.(); o.shadow?.dispose?.(); for (const m of [o.material, o.customDepthMaterial].flat()) if (m) { for (const v of Object.values(m)) wyrzuc(v); for (const u of Object.values({ ...m.uniforms, ...R.properties.get(m).uniforms })) wyrzuc(u?.value); /* także to, co dopisały własne cieniowania */ m.dispose(); } });
    for (const v of Object.values(this.tex)) wyrzuc(v); for (const t of tekstury) t.dispose(); this.scena.environment = null; this.scena.clear(); R.renderLists.dispose(); for (const k of Object.keys(this)) if (k !== 'tr') this[k] = null;
  }
}
