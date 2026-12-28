// Semua yang disebut oleh app. jenis 'bunyi' dan 'suku' perlu diluluskan ibu bapa sebelum digunakan.
// ipa: sebutan tepat untuk ElevenLabs v4 (ditulis antara garis miring).
import { AYAT, SUKU } from './kandungan.js';
export const KLIP = {};
const t = (id, jenis, teks, ipa) => { KLIP[id] = { jenis, teks, ...(ipa && { ipa }) }; };

t('bunyi:a', 'bunyi', 'a', 'a'); t('bunyi:i', 'bunyi', 'i', 'i'); t('bunyi:u', 'bunyi', 'u', 'u');
t('bunyi:m', 'bunyi', 'mmm', 'mː'); t('bunyi:b', 'bunyi', 'beh', 'bə');
t('bunyi:s', 'bunyi', 'sss', 'sː'); t('bunyi:k', 'bunyi', 'keh', 'kə');
t('bunyi:t', 'bunyi', 'teh', 'tə'); t('bunyi:l', 'bunyi', 'lll', 'lː'); t('bunyi:n', 'bunyi', 'nnn', 'nː');
for (const s of SUKU) t('suku:' + s, 'suku', s, s);

for (const w of ['ibu', 'mama', 'ubi', 'bumi', 'bas', 'jam', 'bola', 'ikan', 'kereta', 'kelapa', 'ayam', 'api', 'awan', 'itik', 'ular', 'udang', 'mata', 'mangga', 'madu', 'baju', 'buku', 'bulan', 'susu', 'kaki', 'kuku', 'suka', 'sudu', 'semut', 'singa', 'kucing', 'kuda',
  'nasi', 'batu', 'tali', 'ini', 'telur', 'tangan', 'tikus', 'topi', 'lampu', 'lebah', 'lori', 'lembu', 'nanas', 'naga', 'nenek'])
  t('kata:' + w, 'kata', w);
t('kata:meja', 'kata', 'meja', 'medʒa'); t('kata:kera', 'kata', 'kera', 'kəra');
['sifar', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'lapan', 'sembilan', 'sepuluh'].forEach((w, i) => t('n:' + i, 'kata', w));
for (const [k, a] of Object.entries(AYAT)) t('ayat:' + k, 'ayat', a.join(' ').replace(/^./, c => c.toUpperCase()) + '.');

const A = {
  mula: 'Jom kita mula!', ulang: 'Jom ingat semula.', bagus: 'Ya, betul!', bagus2: 'Pandai!', cubaLagi: 'Cuba dengar sekali lagi.', bersama: 'Yang ini. Jom tekan bersama.',
  tepuk: 'Dengar, kemudian tepuk gendang.', tepukTunjuk: 'Dengar saya tepuk dahulu.', awal: 'Yang mana bermula dengan bunyi yang sama?',
  iniBunyi: 'Dengar bunyi huruf ini.', cariHuruf: 'Cari huruf yang berbunyi', cariGambar: 'Gambar mana bermula dengan bunyi huruf ini?',
  cantum: 'Jom cantumkan bunyi.', cariSuku: 'Cari', susun: 'Susun supaya jadi', baca: 'Baca perkataan ini. Kemudian cari gambarnya.', iniPerkataan: 'Jom baca bersama.', bacaAyat: 'Baca ayat ini. Kemudian cari gambarnya.', susunAyat: 'Susun perkataan supaya jadi',
  tengok: 'Tengok saya tulis dahulu.', surih: 'Mula di titik hijau. Ikut garis.', pudar: 'Sekarang garisnya makin hilang. Cuba tulis.', sendiri: 'Tulis sendiri. Tulis',
  salahMula: 'Mula di titik hijau.', salahArah: 'Ikut arah anak panah.', salahBentuk: 'Ikut garis sampai habis.',
  nampak: 'Tengok cepat! Kemudian cari yang sama banyak.', bilang: 'Sentuh dan bilang satu-satu.', berapa: 'Ada berapa semuanya?',
  lebih: 'Yang mana lebih banyak?', kurang: 'Yang mana lebih sedikit?', sama: 'Cari yang sama banyak.', iniAngka: 'Ini angka', tiada: 'Tiada apa-apa di sini.', cariAngka: 'Cari angka', cariBanyak: 'Cari yang sama dengan angka ini.',
  garis: 'Ini garis nombor. Jom bilang bersama.', urut: 'Susun nombor ikut turutan, mula dari', hilang: 'Nombor mana yang hilang?', selepas: 'Nombor apa selepas', sebelum: 'Nombor apa sebelum',
  luar: 'Panggil ibu atau ayah. Jom main bersama!', tamat: 'Tamat untuk hari ini. Jumpa esok!', bukuKosong: 'Buku ini masih kosong. Perkataan yang awak kuasai akan masuk ke sini.',
};
for (const [k, v] of Object.entries(A)) t('arahan:' + k, 'arahan', v);

export const PERLU_LULUS = Object.keys(KLIP).filter(k => ['bunyi', 'suku'].includes(KLIP[k].jenis));
export const UJIAN = [...PERLU_LULUS, 'kata:meja', 'kata:kera'];
