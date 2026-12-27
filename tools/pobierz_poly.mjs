// Poly Haven (CC0): tekstury, niebo i modele skał. Pomija to, co już jest na dysku.
import fs from 'fs'; import path from 'path';
const D = process.env.HOME + '/zjazd/dane/poly/', H = { headers: { 'User-Agent': 'asset-fetch/1.0' } };
const TEX = { aerial_grass_rock: '2k', rock_face_03: '2k', rock_boulder_dry: '2k', rocks_ground_05: '1k', rocky_trail: '1k', asphalt_01: '2k', castle_wall_slates: '1k' };
const MOD = ['rock_face_01', 'rock_face_02', 'namaqualand_cliff_01', 'namaqualand_boulder_05', 'boulder_01', 'rock_moss_set_01', 'grass_medium_01'];
const zad = [];
const api = async id => (await fetch('https://api.polyhaven.com/files/' + id, H)).json();
await Promise.all([
  ...Object.entries(TEX).map(async ([id, r]) => { const f = await api(id); for (const m of ['Diffuse', 'nor_gl', 'arm']) { const x = f[m]?.[r]?.jpg; if (x) zad.push([x.url, `tex/${id}_${m}.jpg`]); else console.log('brak', id, m); } }),
  ...MOD.map(async id => { const f = await api(id), g = f.gltf['1k'].gltf; zad.push([g.url, `mod/${id}/${id}.gltf`]); for (const [p, x] of Object.entries(g.include)) zad.push([x.url, `mod/${id}/${p}`]); }),
  (async () => { const id = 'kloofendal_48d_partly_cloudy_puresky', f = await api(id); zad.push([f.hdri['1k'].hdr.url, 'niebo/niebo_1k.hdr'], [f.tonemapped.url, 'niebo/niebo_8k.jpg']); })(),
]);
let i = 0, b = 0;
await Promise.all(Array.from({ length: 12 }, async () => { while (i < zad.length) { const [u, p] = zad[i++], o = path.resolve(D, p); if (!o.startsWith(D) || fs.existsSync(o)) continue; const r = await fetch(u, H); if (!r.ok) { console.log(r.status, u); continue; } const buf = Buffer.from(await r.arrayBuffer()); fs.mkdirSync(path.dirname(o), { recursive: true }); fs.writeFileSync(o, buf); b += buf.length; } }));
console.log(zad.length, 'plików,', (b / 1e6).toFixed(1), 'MB');
