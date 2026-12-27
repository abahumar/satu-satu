// Turutan sumber: rakaman ibu bapa, fail ElevenLabs, kemudian suara Melayu peranti (bukan untuk bunyi huruf atau suku kata).
import { KLIP, PERLU_LULUS } from './klip.js'; import * as rakaman from './rakaman.js';
export let manifest = {}, dirakam = new Set();
const pemain = typeof Audio === 'undefined' ? null : new Audio();
let giliran = 0, henti = null;

export async function sedia() {
  try { const r = await fetch('audio/manifest.json', { cache: 'no-cache' }); if (r.ok) manifest = await r.json(); } catch { /* belum ada fail suara */ }
  await segarRakaman(); globalThis.speechSynthesis?.getVoices();
}
export async function segarRakaman() { dirakam = new Set(await rakaman.senarai()); }
export const suaraPeranti = () => globalThis.speechSynthesis?.getVoices().find(v => /^ms([-_]|$)/i.test(v.lang));
export const sumber = id => dirakam.has(id) ? 'rakaman' : manifest[id] ? 'fail' : (!PERLU_LULUS.includes(id) && suaraPeranti()) ? 'peranti' : null;
export const lulus = (id, keadaan) => dirakam.has(id) || (!!manifest[id] && keadaan.klipLulus[id] === manifest[id].cap);

export function senyap() { giliran++; henti?.(); henti = null; pemain?.pause(); globalThis.speechSynthesis?.cancel(); }

function mainUrl(url, had = 15000) {
  return new Promise(ok => { const t = setTimeout(ok, had), siap = () => { clearTimeout(t); ok(); }; henti = siap; pemain.onended = pemain.onerror = siap; pemain.src = url; pemain.play().catch(siap); });
}
function sebutPeranti(teks) {
  return new Promise(ok => {
    const u = new SpeechSynthesisUtterance(teks), t = setTimeout(ok, 2500 + teks.length * 110), siap = () => { clearTimeout(t); ok(); };
    henti = siap; u.voice = suaraPeranti(); u.lang = 'ms-MY'; u.rate = .85; u.onend = u.onerror = siap; speechSynthesis.speak(u);
  });
}
// Memainkan senarai klip. Panggilan baharu membatalkan yang lama. Memulangkan false jika dibatalkan.
export async function sebut(ids) {
  senyap(); const ini = giliran;
  for (const id of [].concat(ids).filter(Boolean)) {
    if (typeof id === 'number') { await new Promise(r => setTimeout(r, id)); if (ini !== giliran) return false; continue; }
    const s = sumber(id);
    if (s === 'rakaman') { const b = await rakaman.ambil(id); if (ini !== giliran) return false; if (b) { const u = URL.createObjectURL(b); await mainUrl(u); URL.revokeObjectURL(u); } }
    else if (s === 'fail') await mainUrl('audio/' + manifest[id].fail);
    else if (s === 'peranti') await sebutPeranti(KLIP[id].teks);
    if (ini !== giliran) return false;
  }
  return true;
}
