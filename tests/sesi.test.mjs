import test from 'node:test'; import assert from 'node:assert/strict';
import { bina, tahapDibuka, tahapSemasa } from '../js/sesi.js'; import { jawab, tambahHari, perluUlang } from '../js/jadual.js'; import { ITEM, LUAR, CARI, TAHAP_APP, tahapApp } from '../js/kandungan.js';
const semua = () => true, kos = () => ({ rekod: {} }), H = '2027-01-01';
const kem = Object.fromEntries(ITEM.map(i => [i.id, i.kemahiran]));
const baharu = s => s.langkah.flatMap(l => l.soalan).filter(q => q.mod === 'baharu').map(q => q.id);
const kira = (ids, k) => ids.filter(i => kem[i] === k).length;
test('hari pertama: lima langkah dan had perkara baharu', () => {
  const s = bina(kos(), H, semua), b = baharu(s);
  assert.deepEqual(s.langkah.map(l => l.jenis), ['ulang', 'baca', 'tulis', 'kira', 'luar']);
  assert.equal(kira(b, 'baca'), 2); assert.equal(kira(b, 'tulis'), 1); assert.equal(kira(b, 'kira'), 1);
});
test('lebih 8 tertunggak: tiada perkara baharu', () => {
  const k = kos(); for (const i of ITEM.slice(0, 9)) k.rekod[i.id] = jawab(null, true, H);
  assert.equal(baharu(bina(k, '2027-01-02', semua)).length, 0);
});
test('klip yang belum lulus mengunci huruf tetapi bukan kemahiran lain', () => {
  const r = jalan(30, () => true, () => true, i => i.klip.length === 0);
  assert.ok(!Object.keys(r.k.rekod).some(i => /^(huruf|suku|kata):/.test(i)));
  assert.ok(Object.keys(r.k.rekod).some(i => i.startsWith('angka')));
});
test('tiada soalan berulang yang dikira dua kali', () => {
  const r = jalan(20, () => true, () => true);
  for (const s of r.sesi) { const q = s.langkah.flatMap(l => l.soalan).filter(q => q.mod !== 'latihan').map(q => q.id); assert.equal(new Set(q).size, q.length); }
});
function jalan(hari, betul, hadir, boleh = semua, k = kos()) {
  const sesi = []; let maks = 0, soalan = 0;
  for (let n = 0; n < hari; n++) {
    const d = tambahHari(H, n); if (!hadir(n)) continue;
    const s = bina(k, d, boleh); sesi.push(s);
    const q = s.langkah.flatMap(l => l.soalan); soalan = Math.max(soalan, q.length);
    for (const x of q) if (x.mod !== 'latihan') k.rekod[x.id] = jawab(k.rekod[x.id], betul(n, x), d);
    maks = Math.max(maks, Object.values(k.rekod).filter(r => perluUlang(r, d)).length);
  }
  return { k, sesi, maks, soalan, kuasai: Object.values(k.rekod).filter(r => r.dikuasai).length };
}
test('Tahap 2 dibuka hanya selepas Tahap 1, dan sampai ke ayat', () => {
  const r = jalan(120, () => true, () => true), mula = i => r.k.rekod[i]?.mula;
  for (const i of ['huruf:s', 'ayat:susu', 'ayat:ubi', 'sendiri:k', 'sendiri:0', 'angka:10', 'angka:0']) assert.ok(mula(i), i);
  assert.ok(mula('huruf:s') > mula('kata:mama')); assert.ok(mula('bilang:6') > mula('angka:1'));
  for (const s of r.sesi) assert.ok(s.langkah.flatMap(l => l.soalan).length <= 24);
});
test('Tahap 3 dibuka hanya selepas Tahap 2, dan sampai ke ayat dan garis nombor', () => {
  const r = jalan(200, () => true, () => true), mula = i => r.k.rekod[i]?.mula;
  for (const i of ['huruf:n', 'ayat:nasi', 'ayat:tali', 'sendiri:n', 'urut:10', 'sebelum:10']) assert.ok(mula(i), i);
  assert.ok(mula('huruf:t') > mula('kata:buku')); assert.ok(mula('urut:5') > mula('angka:6')); assert.ok(mula('surih:t') >= mula('huruf:t'));
  for (const s of r.sesi) assert.ok(s.langkah.flatMap(l => l.soalan).length <= 24);
});
test('kemajuan Tahap 1 dikekalkan bila klip Tahap 2 belum lulus', () => {
  const r = jalan(90, () => true, () => true, i => !i.klip.some(c => /[sktln]/.test(c.split(':')[1])));
  assert.ok(r.k.rekod['kata:bumi']?.dikuasai); assert.ok(!Object.keys(r.k.rekod).some(i => /^(huruf|suku|kata|ayat):.*[sk]/.test(i)));
});
test('aktiviti bersama ibu bapa Tahap 2 tidak muncul awal', () => {
  for (let n = 0; n < 20; n++) assert.ok(!LUAR[bina({ rekod: {}, kiraanSesi: n }, H, semua).langkah.at(-1).aktiviti].perlu);
  const s = new Set(); for (let n = 0; n < 20; n++) s.add(bina({ rekod: { 'huruf:s': jawab(null, true, H), 'bilang:10': jawab(null, true, H), 'huruf:t': jawab(null, true, H), 'urut:10': jawab(null, true, H) }, kiraanSesi: n }, H, semua).langkah.at(-1).aktiviti); assert.equal(s.size, LUAR.length);
});
test('ibu bapa membuka Tahap 2 awal: sesi bermula dengan s, kemudian asas yang diperlukan', () => {
  assert.ok(!baharu(bina({ rekod: {}, bukaTahap: {} }, H, semua)).some(i => tahapApp(CARI[i]) > 1));
  assert.ok(['awal:s', 'huruf:s', 'bilang:6'].every(i => baharu(bina({ rekod: {}, bukaTahap: { 2: true } }, H, semua)).includes(i)));
  const r = jalan(40, () => true, () => true, semua, { rekod: {}, bukaTahap: { 2: true } }), mula = i => r.k.rekod[i]?.mula;
  assert.ok(mula('kata:susu') && mula('ayat:susu'), 'sampai ke ayat'); assert.ok(mula('huruf:a') && !(mula('tepuk:3') < mula('huruf:a')), 'asas didahulukan');
  for (const s of r.sesi) assert.ok(baharu(s).length <= 4);
});
test('Tahap 2 ditutup semula: tidak muncul dalam sesi, rekod kekal, dan kembali bila dibuka', () => {
  const { k } = jalan(3, () => true, () => true, semua, { rekod: {}, bukaTahap: { 2: true } }), d = tambahHari(H, 6), ada = s => s.langkah.flatMap(l => l.soalan).some(q => tahapApp(CARI[q.id]) > 1);
  assert.ok(k.rekod['huruf:s']); assert.ok(!ada(bina({ ...k, bukaTahap: { 2: false } }, d, semua))); assert.ok(ada(bina(k, d, semua)));
});
test('ibu bapa membuka Tahap 3 awal: sampai ke ayat baharu; ditutup semula, tidak muncul', () => {
  const r = jalan(60, () => true, () => true, semua, { rekod: {}, bukaTahap: { 3: true } }); assert.ok(r.k.rekod['huruf:t'] && r.k.rekod['ayat:nasi']);
  const { k } = jalan(3, () => true, () => true, semua, { rekod: {}, bukaTahap: { 3: true } });
  assert.ok(!bina({ ...k, bukaTahap: { 3: false } }, tambahHari(H, 6), semua).langkah.flatMap(l => l.soalan).some(q => tahapApp(CARI[q.id]) === 3));
});
test('suis tidak menutup tahap yang sudah dicapai', () => {
  const { k } = jalan(120, () => true, () => true);
  for (const m of ['baca', 'tulis', 'kira']) { const t = tahapSemasa(m, k.rekod); assert.ok(t >= TAHAP_APP[2][m]); assert.equal(tahapDibuka(m, { ...k, bukaTahap: { 2: false, 3: false } }), t); }
});
let benih = 7; const rawak = () => (benih = (benih * 16807) % 2147483647) / 2147483647;
test('simulasi 30 hari: cepat, perlahan, kerap tertinggal', () => {
  const c = jalan(30, () => true, () => true), p = jalan(30, () => rawak() < .65, () => true), t = jalan(30, () => rawak() < .85, n => n % 3 === 0);
  console.log('cepat', c.kuasai, c.maks, c.soalan, '| perlahan', p.kuasai, p.maks, p.soalan, '| tertinggal', t.kuasai, t.maks, t.soalan);
  assert.ok(c.k.rekod['kata:mama'], 'anak cepat sampai ke "mama" dalam 30 hari');
  assert.ok(c.kuasai > p.kuasai);
  for (const r of [c, p, t]) { assert.ok(r.soalan <= 24, 'sesi tidak melebihi 24 soalan'); assert.ok(r.maks <= 12, 'tertunggak tidak menimbun'); }
});
