import test from 'node:test'; import assert from 'node:assert/strict';
import { jawab, tambahHari, perluUlang, tahapSelesai, tersangkut } from '../js/jadual.js';
const H = '2027-01-01';
test('tambahHari melepasi hujung bulan dan tahun', () => {
  assert.equal(tambahHari('2026-12-31', 1), '2027-01-01');
  assert.equal(tambahHari('2028-02-28', 1), '2028-02-29');
});
test('dikuasai hanya selepas betul pada ulangan 1, 3 dan 7 hari', () => {
  let r = jawab(null, true, H); assert.equal(r.tarikhUlang, '2027-01-02');
  r = jawab(r, true, '2027-01-02'); assert.equal(r.tarikhUlang, '2027-01-05'); assert.equal(r.dikuasai, null);
  r = jawab(r, true, '2027-01-05'); assert.equal(r.tarikhUlang, '2027-01-12'); assert.equal(r.dikuasai, null);
  r = jawab(r, true, '2027-01-12'); assert.equal(r.dikuasai, '2027-01-12');
});
test('salah kembali ke 1 hari, termasuk selepas dikuasai', () => {
  let r = jawab(null, true, H);
  for (const d of ['2027-01-02', '2027-01-05', '2027-01-12']) r = jawab(r, true, d);
  r = jawab(r, false, '2027-02-11');
  assert.equal(r.kotak, 0); assert.equal(r.tarikhUlang, '2027-02-12'); assert.equal(r.dikuasai, null);
});
test('dua jawapan pada hari sama dikira sekali', () => {
  const r = jawab(null, true, H); assert.deepEqual(jawab(r, true, H), r); assert.deepEqual(jawab(r, false, H), r);
});
test('yang sudah tahu diulang lebih lewat; yang baru diajar belum dikira hari betul', () => {
  assert.equal(jawab(null, true, H, { sudahTahu: true }).tarikhUlang, '2027-01-04');
  assert.equal(jawab(null, true, H, { sudahTahu: true }).hariBetul.length, 1);
  assert.equal(jawab(null, true, H).hariBetul.length, 0);
  assert.equal(jawab(null, false, H, { sudahTahu: true }).tarikhUlang, '2027-01-02');
});
test('jam berundur: item masih diulang dan tidak naik kotak', () => {
  const r = jawab(null, true, '2030-01-01');
  assert.equal(perluUlang(r, H), true);
  const s = jawab(r, true, H);
  assert.equal(s.kotak, 0); assert.equal(s.tarikhUlang, '2027-01-02'); assert.equal(s.akhir, H);
});
test('tahap selesai pada 80% dengan dua hari betul', () => {
  const it = ['a', 'b', 'c', 'd', 'e'].map(id => ({ id })); const ok = { hariBetul: ['x', 'y'] };
  assert.equal(tahapSelesai(it, { a: ok, b: ok, c: ok }), false);
  assert.equal(tahapSelesai(it, { a: ok, b: ok, c: ok, d: ok, e: { hariBetul: ['x'] } }), true);
});
test('tersangkut selepas salah pada 3 hari', () => {
  let r = null; for (const d of ['2027-01-01', '2027-01-02', '2027-01-03']) r = jawab(r, false, d);
  assert.equal(tersangkut(r), true);
});
