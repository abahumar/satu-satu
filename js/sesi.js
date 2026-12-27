import { ITEM, CARI, LUAR } from './kandungan.js';
import { perluUlang, tahapSelesai } from './jadual.js';

const HAD = { tertunggak: 8, ulang: 8, baharu: { baca: 2, tulis: 1, kira: 1 }, minimum: { baca: 4, tulis: 2, kira: 3 }, lebihan: 3 };

export function tahapSemasa(kemahiran, rekod) {
  const milik = ITEM.filter(i => i.kemahiran === kemahiran), maks = Math.max(...milik.map(i => i.tahap));
  let t = 0; while (t < maks && tahapSelesai(milik.filter(i => i.tahap === t), rekod)) t++;
  return t;
}

function bolehMula(kemahiran, rekod, bolehGuna) {
  const t = tahapSemasa(kemahiran, rekod);
  return ITEM.filter(i => i.kemahiran === kemahiran && i.tahap <= t && !rekod[i.id] && bolehGuna(i) && i.perlu.every(p => rekod[p]?.kotak >= 1));
}

// Membina sesi sehari. mod: 'ulang' dan 'baharu' dikira dalam jadual; 'latihan' tidak.
export function bina(keadaan, hari, bolehGuna) {
  const { rekod } = keadaan;
  const tertunggak = Object.keys(rekod).filter(id => CARI[id] && bolehGuna(CARI[id]) && perluUlang(rekod[id], hari))
    .sort((a, b) => rekod[a].tarikhUlang.localeCompare(rekod[b].tarikhUlang));
  const jenis = id => CARI[id].kemahiran;
  const campur = tertunggak.filter(id => jenis(id) !== 'tulis'), ulang = campur.slice(0, HAD.ulang), baki = campur.slice(HAD.ulang);
  const langkah = [{ jenis: 'ulang', soalan: ulang.map(id => ({ id, mod: 'ulang' })) }];

  for (const k of ['baca', 'tulis', 'kira']) {
    const soalan = (k === 'tulis' ? tertunggak.filter(id => jenis(id) === 'tulis') : baki.filter(id => jenis(id) === k)).slice(0, HAD.lebihan).map(id => ({ id, mod: 'ulang' }));
    const baharu = tertunggak.length > HAD.tertunggak ? [] : bolehMula(k, rekod, bolehGuna).slice(0, HAD.baharu[k]).map(i => i.id);
    for (const id of baharu) soalan.push({ id, mod: 'baharu' });
    if (k !== 'tulis') for (const id of baharu) soalan.push({ id, mod: 'latihan' });
    // Cukupkan dengan latihan perkara paling lemah yang sudah dikenali.
    const guna = new Set([...soalan, ...langkah[0].soalan].map(q => q.id));
    const lemah = Object.keys(rekod).filter(id => CARI[id] && jenis(id) === k && bolehGuna(CARI[id]) && !guna.has(id)).sort((a, b) => rekod[a].kotak - rekod[b].kotak);
    while (soalan.length < HAD.minimum[k] && lemah.length) soalan.push({ id: lemah.shift(), mod: 'latihan' });
    langkah.push({ jenis: k, soalan });
  }
  const luar = LUAR.filter(a => !a.perlu || rekod[a.perlu]);
  langkah.push({ jenis: 'luar', soalan: [], aktiviti: LUAR.indexOf(luar[(keadaan.kiraanSesi || 0) % luar.length]) });
  return { tarikh: hari, langkah, di: { langkah: 0, soalan: 0 }, siap: false };
}
