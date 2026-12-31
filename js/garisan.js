// Bentuk huruf sebagai titik dalam kotak 100 x 140. Garis atas y=10, tengah y=50, dasar y=100.
// Data yang sama melukis huruf untuk dibaca dan menyemak tulisan anak.
const g = (...p) => { const o = []; for (let i = 0; i < p.length; i += 2) o.push({ x: p[i], y: p[i + 1] }); return o; };
const lengkok = (cx, cy, rx, ry, dari, ke) => {
  const n = Math.max(6, Math.ceil(Math.abs(ke - dari) / 12));
  return Array.from({ length: n + 1 }, (_, i) => { const a = (dari + (ke - dari) * i / n) * Math.PI / 180; return { x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a) }; });
};
export const BENTUK = {
  tegak: [g(50, 15, 50, 110)], mendatar: [g(12, 60, 88, 60)], condong: [g(78, 18, 22, 108)],
  lengkung: [lengkok(62, 62, 38, 44, -55, -305)], bulatan: [lengkok(50, 62, 38, 42, -90, -450)],
  a: [lengkok(48, 75, 25, 25, -35, -395), g(73, 50, 73, 100)],
  i: [g(50, 50, 50, 100), g(50, 29)],
  u: [[...g(27, 50), ...lengkok(50, 77, 23, 23, 180, 0), ...g(73, 50)], g(73, 50, 73, 100)],
  m: [g(16, 50, 16, 100), [...lengkok(33, 67, 17, 17, 180, 360), ...g(50, 100)], [...lengkok(67, 67, 17, 17, 180, 360), ...g(84, 100)]],
  b: [g(27, 10, 27, 100), lengkok(52, 75, 25, 25, -145, 215)],
  s: [[...lengkok(50, 63, 19, 13, -30, -270), ...lengkok(50, 88, 20, 12, -90, 150)]],
  k: [g(27, 10, 27, 100), g(66, 50, 29, 77, 70, 100)],
  // Hujung melengkung membezakan l daripada angka 1.
  t: [[...g(47, 18, 47, 88), ...lengkok(58, 88, 11, 12, 180, 70)], g(29, 50, 68, 50)],
  l: [[...g(45, 10, 45, 88), ...lengkok(56, 88, 11, 12, 180, 70)]],
  n: [g(27, 50, 27, 100), [...lengkok(50, 73, 23, 23, 180, 360), ...g(73, 100)]],
  o: [lengkok(50, 75, 25, 25, -90, -450)],
  d: [lengkok(48, 75, 25, 25, -35, -395), g(73, 10, 73, 100)],
  p: [g(27, 50, 27, 130), lengkok(52, 75, 25, 25, -145, 215)],
  r: [g(35, 50, 35, 100), lengkok(56, 73, 21, 23, 180, 310)],
  g: [lengkok(48, 75, 25, 25, -35, -395), [...g(73, 50, 73, 110), ...lengkok(51, 110, 22, 20, 0, 150)]],
  h: [g(27, 10, 27, 100), [...lengkok(50, 73, 23, 23, 180, 360), ...g(73, 100)]],
  // Huruf besar hanya untuk dibaca buat masa ini.
  A: [g(50, 10, 18, 100), g(50, 10, 82, 100), g(30, 68, 70, 68)], B: [g(26, 10, 26, 100), [...g(26, 10, 46, 10), ...lengkok(46, 31, 22, 21, -90, 90), ...g(26, 52, 48, 52), ...lengkok(48, 76, 26, 24, -90, 90), ...g(26, 100)]],
  D: [g(26, 10, 26, 100), [...g(26, 10, 38, 10), ...lengkok(38, 55, 40, 45, -90, 90), ...g(26, 100)]], G: [[...lengkok(54, 55, 38, 45, -45, -360), ...g(60, 55)]],
  H: [g(22, 10, 22, 100), g(78, 10, 78, 100), g(22, 54, 78, 54)], I: [g(50, 10, 50, 100), g(32, 10, 68, 10), g(32, 100, 68, 100)], K: [g(26, 10, 26, 100), g(76, 10, 28, 58, 78, 100)],
  L: [g(28, 10, 28, 100, 74, 100)], M: [g(14, 100, 14, 10, 50, 66, 86, 10, 86, 100)], N: [g(20, 100, 20, 10, 80, 100, 80, 10)], O: [lengkok(50, 55, 39, 45, -90, -450)],
  P: [g(26, 10, 26, 100), [...g(26, 10, 46, 10), ...lengkok(46, 34, 28, 24, -90, 90), ...g(26, 58)]], R: [g(26, 10, 26, 100), [...g(26, 10, 46, 10), ...lengkok(46, 32, 26, 22, -90, 90), ...g(26, 54)], g(46, 54, 76, 100)],
  S: [[...lengkok(50, 32, 25, 22, -30, -270), ...lengkok(50, 77, 27, 23, -90, 150)]], T: [g(50, 10, 50, 100), g(16, 10, 84, 10)], U: [[...g(22, 10, 22, 70), ...lengkok(50, 70, 28, 30, 180, 0), ...g(78, 10)]],
  0: [lengkok(50, 55, 27, 45, -90, -450)],
  1: [g(50, 10, 50, 100)],
  2: [[...lengkok(50, 34, 24, 24, -165, 20), ...g(26, 100, 76, 100)]],
  3: [[...lengkok(48, 31, 21, 21, -155, 90), ...lengkok(48, 76, 25, 24, -90, 150)]],
  4: [g(56, 10, 22, 70, 82, 70), g(62, 42, 62, 100)],
  5: [[...g(34, 12, 31, 50), ...lengkok(48, 71, 26, 28, -125, 145)], g(34, 12, 72, 12)],
  6: [[...lengkok(70, 75, 44, 65, -90, -180), ...lengkok(50, 75, 24, 25, 180, -180)]],
  7: [g(25, 12, 75, 12, 42, 100)],
  8: [[...lengkok(50, 32, 20, 21, -40, -270), ...lengkok(50, 76.5, 24, 23.5, -90, 270), ...lengkok(50, 32, 20, 21, 90, -40)]],
  9: [[...lengkok(48, 35, 24, 25, 0, -360), ...g(68, 100)]],
};

