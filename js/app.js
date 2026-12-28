import { bina } from './sesi.js'; import { jawab, hariIni } from './jadual.js'; import { CARI, LUAR, PERKATAAN, GAMBAR } from './kandungan.js';
import * as simpanan from './simpan.js'; import * as suara from './suara.js'; import { el, svgKata, tunggu } from './skrin.js'; import { KANCIL, BUAYA, IKON } from './lukisan.js';
import baca from './aktiviti/baca.js'; import kira from './aktiviti/kira.js'; import tulis from './aktiviti/tulis.js'; import { bukaIbuBapa, menuTahap, namaTahap } from './ibubapa.js';

const AKTIVITI = { ...baca, ...kira, ...tulis }, app = document.getElementById('app');
export const K = { data: simpanan.muat() };
export const simpan = () => simpanan.simpan(K.data);
export const bolehGuna = i => i.klip.every(c => suara.lulus(c, K.data));
let pembersih = [], bertukar = 0;

function bersihkan() { bertukar++; pembersih.forEach(f => f()); pembersih = []; suara.senyap(); }
export function skrin(kelas, ...nod) { bersihkan(); app.className = kelas; app.replaceChildren(...nod); }

function konteks(akar, { ajar, giliran, uji }) {
  let ulangan = null, masa;
  const jaga = () => { clearTimeout(masa); masa = setTimeout(() => ulangan?.(), 14000); };
  pembersih.push(() => { clearTimeout(masa); ulangan = null; });
  return {
    akar, ajar, giliran, sebut: suara.sebut, senyap: suara.senyap, disentuh: jaga, bersih: f => pembersih.push(f),
    arah(f) { ulangan = f; f(); jaga(); }, ulang() { jaga(); ulangan?.(); }, diam() { ulangan = null; clearTimeout(masa); },
    simpanTulisan(c, garis) { if (!uji) K.data.tulisan[c] = garis.map(g => g.filter((_, i) => i % 2 === 0 || i === g.length - 1).map(p => ({ x: Math.round(p.x), y: Math.round(p.y) }))); },
  };
}
function bingkai(jumlah, di, balik) {
  const butang = (kelas, ikon, nama) => { const b = el('button', 'bulat ' + kelas, ikon); b.setAttribute('aria-label', nama); return b; };
  const rumah = butang('', IKON.rumah, 'Balik ke sungai'), semula = butang('', IKON.semula, 'Mula semula aktiviti'), ulang = butang('suara', IKON.suara, 'Dengar semula'), kanan = el('div', 'kanan'), akar = el('section', 'akar'), atas = el('header', 'atas-skrin');
  const titik = el('div', 'maju', Array.from({ length: jumlah }, (_, i) => `<i class="${i < di ? 'sudah' : i === di ? 'kini' : ''}"></i>`).join('')); titik.setAttribute('aria-hidden', 'true');
  rumah.onclick = () => balik(); kanan.append(semula, ulang); atas.append(rumah, titik, kanan); skrin('aktiviti', atas, akar); return { akar, ulang, semula };
}
// Aktiviti boleh dimulakan semula, tetapi kesilapan sebelum itu tetap dikira supaya "dikuasai" kekal jujur.
export function jalankan(id, { ajar = false, giliran = 0, uji = false, jumlah = 1, di = 0, balik = rumah } = {}) {
  const [jenis, nilai] = id.split(':'); let silap = false;
  return new Promise((selesai, gagal) => {
    const mula = () => {
      const { akar, ulang, semula } = bingkai(jumlah, di, balik), ini = bertukar, ctx = konteks(akar, { ajar, giliran, uji }); ctx.tersilap = () => { silap = true; };
      ulang.onclick = () => ctx.ulang(); semula.onclick = mula;
      AKTIVITI[jenis](nilai, ctx).then(betul => { if (ini === bertukar) { ctx.diam(); selesai(betul && !silap); } }, gagal); // Skrin yang sudah ditinggalkan diabaikan.
    };
    mula();
  });
}

