// Pemain automatik untuk ujian browser: menjawab satu sesi penuh. Jalankan dari konsol: (await import('/tests/pemain.js')).main()
import { BENTUK, rapat } from '../js/garisan.js';
const t = ms => new Promise(r => setTimeout(r, ms)), app = document.getElementById('app'), log = [];
export function pantas() { speechSynthesis.speak = u => setTimeout(() => u.onend?.(), 15); speechSynthesis.cancel = () => {}; }
export async function lukis(c, ubah = p => p, jari = 7) {
  const svg = document.querySelector('.kertas svg'), m = svg.getScreenCTM();
  const hantar = (jenis, p, id = jari) => { const q = new DOMPoint(p.x, p.y).matrixTransform(m); svg.dispatchEvent(new PointerEvent(jenis, { bubbles: true, cancelable: true, pointerId: id, clientX: q.x, clientY: q.y })); };
  for (const g of BENTUK[c]) { const r = rapat(g, 5).map(ubah); hantar('pointerdown', r[0]); hantar('pointerdown', { x: 5, y: 120 }, 99); hantar('pointermove', { x: 90, y: 120 }, 99); r.forEach(p => hantar('pointermove', p)); hantar('pointerup', r.at(-1)); await t(20); }
}
export async function main({ had = 90000 } = {}) {
  pantas(); const tamat = Date.now() + had; let dahulu = '', tulisan = null;
  while (Date.now() < tamat) {
    const mula = app.querySelector('.mula-besar'), siap = app.querySelector('.siap:not([hidden]):not(:disabled), .siap-luar:not(:disabled)'), gendang = app.querySelector('button.gendang'), benda = app.querySelector('button.benda:not(:disabled)'), svg = app.querySelector('.kertas svg');
    if (app.querySelector('.buka-buku')) return { selesai: true, log };
    const s = JSON.parse(localStorage['satu-satu']).sesi, q = s.langkah[s.di.langkah].soalan[s.di.soalan], kini = q ? `${q.mod}:${q.id}` : s.langkah[s.di.langkah].jenis; if (kini !== dahulu) { log.push(kini); dahulu = kini; }
    if (mula && !mula.disabled) mula.click(); else if (siap) siap.click(); else if (gendang) gendang.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true }));
    else if (benda) benda.click(); else if (svg && svg.onpointerdown && svg !== tulisan) { tulisan = svg; await lukis(q.id.split(':')[1]); }
    else { const b = [...app.querySelectorAll('.pilihan .jubin:not(:disabled)')]; if (b.length && !app.querySelector('.selesai')) (b.find(x => x.classList.contains('bersama')) || b[0]).click(); }
    await t(60);
  }
  return { selesai: false, log };
}
