export const HURUF = ['a', 'm', 'i', 'b', 'u'];
export const GAMBAR = {
  ibu: '👩🏽', mama: '👩🏽', ubi: '🍠', bumi: '🌍', bas: '🚌', jam: '⏰', bola: '⚽', ikan: '🐟', kereta: '🚗', kelapa: '🥥', ayam: '🐔', api: '🔥', awan: '☁️',
  itik: '🦆', ular: '🐍', udang: '🦐', mata: '👁️', mangga: '🥭', madu: '🍯', baju: '👕', buku: '📖', bulan: '🌙',
};
export const PERKATAAN = { mama: { suku: ['ma', 'ma'] }, ibu: { suku: ['i', 'bu'] }, ubi: { suku: ['u', 'bi'] }, bumi: { suku: ['bu', 'mi'] } };
export const SEMAKAN = ['ibu', 'mama', 'bumi', 'abu', 'bau']; // abu dan bau sengaja tidak pernah dilatih
export const AWAL = { a: ['ayam', 'api', 'awan'], i: ['ikan', 'itik', 'ibu'], u: ['ular', 'udang', 'ubi'], m: ['mata', 'mangga', 'madu'], b: ['bola', 'baju', 'buku', 'bulan', 'bas'] };
export const TEPUK = { 1: ['bas', 'jam'], 2: ['bola', 'ikan', 'ibu', 'mata'], 3: ['kereta', 'kelapa'] };
const MAKSUD_SAMA = [['ibu', 'mama']];

export const kocok = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const pilih1 = a => a[Math.floor(Math.random() * a.length)];

// Satu perkataan betul dan dua gambar lain. ubi/bumi sahaja tidak cukup untuk "ibu", jadi gambar biasa boleh menjadi pilihan ketiga.
export function pilihanKata(w) {
  const elak = new Set([w, ...MAKSUD_SAMA.filter(p => p.includes(w)).flat()]);
  const dekat = kocok(Object.keys(PERKATAAN).filter(x => !elak.has(x)));
  const guna = dekat[0], tamat = new Set([...elak, guna, ...MAKSUD_SAMA.filter(p => p.includes(guna)).flat()]);
  const lain = dekat.find(x => !tamat.has(x)) || pilih1(['ikan', 'bola', 'api'].filter(x => !tamat.has(x)));
  return kocok([w, guna, lain]);
}

const item = (id, kemahiran, tahap, nama, { perlu = [], klip = [], cubaDulu = false } = {}) => ({ id, kemahiran, tahap, nama, perlu, klip, cubaDulu });
const B = h => 'bunyi:' + h, S = s => 'suku:' + s;
const huruf = h => item('huruf:' + h, 'baca', 1, `Bunyi huruf ${h}`, { klip: [B(h)] });
const suku = s => item('suku:' + s, 'baca', 1, `Suku kata ${s}`, { perlu: [...s].map(h => 'huruf:' + h), klip: [...[...s].map(B), S(s)] });
const kata = w => item('kata:' + w, 'baca', 1, `Baca "${w}"`, {
  perlu: [...new Set(PERKATAAN[w].suku.map(s => (s.length > 1 ? 'suku:' : 'huruf:') + s))], klip: [...new Set(PERKATAAN[w].suku.map(s => (s.length > 1 ? S : B)(s)))] });