function sesiHariIni() {
  const h = hariIni(); if (K.data.sesi?.tarikh !== h) { K.data.sesi = bina(K.data, h, bolehGuna); simpan(); }
  const s = K.data.sesi; // Langkah tanpa soalan dilangkau.
  while (!s.siap && s.langkah[s.di.langkah].jenis !== 'luar' && s.di.soalan >= s.langkah[s.di.langkah].soalan.length) { s.di.langkah++; s.di.soalan = 0; }
  return s;
}
// Butang untuk ibu bapa: tekan dan tahan supaya anak tidak tertekan; klik biasa memaparkan caranya. Papan kekunci (detail 0) terus jalan.
function tahan(b, buat, { cara = 'Tekan dan tahan', diketik } = {}) {
  const nama = b.textContent; let t, petunjuk; const lepas = () => { clearTimeout(t); b.classList.remove('tekan'); };
  b.onpointerdown = () => { lepas(); if (b.disabled) return; b.classList.add('tekan'); t = setTimeout(() => { lepas(); buat(); }, 1000); };
  b.onpointerup = b.onpointerleave = b.onpointercancel = lepas; b.oncontextmenu = e => e.preventDefault();
  b.onclick = e => { if (e.detail === 0) return buat(); b.textContent = cara; clearTimeout(petunjuk); petunjuk = setTimeout(() => { b.textContent = nama; }, 3000); diketik?.(); };
  pembersih.push(() => { clearTimeout(t); clearTimeout(petunjuk); });
}
const LANDSKAP = [[17, 70], [33, 52], [50, 68], [66, 50], [82, 66]], POTRET = [[30, 73], [66, 62], [32, 50], [66, 39], [34, 28]];
export function rumah(lompatDari = null) {
  const s = sesiHariIni(), n = s.siap ? 5 : s.di.langkah, sungai = el('div', 'sungai'), kancil = el('div', 'letak-kancil', KANCIL);
  LANDSKAP.forEach(([x, y], i) => { const b = el('div', 'letak-buaya' + (i < n ? ' lepas' : ''), BUAYA); const [px, py] = POTRET[i]; b.style.cssText = `--x:${x}%;--y:${y}%;--px:${px}%;--py:${py}%`; sungai.append(b); });
  const letak = i => { const [x, y] = i >= 5 ? [92, 26] : LANDSKAP[i], [px, py] = i >= 5 ? [74, 13] : POTRET[i]; kancil.style.cssText = `--x:${x}%;--y:${y}%;--px:${px}%;--py:${py}%`; };
  letak(lompatDari ?? n); sungai.append(kancil);
  const mula = el('button', 'mula-besar', IKON.main), buku = el('button', 'buka-buku', '📖'), ibubapa = el('button', 'ibubapa', 'Ibu bapa'), tahap = el('button', 'ibubapa pilih-tahap', `Tahap: ${namaTahap().replace('Tahap ', '')}`);
  mula.setAttribute('aria-label', 'Mula'); buku.setAttribute('aria-label', 'Buku Saya'); mula.onclick = () => { mula.disabled = true; langkah(); }; buku.onclick = bukuSaya;
  skrin('rumah', el('div', 'tebing jauh'), el('div', 'tebing dekat'), sungai, ...(s.siap ? [buku] : [mula]), tahap, ibubapa);
  tahan(ibubapa, pagar); tahan(tahap, menuTahap); // Ketikan anak tidak menukar tahap.
  if (lompatDari !== null) { const ini = bertukar; tunggu(350).then(async () => { if (ini !== bertukar) return; letak(n); await suara.sebut(s.siap ? ['arahan:tamat'] : [500, 'n:' + (n + 1 <= 5 ? n + 1 : 5)]); }); }
}
function pagar() {
  const a = 3 + Math.floor(Math.random() * 6), b = 4 + Math.floor(Math.random() * 5), d = el('form', 'pagar', `<label>Untuk ibu bapa: ${a} × ${b} = <input inputmode="numeric" autocomplete="off" size="3" aria-label="Jawapan"></label><div><button type="button" class="sekunder">Batal</button><button type="submit">Buka</button></div>`);
  d.onsubmit = e => { e.preventDefault(); if (+d.querySelector('input').value === a * b) bukaIbuBapa(); else { d.querySelector('input').value = ''; d.querySelector('input').focus(); } }; d.querySelector('.sekunder').onclick = () => rumah();
  skrin('pagar-skrin', d); d.querySelector('input').focus();
}

