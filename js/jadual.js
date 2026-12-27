// Peraturan ulangan: dikuasai selepas betul pada ulangan 1, 3 dan 7 hari. Tarikh ialah 'YYYY-MM-DD' setempat.
export const SELANG = [1, 3, 7], KEKAL = 30;

export function tambahHari(hari, n) {
  const [y, m, d] = hari.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}
export const hariIni = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export function jawab(r, betul, hari, { sudahTahu = false } = {}) {
  if (!r) {
    const tahu = sudahTahu && betul;
    return { kotak: tahu ? 1 : 0, tarikhUlang: tambahHari(hari, SELANG[tahu ? 1 : 0]), hariBetul: tahu ? [hari] : [], hariSalah: betul ? [] : [hari], mula: hari, akhir: hari, dikuasai: null };
  }
  if (r.akhir === hari) return r;
  // Jam peranti pernah tersilap ke hadapan: jadualkan semula tanpa menaikkan kotak.
  if (r.akhir > hari) return { ...r, akhir: hari, tarikhUlang: tambahHari(hari, 1) };
  if (!betul) return { ...r, kotak: 0, akhir: hari, tarikhUlang: tambahHari(hari, SELANG[0]), hariSalah: [...r.hariSalah, hari], dikuasai: null };
  const kotak = Math.min(r.kotak + 1, SELANG.length), siap = kotak === SELANG.length;
  return { ...r, kotak, akhir: hari, tarikhUlang: tambahHari(hari, siap ? KEKAL : SELANG[kotak]), hariBetul: [...r.hariBetul, hari], dikuasai: siap ? (r.dikuasai || hari) : null };
}

export const perluUlang = (r, hari) => r.tarikhUlang <= hari || r.akhir > hari;
export const tahapSelesai = (item, rekod) =>
  item.filter(i => (rekod[i.id]?.hariBetul.length || 0) >= 2).length >= item.length * 0.8;
export const tersangkut = r => !!r && r.hariSalah.length >= 3 && r.kotak <= 1;
