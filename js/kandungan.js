// Huruf baharu bagi setiap tahap membaca, mengikut turutan diajar.
export const HURUF_TAHAP = { 1: ['a', 'm', 'i', 'b', 'u'], 2: ['s', 'k'], 3: ['t', 'l', 'n'], 4: ['o', 'd', 'p'], 5: ['r', 'g', 'h'] };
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
const MUKA = '<circle cx="50" cy="52" r="38" fill="#c98a5e"/><path d="M12 50C12 6 88 6 88 50 76 40 70 32 64 26 50 38 28 42 12 50z" fill="#33231c"/><circle cx="37" cy="54" r="4.5" fill="#10353a"/><circle cx="63" cy="54" r="4.5" fill="#10353a"/><path d="M40 74c6 7 14 7 20 0" fill="none" stroke="#10353a" stroke-width="4" stroke-linecap="round"/>';
// Anak panah menunjukkan bahagian badan yang dimaksudkan. Emoji gigi terlalu baharu untuk sesetengah tablet.
const PIPI = lukis(MUKA + '<ellipse cx="27" cy="67" rx="10" ry="8" fill="#f0555b"/><ellipse cx="73" cy="67" rx="10" ry="8" fill="#f0555b"/><path d="M98 96 82 80M82 92V79h13" fill="none" stroke="#1d5fa8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>');
const BAHU = lukis('<path d="M10 98c0-28 14-38 40-38s40 10 40 38z" fill="#4a9fd8"/><path d="M42 46h16v18H42z" fill="#b87a50"/><circle cx="50" cy="30" r="20" fill="#c98a5e"/><path d="M30 30C28 2 72 2 70 30 62 26 58 22 55 17 48 24 40 28 30 30z" fill="#33231c"/><path d="M64 62c14 2 23 10 25 24l-17-3z" fill="#ffbe2e"/><path d="M95 40 81 58M81 45v14h13" fill="none" stroke="#e2572b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>');
const GIGI = lukis('<path d="M50 24c-8-8-34-10-34 16 0 16 8 20 10 34 2 12 4 18 9 18 8 0 5-26 15-26s7 26 15 26c5 0 7-6 9-18 2-14 10-18 10-34 0-26-26-24-34-16z" fill="#fff" stroke="#7fa3ad" stroke-width="4" stroke-linejoin="round"/><path d="M27 36c1-7 6-9 11-8" fill="none" stroke="#cfe3e8" stroke-width="5" stroke-linecap="round"/>');
export const GAMBAR = {
  ibu: '👩🏽', mama: '👩🏽', ubi: '🍠', bumi: '🌍', bas: '🚌', jam: '⏰', bola: '⚽', ikan: '🐟', kereta: '🚗', kelapa: '🥥', ayam: '🐔', api: '🔥', awan: '☁️',
  itik: '🦆', ular: '🐍', udang: '🦐', mata: '👁️', mangga: '🥭', madu: '🍯', baju: '👕', buku: '📖', bulan: '🌙',
  susu: '🥛', kaki: '🦶', kuku: '💅', suka: '❤️', sudu: '🥄', semut: '🐜', singa: '🦁', kucing: '🐱', kuda: '🐴',
  nasi: '🍚', batu: BATU, tali: TALI, ini: '👉', telur: '🥚', tangan: '✋', tikus: '🐭', topi: '👒', lampu: '💡', lebah: '🐝', lori: '🚚', lembu: '🐄', nanas: '🍍', naga: '🐉', nenek: '👵🏽',
  pipi: PIPI, kopi: '☕', oren: '🍊', otak: '🧠', orang: '🧍', ombak: '🌊', dadu: '🎲', daun: '🍃', duit: '💵', pisang: '🍌', payung: '☂️', pintu: '🚪', pokok: '🌳',
  roti: '🍞', rusa: '🦌', gigi: GIGI, bahu: BAHU, lagu: '🎵', rumah: '🏠', robot: '🤖', gajah: '🐘', gitar: '🎸', gunting: '✂️', gunung: '⛰️', hidung: '👃🏽', hujan: '🌧️', harimau: '🐅', hadiah: '🎁',
};
export const PERKATAAN = { mama: { suku: ['ma', 'ma'] }, ibu: { suku: ['i', 'bu'] }, ubi: { suku: ['u', 'bi'] }, bumi: { suku: ['bu', 'mi'] },
  susu: { suku: ['su', 'su'] }, kuku: { suku: ['ku', 'ku'] }, buku: { suku: ['bu', 'ku'] }, kaki: { suku: ['ka', 'ki'] }, suka: { suku: ['su', 'ka'] },
  mata: { suku: ['ma', 'ta'] }, batu: { suku: ['ba', 'tu'] }, tali: { suku: ['ta', 'li'] }, nasi: { suku: ['na', 'si'] }, ini: { suku: ['i', 'ni'] },
  bola: { suku: ['bo', 'la'] }, kuda: { suku: ['ku', 'da'] }, sudu: { suku: ['su', 'du'] }, pipi: { suku: ['pi', 'pi'] }, topi: { suku: ['to', 'pi'] }, kopi: { suku: ['ko', 'pi'] },
  roti: { suku: ['ro', 'ti'] }, rusa: { suku: ['ru', 'sa'] }, lori: { suku: ['lo', 'ri'] }, gigi: { suku: ['gi', 'gi'] }, lagu: { suku: ['la', 'gu'] }, bahu: { suku: ['ba', 'hu'] } };
