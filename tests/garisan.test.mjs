import test from 'node:test'; import assert from 'node:assert/strict';
import { BENTUK, semak, rapat } from '../js/garisan.js';
const goyah = (s, a) => s.map(g => rapat(g, 3).map((p, i) => ({ x: p.x + a * Math.sin(i * .9), y: p.y + a * Math.cos(i * 1.3) })));
const balik = s => s.slice().reverse().map(g => g.slice().reverse());
const ubah = (s, f) => s.map(g => g.map(f));
for (const [id, b] of Object.entries(BENTUK)) {
  test(`${id}: tepat dan goyah lulus dalam semua mod`, () => { for (const m of ['surih', 'pudar', 'sendiri']) { assert.ok(semak(b, b, m).lulus, m); assert.ok(semak(b, goyah(b, 4), m).lulus, m + ' goyah'); } });
  test(`${id}: terbalik gagal`, () => assert.equal(semak(b, balik(b), 'surih').lulus, false));
}
test('bulatan terbalik arah diberi sebab arah', () => assert.equal(semak(BENTUK.bulatan, balik(BENTUK.bulatan), 'surih').sebab, 'arah'));
test('separuh gagal', () => assert.equal(semak(BENTUK.m, BENTUK.m.slice(0, 1), 'surih').lulus, false));
test('coretan memenuhi ruang gagal', () => {
  const z = [Array.from({ length: 60 }, (_, i) => ({ x: i % 2 ? 90 : 10, y: 10 + i * 1.6 }))];
  for (const id of ['a', 'm', 'b', 'u', 'tegak', '3']) for (const m of ['surih', 'sendiri']) assert.equal(semak(BENTUK[id], z, m).lulus, false, id + m);
});
test('tanpa angkat jari masih lulus', () => { for (const id of ['a', 'u', 'b', 'm']) assert.ok(semak(BENTUK[id], [BENTUK[id].flat()], 'surih').lulus, id); });
test('sendiri: kecil dan di tepi lulus, surih tidak', () => {
  const s = ubah(BENTUK.b, p => ({ x: p.x * .4 + 55, y: p.y * .4 + 80 }));
  assert.ok(semak(BENTUK.b, s, 'sendiri').lulus); assert.equal(semak(BENTUK.b, s, 'surih').lulus, false);
});
test('d (b cermin) tidak diterima sebagai b', () => assert.equal(semak(BENTUK.b, ubah(BENTUK.b, p => ({ x: 100 - p.x, y: p.y })), 'sendiri').lulus, false));
test('lukisan kosong atau satu titik tidak ralat', () => { assert.equal(semak(BENTUK.a, [], 'surih').lulus, false); assert.equal(semak(BENTUK.a, [[{ x: 1, y: 1 }]], 'sendiri').lulus, false); });
test('Tahap 2: bentuk yang serupa tidak tertukar semasa menulis sendiri', () => {
  for (const [a, b] of [['0', '6'], ['6', '0'], ['9', '8'], ['9', 's'], ['8', '0'], ['8', '3'], ['k', 'b'], ['s', '5'], ['s', '2'], ['s', '0'], ['s', '1'], ['7', '1']]) assert.equal(semak(BENTUK[a], BENTUK[b], 'sendiri').lulus, false, `${a} ditulis ${b}`);
  assert.equal(semak(BENTUK.s, ubah(BENTUK.s, p => ({ x: 100 - p.x, y: p.y })), 'sendiri').lulus, false, 's cermin');
});
test('Tahap 3: bentuk yang serupa tidak tertukar semasa menulis sendiri', () => {
  for (const [a, b] of [['n', 'm'], ['n', 'u'], ['u', 'n'], ['n', 'l'], ['t', 'l'], ['l', 'n'], ['b', 'l'], ['k', 't'], ['l', 't'], ['l', 'k'], ['l', 'b'], ['l', 'i'], ['t', '8']]) assert.equal(semak(BENTUK[a], BENTUK[b], 'sendiri').lulus, false, `${a} ditulis ${b}`);
  assert.ok(semak(BENTUK.l, [[{ x: 50, y: 10 }, { x: 50, y: 100 }]], 'sendiri').lulus, 'l tanpa ekor diterima');
});
test('Tahap 2: garis lurus tidak diterima sebagai surihan', () => { for (const id of ['s', 'k', '0', '6', '8', '9']) assert.equal(semak(BENTUK[id], BENTUK.condong, 'surih').lulus, false, id); });
test('Tahap 4 dan 5: bentuk yang serupa tidak tertukar semasa menulis sendiri', () => {
  for (const [a, b] of ['oa', 'ou', 'o6', 'ao', 'ad', 'da', 'db', 'bd', 'dp', 'pb', 'bp', 'p9', 'rn', 'nr', 'rp', 'np', 'ga', 'g9', '9g', 'ag', 'hn', 'nh', 'hb', 'bh', 'hk', 'kh', 'kp', 'uo']) assert.equal(semak(BENTUK[a], BENTUK[b], 'sendiri').lulus, false, `${a} ditulis ${b}`);
  for (const c of 'odprgh') for (const mod of ['surih', 'pudar', 'sendiri']) assert.ok(semak(BENTUK[c], ubah(BENTUK[c], (p) => ({ x: p.x * .9 + 6 + Math.sin(p.y / 7) * 2, y: p.y * .95 + 3 })), mod).lulus, `${c} ${mod}`);
  for (const c of 'odprgh') assert.equal(semak(BENTUK[c], BENTUK.condong, 'surih').lulus, false, c);
});
