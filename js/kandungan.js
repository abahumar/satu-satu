// Huruf baharu bagi setiap tahap membaca, mengikut turutan diajar.
export const HURUF_TAHAP = { 1: ['a', 'm', 'i', 'b', 'u'], 2: ['s', 'k'], 3: ['t', 'l', 'n'] };
export const HURUF = Object.values(HURUF_TAHAP).flat();
const tahapHuruf = h => +Object.keys(HURUF_TAHAP).find(t => HURUF_TAHAP[t].includes(h));
export const tahapTeks = t => Math.max(...[...t].map(tahapHuruf));
// Huruf yang sudah diajar pada tahap teks ini, supaya pilihan jawapan tidak mendahului pelajaran.
export const hurufSetakat = t => HURUF.filter(h => tahapHuruf(h) <= tahapTeks(t));
// Emoji batu dan tali terlalu baharu untuk sesetengah tablet, jadi kedua-duanya dilukis.
const lukis = isi => `<svg class="lukis" viewBox="0 0 100 100" aria-hidden="true">${isi}</svg>`;
const BATU = lukis('<path d="M8 74C6 52 22 30 44 26c22-5 42 12 48 38 3 14-6 20-20 20H22C13 84 9 81 8 74z" fill="#8f979c"/><path d="M22 54c5-11 14-18 26-19 8 0 11 6 4 10-9 4-15 8-20 14-5 5-13 2-10-5z" fill="#b9c0c4"/><path d="M60 52l9 10-4 11M32 72l12-3" fill="none" stroke="#666f75" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>');
const JALUR = 'M88 86C70 92 58 84 60 72M50 20c22 0 36 11 36 26S72 72 50 72 14 61 14 46s14-26 36-26zM50 34c12 0 20 5 20 12s-8 12-20 12-20-5-20-12 8-12 20-12z';
const TALI = lukis(`<g fill="none" stroke-linecap="round"><path d="${JALUR}" stroke="#9a6a34" stroke-width="13"/><path d="${JALUR}" stroke="#dcae6c" stroke-width="8"/><path d="${JALUR}" stroke="#9a6a34" stroke-width="8" stroke-dasharray="2 9" stroke-linecap="butt"/></g>`);
export const GAMBAR = {
  ibu: '👩🏽', mama: '👩🏽', ubi: '🍠', bumi: '🌍', bas: '🚌', jam: '⏰', bola: '⚽', ikan: '🐟', kereta: '🚗', kelapa: '🥥', ayam: '🐔', api: '🔥', awan: '☁️',
  itik: '🦆', ular: '🐍', udang: '🦐', mata: '👁️', mangga: '🥭', madu: '🍯', baju: '👕', buku: '📖', bulan: '🌙',
  susu: '🥛', kaki: '🦶', kuku: '💅', suka: '❤️', sudu: '🥄', semut: '🐜', singa: '🦁', kucing: '🐱', kuda: '🐴',
  nasi: '🍚', batu: BATU, tali: TALI, ini: '👉', telur: '🥚', tangan: '✋', tikus: '🐭', topi: '👒', lampu: '💡', lebah: '🐝', lori: '🚚', lembu: '🐄', nanas: '🍍', naga: '🐉', nenek: '👵🏽',
};
export const PERKATAAN = { mama: { suku: ['ma', 'ma'] }, ibu: { suku: ['i', 'bu'] }, ubi: { suku: ['u', 'bi'] }, bumi: { suku: ['bu', 'mi'] },
  susu: { suku: ['su', 'su'] }, kuku: { suku: ['ku', 'ku'] }, buku: { suku: ['bu', 'ku'] }, kaki: { suku: ['ka', 'ki'] }, suka: { suku: ['su', 'ka'] },
  mata: { suku: ['ma', 'ta'] }, batu: { suku: ['ba', 'tu'] }, tali: { suku: ['ta', 'li'] }, nasi: { suku: ['na', 'si'] }, ini: { suku: ['i', 'ni'] } };
export const SUKU = ['ma', 'mi', 'mu', 'ba', 'bi', 'bu', 'su', 'si', 'sa', 'ku', 'ka', 'ki', 'ta', 'tu', 'li', 'la', 'na', 'ni'];
export const sukuSetakat = t => SUKU.filter(s => tahapTeks(s) <= tahapTeks(t));
// Ayat pendek; id ialah perkataan terakhir. Huruf besar belum diajar, jadi ayat dipaparkan dengan huruf kecil.
export const AYAT = { susu: ['mama', 'suka', 'susu'], ubi: ['ibu', 'suka', 'ubi'], buku: ['mama', 'suka', 'buku'],
  nasi: ['ibu', 'suka', 'nasi'], batu: ['ini', 'batu'], tali: ['ini', 'tali'] };
