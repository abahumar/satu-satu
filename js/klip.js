// Semua yang disebut oleh app. jenis 'bunyi' dan 'suku' perlu diluluskan ibu bapa sebelum digunakan.
// ipa: sebutan tepat untuk ElevenLabs v4 (ditulis antara garis miring).
export const KLIP = {};
const t = (id, jenis, teks, ipa) => { KLIP[id] = { jenis, teks, ...(ipa && { ipa }) }; };

t('bunyi:a', 'bunyi', 'a', 'a'); t('bunyi:i', 'bunyi', 'i', 'i'); t('bunyi:u', 'bunyi', 'u', 'u');
t('bunyi:m', 'bunyi', 'mmm', 'mː'); t('bunyi:b', 'bunyi', 'beh', 'bə');
for (const s of ['ma', 'mi', 'mu', 'ba', 'bi', 'bu']) t('suku:' + s, 'suku', s, s);

for (const w of ['ibu', 'mama', 'ubi', 'bumi', 'bas', 'jam', 'bola', 'ikan', 'kereta', 'kelapa', 'ayam', 'api', 'awan', 'itik', 'ular', 'udang', 'mata', 'mangga', 'madu', 'baju', 'buku', 'bulan'])
  t('kata:' + w, 'kata', w);
t('kata:meja', 'kata', 'meja', 'medʒa'); t('kata:kera', 'kata', 'kera', 'kəra');
['satu', 'dua', 'tiga', 'empat', 'lima'].forEach((w, i) => t('n:' + (i + 1), 'kata', w));

const A = {
  mula: 'Jom kita mula!', ulang: 'Jom ingat semula.', bagus: 'Ya, betul!', bagus2: 'Pandai!', cubaLagi: 'Cuba dengar sekali lagi.', bersama: 'Yang ini. Jom tekan bersama.',
  tepuk: 'Dengar, kemudian tepuk gendang.', tepukTunjuk: 'Dengar saya tepuk dahulu.', awal: 'Yang mana bermula dengan bunyi yang sama?',
  iniBunyi: 'Dengar bunyi huruf ini.', cariHuruf: 'Cari huruf yang berbunyi', cariGambar: 'Gambar mana bermula dengan bunyi huruf ini?',
  cantum: 'Jom cantumkan bunyi.', cariSuku: 'Cari', susun: 'Susun supaya jadi', baca: 'Baca perkataan ini. Kemudian cari gambarnya.', iniPerkataan: 'Jom baca bersama.',
  tengok: 'Tengok saya tulis dahulu.', surih: 'Mula di titik hijau. Ikut garis.', pudar: 'Sekarang garisnya makin hilang. Cuba tulis.', sendiri: 'Tulis sendiri. Tulis',
  salahMula: 'Mula di titik hijau.', salahArah: 'Ikut arah anak panah.', salahBentuk: 'Ikut garis sampai habis.',
  nampak: 'Tengok cepat! Kemudian cari yang sama banyak.', bilang: 'Sentuh dan bilang satu-satu.', berapa: 'Ada berapa semuanya?',
  lebih: 'Yang mana lebih banyak?', kurang: 'Yang mana lebih sedikit?', sama: 'Cari yang sama banyak.', iniAngka: 'Ini angka', cariAngka: 'Cari angka', cariBanyak: 'Cari yang sama dengan angka ini.',
  luar: 'Tutup skrin sekejap. Panggil ibu atau ayah.', tamat: 'Tamat untuk hari ini. Jumpa esok!', bukuKosong: 'Buku ini masih kosong. Perkataan yang awak kuasai akan masuk ke sini.',
};
for (const [k, v] of Object.entries(A)) t('arahan:' + k, 'arahan', v);

export const PERLU_LULUS = Object.keys(KLIP).filter(k => ['bunyi', 'suku'].includes(KLIP[k].jenis));
export const UJIAN = [...PERLU_LULUS, 'kata:meja', 'kata:kera'];
