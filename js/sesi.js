import { ITEM, CARI, LUAR, TAHAP_APP } from './kandungan.js';
import { perluUlang, tahapSelesai } from './jadual.js';

const HAD = { tertunggak: 8, ulang: 8, baharu: { baca: 2, tulis: 1, kira: 1 }, minimum: { baca: 4, tulis: 2, kira: 3 }, lebihan: 3 };

export function tahapSemasa(kemahiran, rekod) {
  const milik = ITEM.filter(i => i.kemahiran === kemahiran), maks = Math.max(...milik.map(i => i.tahap));
  let t = 0; while (t < maks && tahapSelesai(milik.filter(i => i.tahap === t), rekod)) t++;
  return t;
}

// Tahap item yang dibuka: ikut kemajuan anak, atau kekal dalam tahap app yang dipilih oleh ibu bapa (keadaan.pilihTahap, 0 = automatik).
export function tahapDibuka(kemahiran, { rekod, pilihTahap: n }) {
  const t = tahapSemasa(kemahiran, rekod); if (!TAHAP_APP[n]) return t;
  return Math.min(TAHAP_APP[n][kemahiran], Math.max(t, TAHAP_APP[n - 1] ? TAHAP_APP[n - 1][kemahiran] + 1 : 0));
}

function bolehMula(kemahiran, keadaan, bolehGuna) {
  const { rekod } = keadaan, t = tahapDibuka(kemahiran, keadaan);
  const boleh = ITEM.filter(i => i.kemahiran === kemahiran && i.tahap <= t && !rekod[i.id] && bolehGuna(i) && i.perlu.every(p => rekod[p]?.kotak >= 1));
  if (t <= tahapSemasa(kemahiran, rekod)) return boleh;
  // Dibuka awal: dahulukan tahap itu, kemudian asas yang diperlukannya, kemudian yang lain.
  const asas = new Set(), kumpul = i => i.perlu.forEach(p => { if (!asas.has(p)) { asas.add(p); kumpul(CARI[p]); } });
  ITEM.filter(i => i.kemahiran === kemahiran && i.tahap === t).forEach(kumpul);
  const giliran = i => i.tahap === t ? 0 : asas.has(i.id) ? 1 : 2;
  return boleh.sort((a, b) => giliran(a) - giliran(b));
}

// Membina sesi sehari. mod: 'ulang' dan 'baharu' dikira dalam jadual; 'latihan' tidak.
export function bina(keadaan, hari, bolehGuna) {
  const { rekod } = keadaan;
  // Bila ibu bapa memilih satu tahap, tahap yang lebih tinggi tidak diulang; rekodnya disimpan.
  const ditutup = i => !!TAHAP_APP[keadaan.pilihTahap] && i.tahap > tahapDibuka(i.kemahiran, keadaan);
  const dibuka = id => CARI[id] && !ditutup(CARI[id]) && bolehGuna(CARI[id]);
  const tertunggak = Object.keys(rekod).filter(id => dibuka(id) && perluUlang(rekod[id], hari))
    .sort((a, b) => rekod[a].tarikhUlang.localeCompare(rekod[b].tarikhUlang));
  const jenis = id => CARI[id].kemahiran;
  const campur = tertunggak.filter(id => jenis(id) !== 'tulis'), ulang = campur.slice(0, HAD.ulang), baki = campur.slice(HAD.ulang);
  const langkah = [{ jenis: 'ulang', soalan: ulang.map(id => ({ id, mod: 'ulang' })) }];

  for (const k of ['baca', 'tulis', 'kira']) {
    const soalan = (k === 'tulis' ? tertunggak.filter(id => jenis(id) === 'tulis') : baki.filter(id => jenis(id) === k)).slice(0, HAD.lebihan).map(id => ({ id, mod: 'ulang' }));
    const baharu = tertunggak.length > HAD.tertunggak ? [] : bolehMula(k, keadaan, bolehGuna).slice(0, HAD.baharu[k]).map(i => i.id);
    for (const id of baharu) soalan.push({ id, mod: 'baharu' });
    if (k !== 'tulis') for (const id of baharu) soalan.push({ id, mod: 'latihan' });
    // Cukupkan dengan latihan perkara paling lemah yang sudah dikenali.
    const guna = new Set([...soalan, ...langkah[0].soalan].map(q => q.id));
    const lemah = Object.keys(rekod).filter(id => dibuka(id) && jenis(id) === k && !guna.has(id)).sort((a, b) => rekod[a].kotak - rekod[b].kotak);
    while (soalan.length < HAD.minimum[k] && lemah.length) soalan.push({ id: lemah.shift(), mod: 'latihan' });
    langkah.push({ jenis: k, soalan });
  }
  const luar = LUAR.filter(a => !a.perlu || (rekod[a.perlu] && dibuka(a.perlu)));
  langkah.push({ jenis: 'luar', soalan: [], aktiviti: LUAR.indexOf(luar[(keadaan.kiraanSesi || 0) % luar.length]) });
  return { tarikh: hari, langkah, di: { langkah: 0, soalan: 0 }, siap: false };
}
