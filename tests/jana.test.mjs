import test from 'node:test'; import assert from 'node:assert/strict'; import http from 'node:http'; import { mkdtemp, readFile, writeFile, readdir } from 'node:fs/promises'; import { tmpdir } from 'node:os'; import { join } from 'node:path'; import { jana, bacaEnv, badan } from '../tools/jana-suara.mjs';
async function pelayan(jawab) { const minta = []; const s = http.createServer((q, r) => { let b = ''; q.on('data', d => b += d); q.on('end', () => { minta.push({ url: q.url, kunci: q.headers['xi-api-key'], badan: JSON.parse(b) }); jawab(r, minta.length); }); }); await new Promise(o => s.listen(0, '127.0.0.1', o)); return { minta, url: `http://127.0.0.1:${s.address().port}`, tutup: () => s.close() }; }
const ok = r => { r.writeHead(200, { 'content-type': 'audio/mpeg' }); r.end('mp3'); }, senyap = () => {};
test('IPA dihantar antara garis miring dan bahasa ditetapkan ms', () => { assert.equal(badan('bunyi:b').text, '/bə/'); assert.equal(badan('kata:meja').text, '/medʒa/'); assert.equal(badan('arahan:mula').text, 'Jom kita mula!'); assert.equal(badan('bunyi:b').language_code, 'ms'); assert.equal(badan('bunyi:b').model_id, 'eleven_v4'); });
test('menjana sekali, langkau yang sudah ada, kunci tidak ditulis', async () => {
  const p = await pelayan(ok), dir = await mkdtemp(join(tmpdir(), 'ss-')), o = { dir, kunci: 'rahsia', suara: 'V1', asas: p.url, log: senyap, ids: ['bunyi:m', 'suku:ma'] };
  await jana(o); await jana(o); assert.equal(p.minta.length, 2); assert.equal(p.minta[0].kunci, 'rahsia'); assert.match(p.minta[0].url, /\/v1\/text-to-speech\/V1\?output_format=mp3_44100_128/);
  const m = JSON.parse(await readFile(join(dir, 'manifest.json'), 'utf8')); assert.equal(m['bunyi:m'].fail, 'bunyi-m.mp3'); assert.ok(m['bunyi:m'].cap); assert.ok(!JSON.stringify(m).includes('rahsia'));
  const cap = m['bunyi:m'].cap; await jana({ ...o, ids: ['bunyi:m'], paksa: true }); assert.equal(p.minta.length, 3); assert.notEqual(JSON.parse(await readFile(join(dir, 'manifest.json'), 'utf8'))['bunyi:m'].cap, cap); p.tutup();
});
test('ralat pelayan: berhenti dengan mesej jelas, yang siap dikekalkan', async () => {
  const p = await pelayan((r, n) => { if (n === 1) return ok(r); r.writeHead(401); r.end('{"detail":{"message":"Invalid API key"}}'); }), dir = await mkdtemp(join(tmpdir(), 'ss-'));
  await assert.rejects(jana({ dir, kunci: 'x', suara: 'V', asas: p.url, log: senyap, ids: ['bunyi:a', 'bunyi:i'] }), /401.*Invalid API key/s); assert.ok(JSON.parse(await readFile(join(dir, 'manifest.json'), 'utf8'))['bunyi:a']); assert.equal((await readdir(dir)).length, 2); p.tutup();
});
test('.env dibaca, contoh kosong ditolak', async () => { const d = await mkdtemp(join(tmpdir(), 'ss-')), f = join(d, '.env'); await writeFile(f, '# nota\nELEVENLABS_API_KEY="abc"\nELEVENLABS_VOICE_ID=\n'); assert.deepEqual(await bacaEnv(f), { ELEVENLABS_API_KEY: 'abc', ELEVENLABS_VOICE_ID: '' }); });