const jarak = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const panjang = s => s.reduce((t, l) => t + l.slice(1).reduce((u, p, i) => u + jarak(p, l[i]), 0), 0);

// Titik pada selang sekata supaya lukisan pantas dan perlahan dinilai sama.
export function rapat(garis, selang) {
  if (garis.length < 2) return garis.slice();
  const o = [garis[0]]; let baki = selang;
  for (let i = 1; i < garis.length; i++) {
    let a = garis[i - 1]; const b = garis[i]; let d = jarak(a, b);
    while (d >= baki && d > 0) { const f = baki / d; a = { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f }; o.push(a); d = jarak(a, b); baki = selang; }
    baki -= d;
  }
  const h = garis.at(-1); if (jarak(o.at(-1), h) > .5) o.push(h);
  return o;
}

function kotak(s) { const p = s.flat(), x = p.map(q => q.x), y = p.map(q => q.y); const x0 = Math.min(...x), x1 = Math.max(...x), y0 = Math.min(...y), y1 = Math.max(...y); return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, besar: Math.max(x1 - x0, y1 - y0) }; }
export function padankan(lukisan, bentuk) {
  const l = kotak(lukisan), b = kotak(bentuk); if (l.besar < 8) return null;
  const f = b.besar / l.besar;
  return lukisan.map(s => s.map(p => ({ x: (p.x - l.cx) * f + b.cx, y: (p.y - l.cy) * f + b.cy })));
}

// Berapa bahagian bentuk dilalui mengikut turutan.
function liput(sasaran, titik, tol) {
  let k = 0, kena = 0;
  for (const p of titik) for (let maju = true; maju && k < sasaran.length;) {
    maju = false;
    for (let j = 0; j < 3 && k + j < sasaran.length; j++) if (jarak(p, sasaran[k + j]) <= tol) { k += j + 1; kena++; maju = j === 0 && jarak(p, sasaran[k] || { x: 1e9, y: 0 }) <= tol * .5; break; }
  }
  return Math.min(1, kena / sasaran.length);
}