const baca = [
  ...[2, 1, 3].map(n => item('tepuk:' + n, 'baca', 0, `Tepuk ${n} suku kata`, { cubaDulu: true })),
  ...HURUF.map(h => item('awal:' + h, 'baca', 0, `Bunyi awal ${h}`, { cubaDulu: true })),
  huruf('a'), huruf('m'), suku('ma'), kata('mama'), huruf('i'), suku('mi'), huruf('b'), suku('ba'), suku('bi'), huruf('u'), kata('ubi'), suku('mu'), suku('bu'), kata('ibu'), kata('bumi'),
];
const GARIS = { tegak: 'Garis tegak', mendatar: 'Garis mendatar', condong: 'Garis condong', lengkung: 'Garis lengkung', bulatan: 'Bulatan' };
const tulis = Object.entries(GARIS).map(([g, n]) => item('surih:' + g, 'tulis', 0, n));
const aksara = [...HURUF, '1', '2', '3', '4', '5'], NAMA = { surih: 'Surih', pudar: 'Tulis dengan panduan pudar', sendiri: 'Tulis sendiri' };
for (let n = 0; n < aksara.length + 2; n++) for (const [j, mod] of ['surih', 'pudar', 'sendiri'].entries()) {
  const c = aksara[n - j]; if (!c) continue;
  const h = HURUF.includes(c);
  tulis.push(item(`${mod}:${c}`, 'tulis', 1, `${NAMA[mod]}: ${c}`, { perlu: [...(j ? [`${['surih', 'pudar'][j - 1]}:${c}`] : []), (h ? 'huruf:' : 'angka:') + c], klip: h ? [B(c)] : [] }));
}
const kira = [
  ...[1, 2, 3].map(n => item('nampak:' + n, 'kira', 0, `Nampak ${n} tanpa membilang`, { cubaDulu: true })),
  ...[2, 3, 4, 5].map(n => item('bilang:' + n, 'kira', 1, `Bilang ${n} barang`, { cubaDulu: true })),
  item('banding:lebih', 'kira', 2, 'Lebih banyak', { cubaDulu: true }), item('banding:kurang', 'kira', 2, 'Lebih sedikit', { cubaDulu: true }), item('banding:sama', 'kira', 2, 'Sama banyak', { cubaDulu: true }),
  ...[1, 2, 3, 4, 5].map(n => item('angka:' + n, 'kira', 3, `Angka ${n}`)),
];
export const ITEM = [...baca, ...kira, ...tulis];
export const CARI = Object.fromEntries(ITEM.map(i => [i.id, i]));

// Aktiviti tanpa skrin. Dibaca oleh ibu bapa, dibuat bersama anak.
export const LUAR = [
  { gambar: '🥄🥄🥄', tajuk: 'Bilang sudu', langkah: ['Ambil 3 batang sudu dan letak di depan anak.', 'Minta anak sentuh setiap sudu sambil membilang: satu, dua, tiga.', 'Tanya, "Ada berapa semuanya?" Jawapannya tiga.'] },
  { gambar: '👏', tajuk: 'Tepuk nama', langkah: ['Sebut nama anak perlahan-lahan mengikut suku kata.', 'Tepuk tangan sekali bagi setiap suku kata. Contoh: I-bu, dua tepuk.', 'Buat pula dengan nama ahli keluarga yang lain.'] },
  { gambar: '✍️', tajuk: 'Teka garisan', langkah: ['Lukis satu garis atau bulatan dengan jari di belakang badan anak.', 'Minta anak teka apa yang anda lukis.', 'Tukar giliran. Anak pula melukis di belakang badan anda.'] },
  { gambar: '🔎', tajuk: 'Cari bunyi b', langkah: ['Sebut "bola" dan "baju". Beritahu anak kedua-duanya bermula dengan bunyi b.', 'Cari bersama satu lagi benda di rumah yang bermula dengan bunyi b.', 'Kalau susah, beri pilihan: "Buku atau kerusi?"'] },
  { gambar: '🍪', tajuk: 'Mana lebih banyak?', langkah: ['Buat dua kumpulan biskut atau buah: satu ada 2, satu lagi ada 4.', 'Tanya, "Yang mana lebih banyak?"', 'Bilang kedua-dua kumpulan bersama untuk memastikan.'] },
  { gambar: '📖', tajuk: 'Baca bersama', langkah: ['Pilih satu buku cerita dan bacakan satu muka surat.', 'Tanya, "Apa yang berlaku tadi?"', 'Dengar anak bercerita dengan ayatnya sendiri. Tidak perlu tepat.'] },
  { gambar: '👣', tajuk: 'Lima langkah', langkah: ['Berdiri di sebelah anak.', 'Melangkah bersama sambil membilang satu hingga lima.', 'Berhenti dan tanya, "Berapa langkah kita tadi?" Jawapannya lima.'] },
];
