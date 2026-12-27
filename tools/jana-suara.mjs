#!/usr/bin/env node
// Menjana fail suara dengan ElevenLabs. Guna: node tools/jana-suara.mjs --ujian | --semua | bunyi:m suku:ma [--paksa]
import { readFile, writeFile, mkdir } from 'node:fs/promises'; import { createHash } from 'node:crypto'; import { fileURLToPath } from 'node:url'; import { dirname, join } from 'node:path';
import { KLIP, UJIAN } from '../js/klip.js';
const akar = join(dirname(fileURLToPath(import.meta.url)), '..');

export const badan = id => ({ text: KLIP[id].ipa ? `/${KLIP[id].ipa}/` : KLIP[id].teks, model_id: 'eleven_v4', language_code: 'ms' });
export async function bacaEnv(fail) {
  const o = {}; for (const b of (await readFile(fail, 'utf8')).split(/\r?\n/)) { const m = /^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/.exec(b); if (m) o[m[1]] = m[2].replace(/^(["'])(.*)\1$/, '$2'); } return o;
}
export async function jana({ dir, kunci, suara, ids, paksa = false, asas = 'https://api.elevenlabs.io', log = console.log }) {
  await mkdir(dir, { recursive: true }); const fm = join(dir, 'manifest.json'); let m = {}; try { m = JSON.parse(await readFile(fm, 'utf8')); } catch { /* manifest baharu */ }
  let siap = 0;
  for (const id of ids) {
    if (m[id] && !paksa) continue;
    const r = await fetch(`${asas}/v1/text-to-speech/${encodeURIComponent(suara)}?output_format=mp3_44100_128`, { method: 'POST', headers: { 'xi-api-key': kunci, 'content-type': 'application/json' }, body: JSON.stringify(badan(id)) });
    if (!r.ok) { const t = await r.text(); let s = t; try { s = JSON.parse(t).detail?.message || t; } catch { /* bukan JSON */ } throw new Error(`ElevenLabs menolak "${id}" (${r.status}): ${s.slice(0, 300)}`); }
    const data = Buffer.from(await r.arrayBuffer()), fail = id.replace(':', '-') + '.mp3';
    await writeFile(join(dir, fail), data);
    // cap berubah setiap kali dijana, jadi klip baharu perlu diluluskan semula.
    m[id] = { fail, cap: createHash('sha256').update(data).update(String(Date.now()) + Math.random()).digest('hex').slice(0, 12) };
    await writeFile(fm, JSON.stringify(m, null, 1)); log(`✓ ${id}`); siap++;
  }
  log(`${siap} klip dijana, ${ids.length - siap} sudah ada.`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2), ids = a.includes('--semua') ? Object.keys(KLIP) : a.includes('--ujian') ? UJIAN : a.filter(x => !x.startsWith('--')), salah = ids.filter(i => !KLIP[i]);
  try {
    if (!ids.length || salah.length) throw new Error(salah.length ? `Klip tidak dikenali: ${salah.join(', ')}` : 'Guna: node tools/jana-suara.mjs --ujian  atau  --semua');
    let env; try { env = await bacaEnv(join(akar, '.env')); } catch { throw new Error('Fail .env belum ada. Salin .env.contoh kepada .env dan isi kunci anda.'); }
    if (!env.ELEVENLABS_API_KEY || !env.ELEVENLABS_VOICE_ID) throw new Error('Isi ELEVENLABS_API_KEY dan ELEVENLABS_VOICE_ID dalam fail .env.');
    await jana({ dir: join(akar, 'audio'), kunci: env.ELEVENLABS_API_KEY, suara: env.ELEVENLABS_VOICE_ID, ids, paksa: a.includes('--paksa') });
  } catch (e) { console.error(e.message); process.exitCode = 1; }
}
