import test from 'node:test'; import assert from 'node:assert/strict';
import { ITEM, PERKATAAN, SEMAKAN, HURUF, HURUF_TAHAP, SUKU, AYAT, pilihanAyat, pilihanKata, tahapAyat, hurufSetakat, hurufBesarSetakat, seiring, sukuSetakat, tahapSemakan, tahapTeks, GAMBAR, AWAL, LUAR, CARI } from '../js/kandungan.js';
import { KLIP, UJIAN } from '../js/klip.js'; import { BENTUK } from '../js/garisan.js';
const ada = new Set(ITEM.map(i => i.id));
test('perkataan bacaan hanya guna huruf yang sudah diajar', () => {
  for (const w of Object.keys(PERKATAAN)) { assert.ok([...w].every(h => HURUF.includes(h)), w); assert.equal(CARI['kata:' + w].tahap, tahapTeks(w)); }
  for (const [t, ws] of Object.entries(SEMAKAN)) for (const w of ws) assert.ok(tahapTeks(w) <= +t, w);
  for (const [w, p] of Object.entries(PERKATAAN)) assert.equal(p.suku.join(''), w);
});
test('ada perkataan semakan yang tidak pernah dilatih', () => { for (const s of Object.values(SEMAKAN)) { assert.equal(s.length, 5); assert.deepEqual(s.filter(w => !PERKATAAN[w]), s.slice(-2)); } });
test('semakan mingguan ikut huruf yang sudah diajar', () => {
  const r = hs => Object.fromEntries(hs.map(h => ['huruf:' + h, {}]));
  assert.equal(tahapSemakan({}), 0); assert.equal(tahapSemakan(r(HURUF_TAHAP[1])), 1); assert.equal(tahapSemakan(r([...HURUF_TAHAP[1], 's'])), 1); assert.equal(tahapSemakan(r([...HURUF_TAHAP[1], ...HURUF_TAHAP[2]])), 2); assert.equal(tahapSemakan(r([1, 2, 3].flatMap(t => HURUF_TAHAP[t]))), 3); assert.equal(tahapSemakan(r(HURUF)), 5);
});
test('pilihan Tahap 1 tidak memaparkan kandungan Tahap 2', () => {
  for (const h of HURUF_TAHAP[1]) assert.deepEqual(hurufSetakat(h), HURUF_TAHAP[1]);
  assert.ok(sukuSetakat('ma').every(s => !/[^amibu]/.test(s))); assert.ok(sukuSetakat('su').every(s => !/[^amibusk]/.test(s))); assert.ok(sukuSetakat('ta').every(s => !/[^amibusktln]/.test(s) && !['ti', 'lo'].includes(s))); assert.deepEqual(sukuSetakat('gi'), SUKU);
  for (let n = 0; n < 100; n++) for (const w of ['mama', 'ibu', 'ubi', 'bumi']) assert.ok(pilihanKata(w).every(x => !PERKATAAN[x] || tahapTeks(x) === 1), w);
  for (const id of ['awal:s', 'huruf:s', 'huruf:k', 'ayat:susu', 'sendiri:s', 'surih:6']) assert.equal(CARI[id].tahap, 2, id);
});
test('ayat hanya guna perkataan yang diajar, dan ada klip', () => {
  for (const [a, ws] of Object.entries(AYAT)) { assert.equal(ws.at(-1), a); for (const w of ws) { assert.ok(PERKATAAN[w], w); assert.ok(CARI['ayat:' + a].perlu.includes('kata:' + w)); } assert.ok(KLIP['ayat:' + a]); }
});
test('Tahap 3: kandungan dan pilihan ayat ikut tahap', () => {
  for (const id of ['awal:t', 'huruf:l', 'huruf:n', 'kata:mata', 'ayat:nasi', 'sendiri:n']) assert.equal(CARI[id].tahap, 3, id);
  for (const a of Object.keys(AYAT)) for (let n = 0; n < 50; n++) { const p = pilihanAyat(a); assert.equal(new Set(p).size, 3); assert.ok(p.includes(a)); assert.ok(p.every(x => tahapAyat(x) <= tahapAyat(a))); }
  for (let n = 0; n < 50; n++) assert.ok(pilihanAyat('batu').includes('tali'));
  for (const n of ['urut:5', 'hilang:5', 'selepas:10', 'sebelum:10']) assert.equal(CARI[n].tahap, 5, n);
});
test('Tahap 4 dan 5: kandungan, huruf besar dan pilihan ikut tahap', () => {
  for (const id of ['awal:o', 'huruf:p', 'kata:bola', 'kata:pipi', 'ayat:kuda', 'ayat:ibu', 'besar:a', 'besar:p', 'sendiri:d']) assert.equal(CARI[id].tahap, 4, id);
  for (const id of ['awal:h', 'huruf:r', 'suku:ti', 'suku:lo', 'kata:roti', 'ayat:mama', 'besar:g', 'sendiri:h']) assert.equal(CARI[id].tahap, 5, id);
  for (const id of ['gabung:3', 'pisah:5']) assert.equal(CARI[id].tahap, 6); for (const id of ['tambah:3', 'tolak:5', 'cerita:5']) assert.equal(CARI[id].tahap, 7);
  for (const h of HURUF) { assert.ok(CARI['besar:' + h], h); assert.ok(BENTUK[h.toUpperCase()], h); assert.ok(hurufBesarSetakat(h).every(x => tahapTeks(x) <= CARI['besar:' + h].tahap)); }
});
test('pasangan suku kata yang tidak sesuai tidak dipaparkan bersama', () => {
  for (const [a, b] of [['ba', 'bi'], ['bu', 'to'], ['gi', 'la']]) { assert.ok(seiring(a, ['ma', b])); assert.ok(seiring(b, [a])); } assert.ok(!seiring('ba', ['ba', 'bu']));
  for (const w of Object.keys(PERKATAAN)) assert.ok(!PERKATAAN[w].suku.some(s => seiring(s, PERKATAAN[w].suku)), w);
});
test('id unik, prasyarat datang dahulu, klip wujud', () => {
  assert.equal(ada.size, ITEM.length);
  const idx = Object.fromEntries(ITEM.map((x, n) => [x.id, n]));
  for (const i of ITEM) {
    for (const p of i.perlu) { assert.ok(ada.has(p), `${i.id} perlu ${p}`); if (p.split(':')[0] !== 'angka') assert.ok(idx[p] < idx[i.id], `${i.id} sebelum ${p}`); }
    for (const c of i.klip) assert.ok(KLIP[c], c);
  }
});
test('ibu dan mama tidak menjadi pilihan serentak', () => {
  for (let n = 0; n < 200; n++) for (const w of Object.keys(PERKATAAN)) {
    const p = pilihanKata(w); assert.equal(p.length, 3); assert.equal(new Set(p).size, 3); assert.ok(p.includes(w));
    assert.ok(!(p.includes('ibu') && p.includes('mama')));
  }
});
test('gambar bunyi awal betul dan mempunyai klip', () => {
  for (const [h, ws] of Object.entries(AWAL)) for (const w of ws) { assert.equal(w[0], h); assert.ok(GAMBAR[w], w); assert.ok(KLIP['kata:' + w], w); }
});
test('setiap huruf dan angka ada bentuk tulisan; klip ujian', () => {
  for (const c of [...HURUF, ...'0123456789']) assert.ok(BENTUK[c], c);
  assert.equal(UJIAN.length, HURUF.length + SUKU.length + 2); for (const c of UJIAN) assert.ok(KLIP[c], c);
});
test('aktiviti bersama ibu bapa: ada tajuk dan 3 langkah pendek', () => {
  for (const a of LUAR) { assert.ok(a.gambar && a.tajuk); assert.equal(a.langkah.length, 3); for (const l of a.langkah) assert.ok(l.length <= 95, l); }
});