export const SUKU = ['ma', 'mi', 'mu', 'ba', 'bi', 'bu', 'su', 'si', 'sa', 'ku', 'ka', 'ki', 'ta', 'tu', 'li', 'la', 'na', 'ni', 'bo', 'da', 'du', 'pi', 'to', 'ko', 'pa', 'ti', 'ro', 'ru', 'lo', 'ri', 'gi', 'gu', 'hu', 'ha'];
// Suku kata daripada huruf lama yang hanya diperlukan oleh perkataan tahap kemudian.
const LEWAT = { ti: 5, lo: 5 };
export const tahapSuku = t => Math.max(LEWAT[t] || 0, tahapTeks(t));
export const sukuSetakat = t => SUKU.filter(s => tahapSuku(s) <= tahapSuku(t));
// Pasangan yang membentuk perkataan tidak sesuai jika dipaparkan bersama.
const ELAK = [['ba', 'bi'], ['bu', 'to'], ['gi', 'la']];
export const seiring = (x, a) => ELAK.some(p => p.includes(x) && a.some(y => y !== x && p.includes(y)));
// Ayat pendek; id ialah perkataan terakhir. Huruf besar belum diajar, jadi ayat dipaparkan dengan huruf kecil.
export const AYAT = { susu: ['mama', 'suka', 'susu'], ubi: ['ibu', 'suka', 'ubi'], buku: ['mama', 'suka', 'buku'],
  nasi: ['ibu', 'suka', 'nasi'], batu: ['ini', 'batu'], tali: ['ini', 'tali'],
  bola: ['ini', 'bola'], kuda: ['ibu', 'suka', 'kuda'], ibu: ['ini', 'topi', 'ibu'], kopi: ['mama', 'suka', 'kopi'],
  roti: ['mama', 'suka', 'roti'], rusa: ['ini', 'rusa'], lori: ['ini', 'lori'], mama: ['ini', 'gigi', 'mama'] };
export const tahapAyat = a => Math.max(...AYAT[a].map(tahapTeks));
// Dua ayat lain yang sudah boleh dibaca; yang bermula sama didahulukan supaya anak perlu membaca sampai habis.
export function pilihanAyat(a) {
  const lain = kocok(Object.keys(AYAT).filter(x => x !== a && tahapAyat(x) <= tahapAyat(a)));
  return kocok([a, ...lain.sort((x, y) => (AYAT[y][0] === AYAT[a][0]) - (AYAT[x][0] === AYAT[a][0])).slice(0, 2)]);
}
// Dua perkataan terakhir setiap tahap sengaja tidak pernah dilatih.
export const SEMAKAN = { 1: ['ibu', 'mama', 'bumi', 'abu', 'bau'], 2: ['susu', 'kaki', 'buku', 'siku', 'saku'], 3: ['mata', 'nasi', 'tali', 'labu', 'satu'], 4: ['bola', 'kuda', 'topi', 'dadu', 'paku'], 5: ['roti', 'gigi', 'lori', 'guru', 'hari'] };
export const tahapSemakan = rekod => Object.keys(SEMAKAN).map(Number).filter(t => HURUF_TAHAP[t].every(h => rekod['huruf:' + h])).pop() || 0;
export const AWAL = { a: ['ayam', 'api', 'awan'], i: ['ikan', 'itik', 'ibu'], u: ['ular', 'udang', 'ubi'], m: ['mata', 'mangga', 'madu'], b: ['bola', 'baju', 'buku', 'bulan', 'bas'], s: ['susu', 'sudu', 'semut', 'singa'], k: ['kaki', 'kucing', 'kuda', 'kereta', 'kelapa'], t: ['telur', 'tangan', 'tikus', 'topi', 'tali'], l: ['lampu', 'lebah', 'lori', 'lembu'], n: ['nasi', 'nanas', 'naga', 'nenek'],
  o: ['oren', 'otak', 'orang', 'ombak'], d: ['daun', 'duit', 'dadu'], p: ['pisang', 'payung', 'pintu', 'pokok'], r: ['roti', 'rusa', 'rumah', 'robot'], g: ['gajah', 'gitar', 'gunting', 'gunung'], h: ['hidung', 'hujan', 'harimau', 'hadiah'] };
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
const suku = s => item('suku:' + s, 'baca', tahapSuku(s), `Suku kata ${s}`, { perlu: [...s].map(h => 'huruf:' + h), klip: [...[...s].map(B), S(s)] });
const kata = w => item('kata:' + w, 'baca', tahapTeks(w), `Baca "${w}"`, {
  perlu: [...new Set(PERKATAAN[w].suku.map(s => (s.length > 1 ? 'suku:' : 'huruf:') + s))], klip: [...new Set(PERKATAAN[w].suku.map(s => (s.length > 1 ? S : B)(s)))] });

