import { ITEM, CARI, LUAR, TAHAP_APP, tahapApp } from './kandungan.js';
import { perluUlang, tahapSelesai } from './jadual.js';

const HAD = { tertunggak: 8, ulang: 8, baharu: { baca: 2, tulis: 1, kira: 1 }, minimum: { baca: 4, tulis: 2, kira: 3 }, lebihan: 3 };

export function tahapSemasa(kemahiran, rekod) {
  const milik = ITEM.filter(i => i.kemahiran === kemahiran), maks = Math.max(...milik.map(i => i.tahap));
  let t = 0; while (t < maks && tahapSelesai(milik.filter(i => i.tahap === t), rekod)) t++;
  return t;
}

// Tahap paling tinggi yang dibuka: dicapai oleh anak, atau dibuka awal oleh ibu bapa (keadaan.bukaTahap, contohnya { 2: true }).
export function tahapDibuka(kemahiran, { rekod, bukaTahap = {} }) {
  return Math.max(tahapSemasa(kemahiran, rekod), ...Object.keys(TAHAP_APP).filter(n => bukaTahap[n]).map(n => TAHAP_APP[n][kemahiran]));
}

function bolehMula(kemahiran, keadaan, bolehGuna) {
  const { rekod } = keadaan, t = tahapDibuka(kemahiran, keadaan);
  const boleh = ITEM.filter(i => i.kemahiran === kemahiran && i.tahap <= t && !rekod[i.id] && bolehGuna(i) && i.perlu.every(p => rekod[p]?.kotak >= 1));
  if (t === tahapSemasa(kemahiran, rekod)) return boleh;
  // Dibuka awal: dahulukan tahap itu, kemudian asas yang diperlukannya, kemudian yang lain.
  const asas = new Set(), kumpul = i => i.perlu.forEach(p => { if (!asas.has(p)) { asas.add(p); kumpul(CARI[p]); } });
  ITEM.filter(i => i.kemahiran === kemahiran && i.tahap === t).forEach(kumpul);
  const giliran = i => i.tahap === t ? 0 : asas.has(i.id) ? 1 : 2;
  return boleh.sort((a, b) => giliran(a) - giliran(b));
}

// Membina sesi sehari. mod: 'ulang' dan 'baharu' dikira dalam jadual; 'latihan' tidak.
export function bina(keadaan, hari, bolehGuna) {
  const { rekod } = keadaan;
  // Tahap yang ditutup semula oleh ibu bapa (false) tidak diulang selagi anak belum mencapainya; rekodnya disimpan.
  const ditutup = i => keadaan.bukaTahap?.[tahapApp(i)] === false && i.tahap > tahapDibuka(i.kemahiran, keadaan);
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
