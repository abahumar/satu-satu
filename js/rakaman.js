// Rakaman suara ibu bapa disimpan dalam IndexedDB pada peranti ini sahaja.
let db; const janji = r => new Promise((ok, tak) => { r.onsuccess = () => ok(r.result); r.onerror = () => tak(r.error); });
async function stor(mod) {
  if (!db) { const r = indexedDB.open('satu-satu', 1); r.onupgradeneeded = () => r.result.createObjectStore('rakaman'); db = await janji(r); }
  return db.transaction('rakaman', mod).objectStore('rakaman');
}
export const senarai = async () => { try { return await janji((await stor('readonly')).getAllKeys()); } catch { return []; } };
export const ambil = async id => { try { return await janji((await stor('readonly')).get(id)); } catch { return undefined; } };
export const letak = async (id, blob) => janji((await stor('readwrite')).put(blob, id));
export const buang = async id => janji((await stor('readwrite')).delete(id));
export async function semuaSebagaiTeks() {
  const o = {}; for (const id of await senarai()) { const b = await ambil(id); o[id] = await new Promise((ok, tak) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = () => tak(f.error); f.readAsDataURL(b); }); } return o;
}
export async function pulih(teks) {
  for (const [id, d] of Object.entries(teks)) {
    const m = /^data:(audio\/[^,]*?);base64,([A-Za-z0-9+/=]+)$/.exec(d); if (!m) continue;
    await letak(id, new Blob([Uint8Array.from(atob(m[2]), c => c.charCodeAt(0))], { type: m[1] }));
  }
}
