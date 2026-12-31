import { HURUF } from '../kandungan.js'; import { BENTUK, padankan, rapat, semak } from '../garisan.js'; import { IKON } from '../lukisan.js'; import { el, laluan, papar, tunggu } from '../skrin.js';
const bunyi = c => HURUF.includes(c) ? 'bunyi:' + c : /\d/.test(c) ? 'n:' + c : null;
const anakPanah = s => s.map((g, n) => { if (g.length < 2) return ''; const r = rapat(g, 4); return [.35, .72].map(f => { const i = Math.floor(r.length * f), a = r[i], b = r[i + 1] || a, d = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI; return `<path class="panah" data-garis="${n}" transform="translate(${a.x} ${a.y}) rotate(${d})" d="M-3 -4L3 0L-3 4"/>`; }).join(''); }).join('');

function kertas(ctx, c, mod) {
  const s = BENTUK[c], aksara = c.length === 1, bungkus = el('div', 'kertas ' + mod);
  bungkus.innerHTML = `<svg viewBox="0 0 100 ${/[pg]/.test(c) && aksara ? 140 : 125}" aria-label="Ruang menulis"><g class="baris">${aksara ? '<path d="M0 10H100M0 100H100"/><path class="putus" d="M0 50H100"/>' : ''}</g>${mod === 'sendiri' ? '' : `<path class="panduan" d="${laluan(s)}"/>${mod === 'surih' ? anakPanah(s) : ''}`}<path class="contoh"/><path class="dakwat"/><circle class="mula" r="5"/></svg>`;
  const padam = el('button', 'padam', IKON.pemadam); padam.setAttribute('aria-label', 'Padam tulisan'); papar(ctx, bungkus, padam);
  return { svg: bungkus.firstChild, padam };
}
async function tunjuk(k, c) {
  const p = k.svg.querySelector('.contoh'), mula = k.svg.querySelector('.mula'), siap = [];
  for (const g of BENTUK[c]) { const r = rapat(g, 3); for (let i = 1; i <= r.length; i++) { p.setAttribute('d', laluan([...siap, r.slice(0, i)])); mula.setAttribute('cx', r[i - 1].x); mula.setAttribute('cy', r[i - 1].y); await tunggu(28); } siap.push(r); await tunggu(260); }
  await tunggu(500); p.setAttribute('d', '');
}
function lukis(ctx, k, c, mod) {
  return new Promise(res => {
    const { svg } = k, s = BENTUK[c], dakwat = svg.querySelector('.dakwat'), mula = svg.querySelector('.mula'); let garis = [], jari = null, masa;
    const titik = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return { x: Math.round(p.x * 10) / 10, y: Math.round(p.y * 10) / 10 }; };
    const cat = () => { dakwat.setAttribute('d', garis.length ? laluan(garis) : ''); const kini = jari === null ? garis.length : garis.length - 1, g = s[Math.min(garis.length, s.length - 1)]; svg.querySelectorAll('.panah').forEach(x => x.classList.toggle('kini', +x.dataset.garis === kini)); mula.style.display = mod === 'sendiri' || garis.length >= s.length ? 'none' : ''; mula.setAttribute('cx', g[0].x); mula.setAttribute('cy', g[0].y); };
    const nilai = akhir => { const h = semak(s, garis, mod); if (h.lulus || akhir) { clearTimeout(masa); svg.onpointerdown = svg.onpointermove = svg.onpointerup = svg.onpointercancel = null; res({ ...h, garis }); } };
    // Hanya satu jari melukis; tapak tangan diabaikan.
    svg.onpointerdown = e => { if (jari !== null) return; e.preventDefault(); jari = e.pointerId; try { svg.setPointerCapture(jari); } catch { /* penunjuk sudah tiada */ } clearTimeout(masa); ctx.disentuh(); garis.push([titik(e)]); cat(); };
    svg.onpointermove = e => { if (e.pointerId !== jari) return; for (const x of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) garis.at(-1).push(titik(x)); cat(); };
    svg.onpointerup = svg.onpointercancel = e => { if (e.pointerId !== jari) return; jari = null; cat(); nilai(false); clearTimeout(masa); masa = setTimeout(() => nilai(true), garis.length >= s.length ? 1300 : 4500); ctx.bersih(() => clearTimeout(masa)); };
    k.padam.onclick = () => { clearTimeout(masa); garis = []; jari = null; cat(); }; cat();
  });
}
async function tulis(modAsal, c, ctx) {
  let mod = modAsal; const b = bunyi(c), arahan = m => m === 'sendiri' ? ['arahan:sendiri', b] : ['arahan:' + m, b];
  for (let cuba = 0; ; cuba++) {
    if (cuba === 2) mod = 'surih';
    const k = kertas(ctx, c, mod);
    if ((ctx.ajar && cuba === 0) || cuba > 0) { if (cuba === 0) await ctx.sebut(['arahan:tengok', b]); await tunjuk(k, c); }
    ctx.arah(() => ctx.sebut(arahan(mod)));
    const h = await lukis(ctx, k, c, mod);
    if (h.lulus) {
      k.svg.parentNode.classList.add('betul');
      if (c.length === 1) ctx.simpanTulisan(c, mod === 'sendiri' ? padankan(h.garis, BENTUK[c]) : h.garis);
      await ctx.sebut(Math.random() < .5 ? 'arahan:bagus' : 'arahan:bagus2'); await tunggu(400); return cuba === 0;
    }
    ctx.tersilap(); if (cuba === 3) return false; // Cukup untuk hari ini; ulangan esok.
    await ctx.sebut(mod === 'sendiri' ? 'arahan:cubaLagi' : { mula: 'arahan:salahMula', arah: 'arahan:salahArah' }[h.sebab] || 'arahan:salahBentuk');
  }
}
export default { surih: (c, x) => tulis('surih', c, x), pudar: (c, x) => tulis('pudar', c, x), sendiri: (c, x) => tulis('sendiri', c, x) };