export const tahapAyat = a => Math.max(...AYAT[a].map(tahapTeks));
// Dua ayat lain yang sudah boleh dibaca; yang bermula sama didahulukan supaya anak perlu membaca sampai habis.
export function pilihanAyat(a) {
  const lain = kocok(Object.keys(AYAT).filter(x => x !== a && tahapAyat(x) <= tahapAyat(a)));
  return kocok([a, ...lain.sort((x, y) => (AYAT[y][0] === AYAT[a][0]) - (AYAT[x][0] === AYAT[a][0])).slice(0, 2)]);
}
// Dua perkataan terakhir setiap tahap sengaja tidak pernah dilatih.
export const SEMAKAN = { 1: ['ibu', 'mama', 'bumi', 'abu', 'bau'], 2: ['susu', 'kaki', 'buku', 'siku', 'saku'], 3: ['mata', 'nasi', 'tali', 'labu', 'satu'] };
export const tahapSemakan = rekod => Object.keys(SEMAKAN).map(Number).filter(t => HURUF_TAHAP[t].every(h => rekod['huruf:' + h])).pop() || 0;
export const AWAL = { a: ['ayam', 'api', 'awan'], i: ['ikan', 'itik', 'ibu'], u: ['ular', 'udang', 'ubi'], m: ['mata', 'mangga', 'madu'], b: ['bola', 'baju', 'buku', 'bulan', 'bas'], s: ['susu', 'sudu', 'semut', 'singa'], k: ['kaki', 'kucing', 'kuda', 'kereta', 'kelapa'], t: ['telur', 'tangan', 'tikus', 'topi', 'tali'], l: ['lampu', 'lebah', 'lori', 'lembu'], n: ['nasi', 'nanas', 'naga', 'nenek'] };
export const TEPUK = { 1: ['bas', 'jam'], 2: ['bola', 'ikan', 'ibu', 'mata'], 3: ['kereta', 'kelapa'] };
const MAKSUD_SAMA = [['ibu', 'mama']];

export const kocok = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const pilih1 = a => a[Math.floor(Math.random() * a.length)];

// Satu perkataan betul dan dua gambar lain. ubi/bumi sahaja tidak cukup untuk "ibu", jadi gambar biasa boleh menjadi pilihan ketiga.
export function pilihanKata(w) {
  const elak = new Set([w, ...MAKSUD_SAMA.filter(p => p.includes(w)).flat()]);
  const dekat = kocok(Object.keys(PERKATAAN).filter(x => !elak.has(x) && tahapTeks(x) <= tahapTeks(w)));
  const guna = dekat[0], tamat = new Set([...elak, guna, ...MAKSUD_SAMA.filter(p => p.includes(guna)).flat()]);
  const lain = dekat.find(x => !tamat.has(x)) || pilih1(['ikan', 'bola', 'api'].filter(x => !tamat.has(x)));
  return kocok([w, guna, lain]);
}

const item = (id, kemahiran, tahap, nama, { perlu = [], klip = [], cubaDulu = false } = {}) => ({ id, kemahiran, tahap, nama, perlu, klip, cubaDulu });
const B = h => 'bunyi:' + h, S = s => 'suku:' + s;
const huruf = h => item('huruf:' + h, 'baca', tahapTeks(h), `Bunyi huruf ${h}`, { klip: [B(h)] });
const suku = s => item('suku:' + s, 'baca', tahapTeks(s), `Suku kata ${s}`, { perlu: [...s].map(h => 'huruf:' + h), klip: [...[...s].map(B), S(s)] });
const kata = w => item('kata:' + w, 'baca', tahapTeks(w), `Baca "${w}"`, {
  perlu: [...new Set(PERKATAAN[w].suku.map(s => (s.length > 1 ? 'suku:' : 'huruf:') + s))], klip: [...new Set(PERKATAAN[w].suku.map(s => (s.length > 1 ? S : B)(s)))] });

const awal = (h, tahap = 0) => item('awal:' + h, 'baca', tahap, `Bunyi awal ${h}`, { cubaDulu: true });
const ayat = a => item('ayat:' + a, 'baca', tahapAyat(a), `Baca ayat "${AYAT[a].join(' ')}"`, { perlu: AYAT[a].map(w => 'kata:' + w) });