async function langkah() {
  const s = K.data.sesi, no = s.di.langkah, L = s.langkah[no];
  if (L.jenis === 'luar') return luar(L);
  if (no === 0 || s.langkah.slice(0, no).every(x => !x.soalan.length)) { const ini = bertukar; if (s.di.soalan === 0) await suara.sebut('arahan:mula'); if (ini !== bertukar) return; }
  while (s.di.soalan < L.soalan.length) {
    const q = L.soalan[s.di.soalan], i = CARI[q.id], r = K.data.rekod[q.id];
    if (!i || !bolehGuna(i)) { s.di.soalan++; continue; }
    const betul = await jalankan(q.id, { ajar: (q.mod === 'baharu' && !i.cubaDulu) || !!q.semula, giliran: (r?.hariBetul.length || 0) + (q.mod === 'latihan' ? 1 : 0), jumlah: L.soalan.length, di: s.di.soalan });
    if (q.mod !== 'latihan') {
      const baharu = jawab(r, betul, s.tarikh, { sudahTahu: q.mod === 'baharu' && i.cubaDulu }); K.data.rekod[q.id] = baharu;
      const w = q.id.split(':')[1]; if (baharu.dikuasai && PERKATAAN[w] && q.id === 'kata:' + w && !K.data.buku.includes(w)) K.data.buku.push(w);
      if (!betul) L.soalan.push({ id: q.id, mod: 'latihan', semula: true });
    }
    s.di.soalan++; simpan();
  }
  s.di = { langkah: no + 1, soalan: 0 }; simpan(); rumah(no);
}
export function luar(L, cuba) {
  const a = LUAR[L.aktiviti % LUAR.length], k = el('section', 'luar', `<p class="untuk">Untuk ibu atau ayah: buat bersama anak, kira-kira 1 minit</p><span class="gambar">${a.gambar}</span><h1>${a.tajuk}</h1><ol>${a.langkah.map(l => `<li>${l}</li>`).join('')}</ol>`);
  const siap = el('button', 'siap-luar', 'Sudah buat'), langkau = el('button', 'langkau', 'Langkau hari ini'), b = el('div', 'luar-butang'); b.append(siap, langkau); k.append(b);
  const tamat = cuba || (() => { const s = K.data.sesi; siap.disabled = langkau.disabled = true; s.siap = true; K.data.kiraanSesi++; K.data.sejarah = [...K.data.sejarah.filter(t => t !== s.tarikh), s.tarikh]; simpan(); rumah(4); });
  const panggil = () => suara.sebut('arahan:luar'); skrin('luar-skrin', k); // Ketikan anak hanya memanggil ibu atau ayah sekali lagi.
  for (const x of [siap, langkau]) tahan(x, () => tamat(), { cara: 'Tahan: ' + x.textContent, diketik: panggil });
  panggil();
}
function bukuSaya() {
  const tutup = el('button', 'bulat', IKON.rumah), isi = el('div', 'buku'); tutup.setAttribute('aria-label', 'Balik'); tutup.onclick = () => rumah();
  if (!K.data.buku.length) isi.append(el('div', 'buku-kosong', '📖'));
  for (const w of K.data.buku) { const b = el('button', 'muka', `<span class="gambar">${GAMBAR[w]}</span>${svgKata(w, { bentuk: K.data.tulisan, kelas: 'tulisan-anak' })}`); b.setAttribute('aria-label', w); b.onclick = () => suara.sebut('kata:' + w); isi.append(b); }
  skrin('buku-skrin', tutup, isi); if (!K.data.buku.length) suara.sebut('arahan:bukuKosong');
}

document.addEventListener('visibilitychange', () => { if (document.hidden) suara.senyap(); else if (app.classList.contains('rumah') && K.data.sesi?.tarikh !== hariIni()) rumah(); });
await suara.sedia(); rumah(); navigator.storage?.persist?.();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');
