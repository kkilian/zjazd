// Szuka w Objaverse modeli z otwartą licencją (CC0 / CC BY) i wypisuje kandydatów.
import fs from 'fs'; import zlib from 'zlib';
const D = process.env.HOME + '/zjazd/dane/modele/', gz = f => JSON.parse(zlib.gunzipSync(fs.readFileSync(D + f)));
const lvis = gz('lvis-annotations.json.gz'), paths = gz('object-paths.json.gz');
const kat = process.argv.slice(2), ids = {};
for (const k of kat) for (const id of lvis[k] || []) ids[id] = k;
const shards = {}; for (const id in ids) { const p = paths[id]; if (!p) continue; (shards[p.split('/')[1]] ??= []).push(id); }
const out = [], list = Object.keys(shards); let n = 0;
await Promise.all(Array.from({ length: 20 }, async () => {
  while (n < list.length) {
    const s = list[n++];
    try {
      const r = await fetch(`https://huggingface.co/datasets/allenai/objaverse/resolve/main/metadata/${s}.json.gz`, { headers: { 'User-Agent': 'asset-fetch/1.0' } });
      const j = JSON.parse(zlib.gunzipSync(Buffer.from(await r.arrayBuffer())));
      for (const id of shards[s]) { const m = j[id]; if (m && ['by', 'cc0'].includes(m.license)) out.push({ kat: ids[id], id, name: m.name, lic: m.license, autor: m.user?.displayName, faces: m.faceCount, anim: m.animationCount, lubi: m.likeCount, url: m.viewerUrl, thumb: m.thumbnails?.images?.sort((a, b) => a.width - b.width).find(t => t.width >= 250)?.url, path: paths[id] }); }
    } catch (e) { console.error(s, e.message); }
  }
}));
out.sort((a, b) => a.kat.localeCompare(b.kat) || b.lubi - a.lubi);
fs.writeFileSync(D + (process.env.PLIK || 'kandydaci.json'), JSON.stringify(out, null, 1));
const c = {}; for (const o of out) { c[o.kat] = (c[o.kat] || 0) + 1; if (c[o.kat] <= 12) console.log(o.kat, '|', o.name, '|', o.lic, '|', o.faces, '| anim', o.anim, '| ♥', o.lubi, '|', o.id); }