const baca = [
  ...[2, 1, 3].map(n => item('tepuk:' + n, 'baca', 0, `Tepuk ${n} suku kata`, { cubaDulu: true })),
  ...HURUF_TAHAP[1].map(h => awal(h)),
  huruf('a'), huruf('m'), suku('ma'), kata('mama'), huruf('i'), suku('mi'), huruf('b'), suku('ba'), suku('bi'), huruf('u'), kata('ubi'), suku('mu'), suku('bu'), kata('ibu'), kata('bumi'),
  awal('s', 2), huruf('s'), suku('su'), kata('susu'), suku('si'), suku('sa'), awal('k', 2), huruf('k'), suku('ku'), kata('kuku'), kata('buku'), suku('ka'), kata('suka'), ayat('susu'), suku('ki'), kata('kaki'), ayat('ubi'), ayat('buku'),
  awal('t', 3), huruf('t'), suku('ta'), kata('mata'), suku('tu'), kata('batu'), awal('l', 3), huruf('l'), suku('li'), kata('tali'), suku('la'), awal('n', 3), huruf('n'), suku('na'), kata('nasi'), ayat('nasi'), suku('ni'), kata('ini'), ayat('batu'), ayat('tali'),
];
const GARIS = { tegak: 'Garis tegak', mendatar: 'Garis mendatar', condong: 'Garis condong', lengkung: 'Garis lengkung', bulatan: 'Bulatan' };
const tulis = Object.entries(GARIS).map(([g, n]) => item('surih:' + g, 'tulis', 0, n));
const AKSARA = { 1: [...HURUF_TAHAP[1], '1', '2', '3', '4', '5'], 2: [...HURUF_TAHAP[2], '6', '7', '8', '9', '0'], 3: HURUF_TAHAP[3] }, NAMA = { surih: 'Surih', pudar: 'Tulis dengan panduan pudar', sendiri: 'Tulis sendiri' };
for (const [tahap, aksara] of Object.entries(AKSARA)) for (let n = 0; n < aksara.length + 2; n++) for (const [j, mod] of ['surih', 'pudar', 'sendiri'].entries()) {
  const c = aksara[n - j]; if (!c) continue;
  const h = HURUF.includes(c);
  tulis.push(item(`${mod}:${c}`, 'tulis', +tahap, `${NAMA[mod]}: ${c}`, { perlu: [...(j ? [`${['surih', 'pudar'][j - 1]}:${c}`] : []), (h ? 'huruf:' : 'angka:') + c], klip: h ? [B(c)] : [] }));
}
const kira = [
  ...[1, 2, 3].map(n => item('nampak:' + n, 'kira', 0, `Nampak ${n} tanpa membilang`, { cubaDulu: true })),
  ...[2, 3, 4, 5].map(n => item('bilang:' + n, 'kira', 1, `Bilang ${n} barang`, { cubaDulu: true })),
  item('banding:lebih', 'kira', 2, 'Lebih banyak', { cubaDulu: true }), item('banding:kurang', 'kira', 2, 'Lebih sedikit', { cubaDulu: true }), item('banding:sama', 'kira', 2, 'Sama banyak', { cubaDulu: true }),
  ...[1, 2, 3, 4, 5].map(n => item('angka:' + n, 'kira', 3, `Angka ${n}`)),
  ...[6, 7, 8, 9, 10].flatMap(n => [item('bilang:' + n, 'kira', 4, `Bilang ${n} barang`, { cubaDulu: true }), item('angka:' + n, 'kira', 4, `Angka ${n}`, { perlu: ['bilang:' + n] })]),
  item('angka:0', 'kira', 4, 'Angka 0'),
  // Garis nombor: bahagian 0 hingga 5 dahulu, kemudian 5 hingga 10.
  ...[[5, '0 hingga 5', [0, 1, 2, 3, 4, 5]], [10, '5 hingga 10', [6, 7, 8, 9, 10]]].flatMap(([n, julat, angka]) => [
    item('urut:' + n, 'kira', 5, `Susun nombor ${julat}`, { perlu: [...(n > 5 ? ['urut:5'] : []), ...angka.map(a => 'angka:' + a)] }),
    ...[['hilang', 'Nombor yang hilang'], ['selepas', 'Nombor selepas'], ['sebelum', 'Nombor sebelum']].map(([j, nama]) => item(`${j}:${n}`, 'kira', 5, `${nama}, ${julat}`, { perlu: ['urut:' + n] }))]),
];
export const ITEM = [...baca, ...kira, ...tulis];
export const CARI = Object.fromEntries(ITEM.map(i => [i.id, i]));

