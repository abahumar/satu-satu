import test from 'node:test'; import assert from 'node:assert/strict';
import { muat, simpan, import_, eksport } from '../js/simpan.js';
const stor = (o = {}) => ({ o, getItem: k => o[k] ?? null, setItem: (k, v) => { o[k] = String(v); } });
test('kosong, simpan, muat semula', () => { const s = stor(), k = muat(s); assert.deepEqual(k.rekod, {}); k.rekod.a = { kotak: 1 }; assert.ok(simpan(k, s)); assert.equal(muat(s).rekod.a.kotak, 1); });
test('data rosak: tetap terbuka dan salinan disimpan', () => {
  for (const x of ['{rosak', 'null', '[]', '{"versi":1,"rekod":null}']) { const s = stor({ 'satu-satu': x }), k = muat(s); assert.deepEqual(k.rekod, {}); assert.equal(s.o['satu-satu-rosak'], x); }
});
test('storan penuh tidak menjatuhkan app', () => assert.equal(simpan(muat(stor()), { setItem() { throw new Error('penuh'); } }), false));
test('eksport dan import', () => { const k = muat(stor()); k.rekod['huruf:a'] = { kotak: 2 }; const d = import_(eksport(k, { 'bunyi:a': 'data:audio/mp4;base64,AA' })); assert.equal(d.keadaan.rekod['huruf:a'].kotak, 2); assert.ok(d.rakaman['bunyi:a']); });
test('import fail salah ditolak', () => { for (const x of ['abc', '{}', '{"app":"lain"}']) assert.throws(() => import_(x), /bukan salinan/); });
test('suis Tahap lama menjadi pilihan tahap', () => {
  const lama = b => muat(stor({ 'satu-satu': JSON.stringify({ versi: 1, rekod: {}, ...b }) }));
  assert.equal(lama({ bukaTahap: { 2: true } }).pilihTahap, 2); assert.equal(lama({ bukaTahap: { 2: false } }).pilihTahap, 0); assert.equal(lama({}).pilihTahap, 0); assert.equal(lama({ pilihTahap: 1 }).pilihTahap, 1); assert.ok(!('bukaTahap' in lama({ bukaTahap: {} })));
});