const MOD = { surih: { tol: 15, liputan: .82 }, pudar: { tol: 17, liputan: .78 }, sendiri: { tol: 18, liputan: .72 } };
// Bentuk kecil atau hampir serupa (contohnya 6 dan 0) perlukan toleransi lebih rapat dalam mod sendiri supaya bentuk lain tidak diterima.
const RAPAT = new Map([[BENTUK.s, .6], [BENTUK[0], .6], [BENTUK[6], .6], [BENTUK[9], .8], [BENTUK.n, .8], [BENTUK.t, .7], [BENTUK.l, .9], [BENTUK.o, .6], [BENTUK.r, .6], [BENTUK.g, .8], [BENTUK.h, .9]]);
// Bentuk yang hampir serupa: tulisan sendiri ditolak jika jelas lebih dekat dengan bentuk lain ini.
const SERUPA = new Map(Object.entries({ o: 'au6', a: 'odgu', d: 'ab', u: 'oanm', n: 'rhpm', r: 'npt', h: 'nbk', b: 'hdp', p: 'rnb', k: 'ph', g: '9a', 9: 'g' }).map(([c, x]) => [BENTUK[c], [...x].map(y => BENTUK[y])]));
// Purata jarak dua hala selepas saiznya disamakan; urutan dan arah tidak dikira.
function beza(lukisan, bentuk) {
  const l = padankan(lukisan, bentuk).flatMap(s => rapat(s, 5)), b = bentuk.flatMap(s => rapat(s, 5)), purata = (x, y) => x.reduce((t, p) => t + Math.min(...y.map(q => jarak(p, q))), 0) / x.length;
  return purata(l, b) + purata(b, l);
}
// l ditulis sekali jalan. Garis tambahan hanya diterima jika menyambung garis tadi, supaya t dan k tidak diterima sebagai l.
const bersambung = s => s.every((g, i) => !i || panjang([g]) < 12 || jarak(g[0], s[i - 1].at(-1)) <= 18);
export function semak(bentuk, lukisanAsal, mod = 'surih') {
  const { tol: asas, liputan: had } = MOD[mod], tol = asas * (mod === 'sendiri' && RAPAT.get(bentuk) || 1), gagal = (sebab, liputan = 0) => ({ lulus: false, sebab, liputan });
  let lukisan = lukisanAsal.filter(s => s.length); if (!lukisan.length) return gagal('bentuk');
  if (mod === 'sendiri') { lukisan = padankan(lukisan, bentuk); if (!lukisan || (bentuk === BENTUK.l && !bersambung(lukisan))) return gagal('bentuk'); }
  const titik = lukisan.flatMap(s => rapat(s, 2)), sasaran = bentuk.flatMap(s => rapat(s, 6));
  const liputan = liput(sasaran, titik, tol), songsang = liput([...sasaran].reverse(), titik, tol);
  if (panjang(lukisan) > panjang(bentuk) * 2.3 + 20) return gagal('coret', liputan);
  // Kaki tengah m ialah satu-satunya beza daripada n, jadi had sesat n lebih ketat.
  const sesat = titik.filter(p => !sasaran.some(q => jarak(p, q) <= tol * 1.3)).length / titik.length;
  if (sesat > (mod === 'sendiri' && bentuk === BENTUK.n ? .12 : .22)) return gagal('bentuk', liputan);
  const mula = jarak(titik[0], sasaran[0]) <= tol * 1.7;
  if (liputan >= had && mula && mod === 'sendiri' && SERUPA.get(bentuk)?.some(b => beza(lukisan, b) < beza(lukisan, bentuk) * .7)) return gagal('bentuk', liputan);
  if (liputan >= had && mula) return { lulus: true, sebab: null, liputan };
  if (songsang >= had && songsang > liputan) return gagal('arah', liputan);
  return gagal(mula ? 'bentuk' : 'mula', liputan);
}
