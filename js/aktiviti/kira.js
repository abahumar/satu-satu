import { kocok, pilih1 } from '../kandungan.js'; import { BAKUL } from '../lukisan.js'; import { el, kadTitik, papar, pilih, susun, svgKata, taburan, tunggu } from '../skrin.js';
const BENDA = ['🍎', '🐟', '🥭', '🌼', '🐤', '⭐'], pilihanN = (n, maks) => { const c = []; for (let i = n ? 1 : 0; i <= maks; i++) if (i !== n) c.push(i); c.sort((a, b) => Math.abs(a - n) - Math.abs(b - n) || Math.random() - .5); return kocok([n, c[0], c[1]]); };
const had = n => n > 5 ? 10 : 5;
const kadN = (n, x) => ({ html: kadTitik(x), label: `${x} titik`, betul: x === n });

async function nampak(n, ctx) {
  const gmb = pilih1(BENDA), t = taburan(gmb, n);
  papar(ctx, t); await ctx.sebut('arahan:nampak');
  if (ctx.ajar) { await ctx.sebut('n:' + n); await tunggu(600); } else await tunggu(1200);
  t.classList.add('tutup');
  return pilih(ctx, { tanya: 'arahan:sama', atas: t, pilihan: kocok([1, 2, 3]).map(x => kadN(n, x)) });
}
async function bilang(n, ctx) {
  const t = taburan(pilih1(BENDA), n, 'button'), b = [...t.children]; let k = 0;
  papar(ctx, t); ctx.arah(() => ctx.sebut('arahan:bilang'));
  await new Promise(res => b.forEach((x, i) => { x.setAttribute('aria-label', `Benda ${i + 1}`); x.onclick = async () => { if (x.disabled) return; x.disabled = true; x.classList.add('dibilang'); ctx.disentuh(); const akhir = ++k === n, s = ctx.sebut('n:' + k); if (akhir) { await s; await tunggu(400); res(); } }; }));
  return pilih(ctx, { tanya: 'arahan:berapa', atas: t, pilihan: pilihanN(n, had(n)).map(x => kadN(n, x)) });
}
async function banding(jenis, ctx) {
  let semua = true;
  for (let i = 0; i < 2; i++) {
    const g = pilih1(BENDA); let betul;
    if (jenis === 'sama') { const n = 1 + Math.floor(Math.random() * 4); betul = await pilih(ctx, { tanya: 'arahan:sama', atas: taburan(g, n), pilihan: pilihanN(n, 5).map(x => kadN(n, x)) }); }
    else {
      const [a, z] = pilih1([[1, 3], [2, 4], [1, 4], [2, 5], [3, 5]]), n = jenis === 'lebih' ? z : a;
      betul = await pilih(ctx, { tanya: 'arahan:' + jenis, kelas: 'dua', pilihan: kocok([a, z]).map(x => ({ html: taburan(g, x).outerHTML, label: `${x} benda`, betul: x === n })) });
    }
    semua &&= betul;
  }
  return semua;
}
async function angka(n, ctx) {
  if (ctx.ajar) { const a = el('div', 'ajar', svgKata(n, { kelas: 'besar' })); a.append(n ? taburan(pilih1(BENDA), n) : el('div', 'kosong')); papar(ctx, a); await ctx.sebut(['arahan:iniAngka', 'n:' + n, 500, n ? 'n:' + n : 'arahan:tiada', ...(n ? [] : [300, 'n:0'])]); await tunggu(500); }
  if (!ctx.ajar && ctx.giliran % 2) return pilih(ctx, { tanya: 'arahan:cariBanyak', atas: svgKata(n, { kelas: 'besar' }), pilihan: pilihanN(n, had(n)).map(x => kadN(n, x)) });
  return pilih(ctx, { tanya: ['arahan:cariAngka', 'n:' + n], pilihan: pilihanN(n, had(n)).map(x => ({ html: svgKata(x), label: String(x), betul: x === n })) });
}
const kadAngka = n => ({ html: svgKata(n), label: String(n) }), rawak = (a, z) => a + Math.floor(Math.random() * (z - a + 1));
const garis = (a, z, hilang = null) => el('div', 'garis-nombor', Array.from({ length: z - a + 1 }, (_, i) => `<span data-n="${a + i}"${a + i === hilang ? ' class="hilang"' : ''}>${a + i === hilang ? '' : svgKata(a + i)}</span>`).join(''));
// Menyebut nombor satu demi satu sambil menyerlahkannya. Memulangkan false jika suara dibatalkan.
async function sebutGaris(ctx, g, dari, ke) {
  for (let n = dari; n <= ke; n++) { const s = g.querySelector(`[data-n="${n}"]`); s.classList.add('sebut'); const terus = await ctx.sebut(['n:' + n, 150]); s.classList.remove('sebut'); if (!terus) return false; }
  return true;
}
async function urut(had, ctx) {
  const mula = had - 5;
  if (ctx.ajar) { const g = garis(0, had); papar(ctx, g); if (!await ctx.sebut('arahan:garis') || !await sebutGaris(ctx, g, 0, had)) return false; await tunggu(500); }
  const dahulu = el('span', 'lubang isi', svgKata(mula));
  return susun(ctx, { tanya: ['arahan:urut', 'n:' + mula], kelas: 'nombor', dahulu, kepingan: [1, 2, 3, 4, 5].map(i => kadAngka(mula + i)) });
}
async function hilang(had, ctx) {
  const mula = had - 5; let semua = true, lalu = null;
  for (let i = 0; i < 2; i++) {
    let n; do n = rawak(mula + 1, had - 1); while (n === lalu); lalu = n;
    if (ctx.ajar && !i) { const g = garis(mula, had); papar(ctx, g); if (!await ctx.sebut('arahan:garis') || !await sebutGaris(ctx, g, mula, had)) return false; await tunggu(400); }
    semua = await pilih(ctx, { tanya: 'arahan:hilang', atas: garis(mula, had, n), pilihan: pilihanN(n, 10).map(x => ({ ...kadAngka(x), betul: x === n })) }) && semua;
  }
  return semua;
}
// Jiran di sebelah yang salah sentiasa menjadi pilihan, supaya "selepas" dan "sebelum" benar-benar dibezakan.
async function jiran(arah, had, ctx) {
  const mula = had - 5, beza = arah === 'selepas' ? 1 : -1; let semua = true, lalu = null;
  for (let i = 0; i < 2; i++) {
    let n; do n = rawak(mula + 1, had - 1); while (n === lalu); lalu = n;
    const jawapan = n + beza, tanya = ['arahan:' + arah, 'n:' + n];
    if (ctx.ajar && !i) {
      const g = garis(mula, had), serlah = x => g.querySelector(`[data-n="${x}"]`).classList; papar(ctx, g); serlah(n).add('sebut'); if (!await ctx.sebut([...tanya, 400])) return false;
      serlah(n).remove('sebut'); serlah(jawapan).add('jawapan'); if (!await ctx.sebut(['n:' + jawapan, 700])) return false;
    }
    const jauh = pilih1([n + 2 * beza, n - 2 * beza].filter(x => x >= 0 && x <= 10));
    semua = await pilih(ctx, { tanya, atas: svgKata(n, { kelas: 'besar' }), pilihan: kocok([jawapan, n - beza, jauh]).map(x => ({ ...kadAngka(x), betul: x === jawapan })) }) && semua;
  }
  return semua;
}
// Dua set nombor untuk satu aktiviti: satu bernilai n, satu lagi lebih kecil supaya jawapannya tidak sama.
const pasangan = n => kocok([n, rawak(2, n - 1)]).map(j => [rawak(1, j - 1), j]);
const benda = (g, n, kelas = '') => Array.from({ length: n }, () => `<span class="satu ${kelas}">${g}</span>`).join('');
const jawab = (ctx, n, lain) => pilih(ctx, { ...lain, pilihan: pilihanN(n, 5).map(x => ctx.giliran % 2 ? kadN(n, x) : { ...kadAngka(x), betul: x === n }) });
async function sebutBenda(ctx, senarai) {
  for (const [i, x] of senarai.entries()) { x.classList.add('sebut'); if (!await ctx.sebut(['n:' + (i + 1), 150])) return false; }
  await tunggu(500); senarai.forEach(x => x.classList.remove('sebut')); return true;
}
async function gabung(n, ctx) {
  let semua = true;
  for (const [i, [a, j]] of pasangan(n).entries()) {
    const g = pilih1(BENDA), k = el('div', 'dua-kumpulan', `<div class="kumpulan">${benda(g, a)}</div><div class="kumpulan">${benda(g, j - a)}</div>`), tanya = ['n:' + a, 'arahan:dan', 'n:' + (j - a), 300, 'arahan:gabung'];
    if (ctx.ajar && !i) { papar(ctx, k); if (!await ctx.sebut(tanya)) return false; k.classList.add('rapat'); await tunggu(700); if (!await sebutBenda(ctx, [...k.querySelectorAll('.satu')])) return false; k.classList.remove('rapat'); }
    semua = await jawab(ctx, j, { tanya, atas: k }) && semua;
  }
  return semua;
}
async function pisah(n, ctx) {
  let semua = true;
  for (const [i, dalam] of kocok(Array.from({ length: n - 1 }, (_, x) => x + 1)).slice(0, 2).entries()) {
    const g = pilih1(BENDA), k = el('div', 'dua-kumpulan', `<div class="kumpulan">${benda(g, n - dalam)}${benda(g, dalam, 'masuk')}</div><div class="bakul">${BAKUL}<div class="isi-bakul">${benda(g, dalam)}</div></div>`);
    papar(ctx, k); if (!await ctx.sebut(['arahan:semuanyaAda', 'n:' + n, 400])) return false;
    k.classList.add('tersembunyi'); await tunggu(600);
    if (ctx.ajar && !i) { if (!await ctx.sebut('arahan:sembunyi')) return false; k.classList.add('nampak-bakul'); if (!await ctx.sebut(['arahan:dalamBakul', 'n:' + dalam, 700])) return false; k.classList.remove('nampak-bakul'); }
    semua = await jawab(ctx, dalam, { tanya: 'arahan:sembunyi', semula: ['arahan:semuanyaAda', 'n:' + n, 200, 'arahan:sembunyi'], atas: k }) && semua;
  }
  return semua;
}
const TAMBAH = [['🐟', 'ikan', 'datangLagi', 'sungai'], ['🐤', 'anakAyam', 'datangLagi', 'rumput'], ['🍪', 'biskut', 'letakLagi', 'pinggan']];
const TOLAK = [['🐦', 'burung', 'terbang', 'pokok'], ['🍌', 'pisang', 'monyetAmbil', 'meja'], ['🍪', 'biskut', 'ibuMakan', 'pinggan']];
// Satu cerita: barang asal, kemudian ada yang datang atau pergi. Barang kekal di skrin supaya anak boleh membilang.
async function kisah(tolak, a, b, tema, ajar, ctx) {
  const [g, ada, ubah, tempat] = tema, hasil = tolak ? a - b : a + b, k = el('div', 'adegan tempat-' + tempat, tolak ? benda(g, a - b) + benda(g, b, 'pergi') : benda(g, a) + benda(g, b, 'datang'));
  const soalan = tolak ? 'arahan:tinggal' : 'arahan:berapa', babak1 = ['arahan:' + ada, 'n:' + a], babak2 = ['arahan:' + ubah, 'n:' + b];
  papar(ctx, k); if (!await ctx.sebut([...babak1, 400])) return false;
  k.classList.add('berubah'); if (!await ctx.sebut([...babak2, 400])) return false;
  if (ajar) { if (!await ctx.sebut(soalan) || !await sebutBenda(ctx, [...k.querySelectorAll('.satu:not(.pergi)')])) return false; }
  return jawab(ctx, hasil, { tanya: soalan, semula: [...babak1, 250, ...babak2, 250, soalan], atas: k });
}
async function cerita(jenis, n, ctx) {
  const tema = { tambah: kocok(TAMBAH), tolak: kocok(TOLAK) }; let semua = true;
  for (const [i, [a, j]] of pasangan(n).entries()) {
    const tolak = jenis === 'campur' ? i === 1 : jenis === 'tolak';
    semua = await kisah(tolak, tolak ? j : a, tolak ? a : j - a, tema[tolak ? 'tolak' : 'tambah'][i], ctx.ajar && !i, ctx) && semua;
  }
  return semua;
}
export default { nampak: (n, c) => nampak(+n, c), bilang: (n, c) => bilang(+n, c), banding, angka: (n, c) => angka(+n, c),
  urut: (n, c) => urut(+n, c), hilang: (n, c) => hilang(+n, c), selepas: (n, c) => jiran('selepas', +n, c), sebelum: (n, c) => jiran('sebelum', +n, c),
  gabung: (n, c) => gabung(+n, c), pisah: (n, c) => pisah(+n, c), tambah: (n, c) => cerita('tambah', +n, c), tolak: (n, c) => cerita('tolak', +n, c), cerita: (n, c) => cerita('campur', +n, c) };
