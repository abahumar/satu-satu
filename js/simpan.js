const KUNCI = 'satu-satu';
const kosong = () => ({ versi: 1, rekod: {}, sesi: null, tulisan: {}, klipLulus: {}, buku: [], semakan: [], sejarah: [], kiraanSesi: 0, bukaTahap: {} });
const objek = x => !!x && typeof x === 'object' && !Array.isArray(x);
const sah = x => objek(x) && x.versi === 1 && objek(x.rekod) && Object.values(x.rekod).every(objek);

export function muat(storan = localStorage) {
  let teks = null; try { teks = storan.getItem(KUNCI); } catch { return kosong(); }
  if (teks === null) return kosong();
  try { const x = JSON.parse(teks); if (sah(x)) return { ...kosong(), ...x }; } catch { /* disimpan sebagai salinan rosak di bawah */ }
  try { storan.setItem(KUNCI + '-rosak', teks); } catch { /* storan penuh */ }
  return kosong();
}
export function simpan(keadaan, storan = localStorage) {
  try { storan.setItem(KUNCI, JSON.stringify(keadaan)); return true; } catch { return false; }
}
export const eksport = (keadaan, rakaman = {}) => JSON.stringify({ app: 'satu-satu', keadaan, rakaman });
export function import_(teks) {
  let x; try { x = JSON.parse(teks); } catch { /* ditolak di bawah */ }
  if (x?.app !== 'satu-satu' || !sah(x.keadaan)) throw new Error('Fail ini bukan salinan data Satu-Satu.');
  return { keadaan: { ...kosong(), ...x.keadaan }, rakaman: objek(x.rakaman) ? x.rakaman : {} };
}