const awal = (h, tahap = 0) => item('awal:' + h, 'baca', tahap, `Bunyi awal ${h}`, { cubaDulu: true });
// Huruf besar dipadankan dengan huruf kecil yang sudah dikenali, bermula pada Tahap 4.
const besar = h => item('besar:' + h, 'baca', Math.max(4, tahapHuruf(h)), `Huruf besar ${h.toUpperCase()}`, { perlu: ['huruf:' + h], klip: [B(h)] });
export const hurufBesarSetakat = h => hurufSetakat(tahapHuruf(h) > 3 ? h : 'n');
const ayat = a => item('ayat:' + a, 'baca', tahapAyat(a), `Baca ayat "${AYAT[a].join(' ')}"`, { perlu: AYAT[a].map(w => 'kata:' + w) });

const baca = [
  ...[2, 1, 3].map(n => item('tepuk:' + n, 'baca', 0, `Tepuk ${n} suku kata`, { cubaDulu: true })),
  ...HURUF_TAHAP[1].map(h => awal(h)),
  huruf('a'), huruf('m'), suku('ma'), kata('mama'), huruf('i'), suku('mi'), huruf('b'), suku('ba'), suku('bi'), huruf('u'), kata('ubi'), suku('mu'), suku('bu'), kata('ibu'), kata('bumi'),
  awal('s', 2), huruf('s'), suku('su'), kata('susu'), suku('si'), suku('sa'), awal('k', 2), huruf('k'), suku('ku'), kata('kuku'), kata('buku'), suku('ka'), kata('suka'), ayat('susu'), suku('ki'), kata('kaki'), ayat('ubi'), ayat('buku'),
  awal('t', 3), huruf('t'), suku('ta'), kata('mata'), suku('tu'), kata('batu'), awal('l', 3), huruf('l'), suku('li'), kata('tali'), suku('la'), awal('n', 3), huruf('n'), suku('na'), kata('nasi'), ayat('nasi'), suku('ni'), kata('ini'), ayat('batu'), ayat('tali'),
  awal('o', 4), huruf('o'), suku('bo'), kata('bola'), ayat('bola'), besar('a'), besar('m'), awal('d', 4), huruf('d'), suku('da'), kata('kuda'), ayat('kuda'), besar('i'), besar('b'), suku('du'), kata('sudu'), besar('u'), besar('s'),
  awal('p', 4), huruf('p'), suku('pi'), kata('pipi'), suku('to'), kata('topi'), ayat('ibu'), besar('k'), besar('t'), suku('ko'), kata('kopi'), ayat('kopi'), suku('pa'), ...['l', 'n', 'o', 'd', 'p'].map(besar),
  awal('r', 5), huruf('r'), suku('ro'), suku('ti'), kata('roti'), ayat('roti'), suku('ru'), kata('rusa'), ayat('rusa'), suku('lo'), suku('ri'), kata('lori'), ayat('lori'), besar('r'),
  awal('g', 5), huruf('g'), suku('gi'), kata('gigi'), ayat('mama'), suku('gu'), kata('lagu'), besar('g'), awal('h', 5), huruf('h'), suku('hu'), kata('bahu'), suku('ha'), besar('h'),
];
const GARIS = { tegak: 'Garis tegak', mendatar: 'Garis mendatar', condong: 'Garis condong', lengkung: 'Garis lengkung', bulatan: 'Bulatan' };
const tulis = Object.entries(GARIS).map(([g, n]) => item('surih:' + g, 'tulis', 0, n));
const AKSARA = { 1: [...HURUF_TAHAP[1], '1', '2', '3', '4', '5'], 2: [...HURUF_TAHAP[2], '6', '7', '8', '9', '0'], 3: HURUF_TAHAP[3], 4: HURUF_TAHAP[4], 5: HURUF_TAHAP[5] }, NAMA = { surih: 'Surih', pudar: 'Tulis dengan panduan pudar', sendiri: 'Tulis sendiri' };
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
  // Gabung dan pisah nombor, kemudian cerita tambah dan tolak, semuanya dengan barang.
  ...[3, 4, 5].flatMap(n => [item('gabung:' + n, 'kira', 6, `Gabung dua kumpulan hingga ${n}`, { perlu: ['angka:' + n, ...(n > 3 ? ['gabung:' + (n - 1)] : [])] }), item('pisah:' + n, 'kira', 6, `Pisah ${n} kepada dua bahagian`, { perlu: ['gabung:' + n, ...(n > 3 ? ['pisah:' + (n - 1)] : [])] })]),
  ...[3, 5].flatMap(n => [item('tambah:' + n, 'kira', 7, `Cerita tambah hingga ${n}`, { perlu: ['gabung:' + n, ...(n > 3 ? ['tambah:3'] : [])] }), item('tolak:' + n, 'kira', 7, `Cerita tolak daripada ${n}`, { perlu: ['pisah:' + n, 'tambah:' + n, ...(n > 3 ? ['tolak:3'] : [])] })]),
  item('cerita:5', 'kira', 7, 'Cerita tambah dan tolak bercampur', { perlu: ['tambah:5', 'tolak:5'] }),
];
export const ITEM = [...baca, ...kira, ...tulis];
export const CARI = Object.fromEntries(ITEM.map(i => [i.id, i]));

