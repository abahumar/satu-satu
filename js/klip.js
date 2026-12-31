// Semua yang disebut oleh app. jenis 'bunyi' dan 'suku' perlu diluluskan ibu bapa sebelum digunakan.
// ipa: sebutan tepat untuk ElevenLabs v4 (ditulis antara garis miring).
import { AYAT, SUKU } from './kandungan.js';
export const KLIP = {};
const t = (id, jenis, teks, ipa) => { KLIP[id] = { jenis, teks, ...(ipa && { ipa }) }; };

t('bunyi:a', 'bunyi', 'a', 'a'); t('bunyi:i', 'bunyi', 'i', 'i'); t('bunyi:u', 'bunyi', 'u', 'u');
t('bunyi:m', 'bunyi', 'mmm', 'mː'); t('bunyi:b', 'bunyi', 'beh', 'bə');
t('bunyi:s', 'bunyi', 'sss', 'sː'); t('bunyi:k', 'bunyi', 'keh', 'kə');
t('bunyi:t', 'bunyi', 'teh', 'tə'); t('bunyi:l', 'bunyi', 'lll', 'lː'); t('bunyi:n', 'bunyi', 'nnn', 'nː');
t('bunyi:o', 'bunyi', 'o', 'o'); t('bunyi:d', 'bunyi', 'deh', 'də'); t('bunyi:p', 'bunyi', 'peh', 'pə'); t('bunyi:r', 'bunyi', 'rrr', 'rː'); t('bunyi:g', 'bunyi', 'geh', 'ɡə'); t('bunyi:h', 'bunyi', 'heh', 'hə');
for (const s of SUKU) t('suku:' + s, 'suku', s, s.replace('g', 'ɡ')); // ɡ ialah simbol IPA. Jangan jana semula gi, du, gu, ru: bunyinya dipotong daripada gigi, sudu, lagu, rusa.

for (const w of ['ibu', 'mama', 'ubi', 'bumi', 'bas', 'jam', 'bola', 'ikan', 'kereta', 'kelapa', 'ayam', 'api', 'awan', 'itik', 'ular', 'udang', 'mata', 'mangga', 'madu', 'baju', 'buku', 'bulan', 'susu', 'kaki', 'kuku', 'suka', 'sudu', 'semut', 'singa', 'kucing', 'kuda',
  'nasi', 'batu', 'tali', 'ini', 'telur', 'tangan', 'tikus', 'topi', 'lampu', 'lebah', 'lori', 'lembu', 'nanas', 'naga', 'nenek',
  'pipi', 'kopi', 'oren', 'otak', 'orang', 'ombak', 'dadu', 'daun', 'duit', 'pisang', 'payung', 'pintu', 'pokok', 'roti', 'rusa', 'gigi', 'bahu', 'lagu', 'rumah', 'robot', 'gajah', 'gitar', 'gunting', 'gunung', 'hidung', 'hujan', 'harimau', 'hadiah'])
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
  iniKecil: 'Ini huruf kecil.', iniBesar: 'Ini huruf besar. Bunyinya sama.', cariBesar: 'Cari huruf besar untuk huruf ini.', cariKecil: 'Cari huruf kecil untuk huruf ini.',
  dan: 'dan', gabung: 'Kalau dicampur, ada berapa semuanya?', semuanyaAda: 'Semuanya ada', sembunyi: 'Ada yang masuk ke dalam bakul. Berapa yang ada di dalam bakul?', dalamBakul: 'Di dalam bakul ada',
  ikan: 'Ada ikan di sungai.', anakAyam: 'Ada anak ayam di atas rumput.', biskut: 'Ada biskut di atas pinggan.', burung: 'Ada burung di atas pokok.', pisang: 'Ada pisang di atas meja.',
  datangLagi: 'Datang lagi.', letakLagi: 'Ibu letak lagi.', terbang: 'Terbang pergi.', monyetAmbil: 'Monyet ambil.', ibuMakan: 'Ibu makan.', tinggal: 'Berapa yang tinggal?',
  luar: 'Panggil ibu atau ayah. Jom main bersama!', tamat: 'Tamat untuk hari ini. Jumpa esok!', bukuKosong: 'Buku ini masih kosong. Perkataan yang awak kuasai akan masuk ke sini.',
};
for (const [k, v] of Object.entries(A)) t('arahan:' + k, 'arahan', v);

export const PERLU_LULUS = Object.keys(KLIP).filter(k => ['bunyi', 'suku'].includes(KLIP[k].jenis));
export const UJIAN = [...PERLU_LULUS, 'kata:meja', 'kata:kera'];
