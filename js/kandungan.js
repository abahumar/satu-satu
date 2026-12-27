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

export const LUAR = [
  { gambar: '🥄', teks: 'Minta anak ambil 3 sudu. Tanya, "Ada berapa semuanya?" Kemudian tambah satu dan tanya lagi.' },
  { gambar: '👏', teks: 'Sebut nama ahli keluarga dan tepuk bersama mengikut suku kata. Siapa paling banyak tepukan?' },
  { gambar: '✍️', teks: 'Tulis satu garis atau huruf dengan jari di belakang badan anak. Minta dia teka, kemudian bertukar giliran.' },
  { gambar: '🔎', teks: 'Cari tiga benda di rumah yang bermula dengan bunyi "b", seperti bola dan baju.' },
  { gambar: '🍪', teks: 'Letak dua kumpulan biskut atau buah. Tanya yang mana lebih banyak, dan bagaimana dia tahu.' },
  { gambar: '📖', teks: 'Bacakan satu muka buku cerita. Minta anak ceritakan semula apa yang berlaku dengan ayatnya sendiri.' },
  { gambar: '🪜', teks: 'Naik tangga atau melangkah sambil membilang satu-satu hingga lima.' },
];