// Tahap app yang boleh dipilih oleh ibu bapa, dan tahap item tertinggi yang sepadan bagi setiap kemahiran.
export const TAHAP_APP = {
  1: { nama: 'Huruf a, i, u, m, b dan nombor 1 hingga 5', baca: 1, tulis: 1, kira: 3 },
  2: { nama: 'Huruf s dan k, ayat pendek, dan nombor 6 hingga 10', baca: 2, tulis: 2, kira: 4 },
  3: { nama: 'Huruf t, l dan n, ayat baharu, dan garis nombor 0 hingga 10', baca: 3, tulis: 3, kira: 5 },
  4: { nama: 'Huruf o, d dan p, huruf besar, dan gabung atau pisah nombor hingga 5', baca: 4, tulis: 4, kira: 6 },
  5: { nama: 'Huruf r, g dan h, ayat baharu, dan cerita tambah tolak hingga 5', baca: 5, tulis: 5, kira: 7 },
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
  { perlu: 'huruf:p', gambar: '🔎', tajuk: 'Cari bunyi p', langkah: ['Sebut "pisang" dan "pintu". Beritahu anak kedua-duanya bermula dengan bunyi p.', 'Cari bersama satu lagi benda di rumah yang bermula dengan bunyi p.', 'Kalau susah, beri pilihan: "Pinggan atau cawan?"'] },
  { perlu: 'pisah:5', gambar: '🤲', tajuk: 'Tangan mana?', langkah: ['Tunjuk 5 barang kecil, kemudian bahagikan ke dalam dua tangan dan tutup.', 'Buka satu tangan. Tanya, "Berapa dalam tangan yang satu lagi?"', 'Buka tangan itu dan bilang bersama. Tukar bahagian dan main lagi.'] },
  { perlu: 'huruf:r', gambar: '🔎', tajuk: 'Cari bunyi r', langkah: ['Sebut "roti" dan "rumah". Beritahu anak kedua-duanya bermula dengan bunyi r.', 'Cari bersama satu lagi benda di rumah yang bermula dengan bunyi r.', 'Kalau susah, beri pilihan: "Rak atau pintu?"'] },
  { perlu: 'cerita:5', gambar: '🍪', tajuk: 'Cerita biskut', langkah: ['Letak 3 biskut di atas pinggan. Tambah 2 lagi dan tanya, "Ada berapa semuanya?"', 'Makan 1 biskut bersama. Tanya, "Berapa yang tinggal?"', 'Minta anak pula buat cerita, dan anda menjawab.'] },
];
