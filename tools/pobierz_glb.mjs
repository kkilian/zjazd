import fs from 'fs'; import zlib from 'zlib';
const D = process.env.HOME + '/zjazd/dane/modele/', P = JSON.parse(zlib.gunzipSync(fs.readFileSync(D + 'object-paths.json.gz')));
const M = { krowa1: '99d333', krowa2: 'dfa314', krowa3: 'f79f2b', krowa4: '2ca1db', koza: '2624ac', owca: '67abff', sedan: 'a4c460', peugeot: '33657a', uaz: '01de3d', autobus: 'ddfd0b', sarna: 'ff5d94', sarna2: '01f339' };
const K = [...JSON.parse(fs.readFileSync(D + 'kandydaci-zwierzeta.json')), ...JSON.parse(fs.readFileSync(D + 'kandydaci-auta.json')), ...JSON.parse(fs.readFileSync(D + 'kandydaci-las.json'))], au = {};
await Promise.all(Object.entries(M).map(async ([n, i]) => {
  const k = K.find(x => x.id.startsWith(i)), id = k.id; au[n] = { nazwa: k.name, autor: k.autor, licencja: 'CC ' + k.lic.toUpperCase() + ' 4.0', url: k.url };
  const o = D + 'glb/' + n + '.glb'; if (!fs.existsSync(o)) fs.writeFileSync(o, Buffer.from(await (await fetch('https://huggingface.co/datasets/allenai/objaverse/resolve/main/' + P[id], { headers: { 'User-Agent': 'asset-fetch/1.0' } })).arrayBuffer()));
  console.log(n, (fs.statSync(o).size / 1e6).toFixed(1) + ' MB', au[n].nazwa, '/', au[n].autor);
}));
fs.writeFileSync(D + 'autorzy.json', JSON.stringify(au, null, 1));
