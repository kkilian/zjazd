// Arkusz miniatur kandydatów: node arkusz.mjs plik.jpg id id id...
import fs from 'fs'; import { execFileSync } from 'child_process';
const [out, ...ids] = process.argv.slice(2), D = process.env.HOME + '/zjazd/dane/modele/', K = JSON.parse(fs.readFileSync(D + 'kandydaci.json'));
fs.mkdirSync(D + 'thumb', { recursive: true });
const sel = ids.map(i => K.find(k => k.id.startsWith(i))).filter(Boolean);
await Promise.all(sel.map(async k => { const f = D + 'thumb/' + k.id + '.jpg'; if (!fs.existsSync(f)) fs.writeFileSync(f, Buffer.from(await (await fetch(k.thumb)).arrayBuffer())); }));
const ok = sel.filter(k => fs.readFileSync(D + "thumb/" + k.id + ".jpg")[0] === 0xff); sel.length = 0; sel.push(...ok);
const args = []; sel.forEach(k => args.push('-i', D + 'thumb/' + k.id + '.jpg'));
const kol = 5, f = sel.map((k, i) => `[${i}]scale=300:200:force_original_aspect_ratio=increase,crop=300:200[a${i}]`).join(';') + ';' + sel.map((_, i) => `[a${i}]`).join('') + `xstack=inputs=${sel.length}:layout=${sel.map((_, i) => `${i % kol * 300}_${Math.floor(i / kol) * 200}`).join('|')}:fill=black`;
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...args, '-filter_complex', f, '-frames:v', '1', out]);
sel.forEach((k, i) => console.log(i + 1, k.name, k.id.slice(0, 6), k.faces));