// Tahap app yang boleh dipilih oleh ibu bapa, dan tahap item tertinggi yang sepadan bagi setiap kemahiran.
export const TAHAP_APP = {
  1: { nama: 'Huruf a, i, u, m, b dan nombor 1 hingga 5', baca: 1, tulis: 1, kira: 3 },
  2: { nama: 'Huruf s dan k, ayat pendek, dan nombor 6 hingga 10', baca: 2, tulis: 2, kira: 4 },
  3: { nama: 'Huruf t, l dan n, ayat baharu, dan garis nombor 0 hingga 10', baca: 3, tulis: 3, kira: 5 },
};
export const tahapApp = i => Object.keys(TAHAP_APP).map(Number).find(n => i.tahap <= TAHAP_APP[n][i.kemahiran]);

// Aktiviti tanpa skrin. Dibaca oleh ibu bapa, dibuat bersama anak. `perlu`: hanya selepas anak bermula dengan perkara itu.
export const LUAR = [
  { gambar: '🥄🥄🥄', tajuk: 'Bilang sudu', langkah: ['Ambil 3 batang sudu dan letak di depan anak.', 'Minta anak sentuh setiap sudu sambil membilang: satu, dua, tiga.', 'Tanya, "Ada berapa semuanya?" Jawapannya tiga.'] },
  { gambar: '👏', tajuk: 'Tepuk nama', langkah: ['Sebut nama anak perlahan-lahan mengikut suku kata.', 'Tepuk tangan sekali bagi setiap suku kata. Contoh: I-bu, dua tepuk.', 'Buat pula dengan nama ahli keluarga yang lain.'] },
  { gambar: '✍️', tajuk: 'Teka garisan', langkah: ['Lukis satu garis atau bulatan dengan jari di belakang badan anak.', 'Minta anak teka apa yang anda lukis.', 'Tukar giliran. Anak pula melukis di belakang badan anda.'] },
  { gambar: '🔎', tajuk: 'Cari bunyi b', langkah: ['Sebut "bola" dan "baju". Beritahu anak kedua-duanya bermula dengan bunyi b.', 'Cari bersama satu lagi benda di rumah yang bermula dengan bunyi b.', 'Kalau susah, beri pilihan: "Buku atau kerusi?"'] },
  { gambar: '🍪', tajuk: 'Mana lebih banyak?', langkah: ['Buat dua kumpulan biskut atau buah: satu ada 2, satu lagi ada 4.', 'Tanya, "Yang mana lebih banyak?"', 'Bilang kedua-dua kumpulan bersama untuk memastikan.'] },
  { gambar: '📖', tajuk: 'Baca bersama', langkah: ['Pilih satu buku cerita dan bacakan satu muka surat.', 'Tanya, "Apa yang berlaku tadi?"', 'Dengar anak bercerita dengan ayatnya sendiri. Tidak perlu tepat.'] },
  { gambar: '👣', tajuk: 'Lima langkah', langkah: ['Berdiri di sebelah anak.', 'Melangkah bersama sambil membilang satu hingga lima.', 'Berhenti dan tanya, "Berapa langkah kita tadi?" Jawapannya lima.'] },
  { perlu: 'bilang:10', gambar: '🔟', tajuk: 'Bilang sepuluh', langkah: ['Letak 10 barang kecil di depan anak, contohnya penyepit baju.', 'Minta anak alihkan satu demi satu sambil membilang.', 'Tanya, "Ada berapa semuanya?" Jawapannya sepuluh.'] },
  { perlu: 'huruf:s', gambar: '🔎', tajuk: 'Cari bunyi s', langkah: ['Sebut "susu" dan "sudu". Beritahu anak kedua-duanya bermula dengan bunyi s.', 'Cari bersama satu lagi benda di rumah yang bermula dengan bunyi s.', 'Kalau susah, beri pilihan: "Sabun atau meja?"'] },
  { perlu: 'huruf:t', gambar: '🔎', tajuk: 'Cari bunyi t', langkah: ['Sebut "topi" dan "tali". Beritahu anak kedua-duanya bermula dengan bunyi t.', 'Cari bersama satu lagi benda di rumah yang bermula dengan bunyi t.', 'Kalau susah, beri pilihan: "Tuala atau baju?"'] },
  { perlu: 'urut:10', gambar: '🔢', tajuk: 'Lompat garis nombor', langkah: ['Tulis 0 hingga 10 pada kertas dan susun sebaris di lantai.', 'Minta anak lompat dari 0 sambil menyebut setiap nombor.', 'Berhenti di satu nombor dan tanya, "Nombor apa selepas ini?"'] },
];
