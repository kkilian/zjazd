// Model słuchający zamiast uszu: ocenia nagrania i miks. Wysyłać tylko dźwięki gry, bez nazwisk i opisu projektu.
// KLUCZ=<plik z kluczem OpenRouter> node tools/uszy.mjs google/gemini-4-neon "pytanie po angielsku" plik.wav...   → odpowiedź i koszt (suma w build/dzwiek/uszy-koszt.txt, stop przy 2,7 USD)
import fs from 'fs'; import os from 'os'; import { execFileSync as sh } from 'child_process'; import path from 'path';
const S = path.join(path.dirname(new URL(import.meta.url).pathname), '../build/dzwiek'), K = fs.readFileSync(process.env.KLUCZ || '', 'utf8').trim(), T = fs.mkdtempSync(os.tmpdir() + '/uszy-');
export async function uszy(model, pyt, pliki, max = 3000) {
  const byl = fs.existsSync(S + '/uszy-koszt.txt') ? fs.readFileSync(S + '/uszy-koszt.txt', 'utf8').split('\n').filter(Boolean).reduce((a, x) => a + +x, 0) : 0; if (byl > 2.7) throw new Error('limit ' + byl);
  const content = [{ type: 'text', text: pyt }]; pliki.forEach((f, i) => { const m = T + `/${i}.mp3`; sh('ffmpeg', ['-v', 'error', '-y', '-i', f, '-b:a', '128k', '-map_metadata', '-1', m]); content.push({ type: 'text', text: `Recording ${i + 1}:` }, { type: 'input_audio', input_audio: { data: fs.readFileSync(m).toString('base64'), format: 'mp3' } }); fs.unlinkSync(m); });
  const r = await fetch('https://openrouter.ai/api/v1/chat/completions', { method: 'POST', headers: { Authorization: 'Bearer ' + K, 'content-type': 'application/json' }, body: JSON.stringify({ model, max_tokens: max, usage: { include: true }, reasoning: { effort: 'low' }, messages: [{ role: 'user', content }] }) }); const j = await r.json(); if (!j.choices) throw new Error(JSON.stringify(j).slice(0, 400));
  fs.appendFileSync(S + '/uszy-koszt.txt', (j.usage?.cost || 0) + '\n'); return { t: j.choices[0].message.content, k: j.usage?.cost, razem: byl + (j.usage?.cost || 0) };
}
if (process.argv[1].endsWith('uszy.mjs')) { const [, , m, p, ...f] = process.argv, o = await uszy(m, p, f); console.log(o.t, '\n--- koszt', o.k, 'razem', o.razem); }
