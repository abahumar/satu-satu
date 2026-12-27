import { AWAL, GAMBAR, HURUF, PERKATAAN, TEPUK, kocok, pilih1, pilihanKata } from '../kandungan.js';
import { el, papar, pilih, susun, svgKata, tunggu } from '../skrin.js';
const gambar = w => `<span class="gambar">${GAMBAR[w]}</span>`, hurufLain = (c, n) => kocok(HURUF.filter(h => h !== c)).slice(0, n);
const seiring = (x, a) => (x === 'ba' && a.includes('bi')) || (x === 'bi' && a.includes('ba'));
const kad = c => ({ html: svgKata(c), label: c });

async function tunjukTepuk(ctx, w, n) {
  const gendang = el('div', 'gendang'), t = el('div', 'tepukan');
  papar(ctx, el('div', 'atas', gambar(w)), t, gendang); await ctx.sebut(['arahan:tepukTunjuk', 'kata:' + w]);
  for (let i = 0; i < n; i++) { gendang.classList.remove('kena'); void gendang.offsetWidth; gendang.classList.add('kena'); t.append(el('i')); await tunggu(650); }
  await ctx.sebut('kata:' + w); await tunggu(500);
}
async function tepuk(n, ctx) {
  const w = pilih1(TEPUK[n]); if (ctx.ajar) await tunjukTepuk(ctx, w, n);
  for (let cuba = 0; ; cuba++) {
    const kira = await new Promise(res => {
      let k = 0; const g = el('button', 'gendang'), t = el('div', 'tepukan'), siap = el('button', 'siap', '✓'); g.setAttribute('aria-label', 'Gendang'); siap.setAttribute('aria-label', 'Siap'); siap.hidden = true;
      g.onpointerdown = e => { e.preventDefault(); if (k >= 6) return; ctx.senyap(); k++; t.append(el('i')); siap.hidden = false; g.classList.remove('kena'); void g.offsetWidth; g.classList.add('kena'); ctx.disentuh(); };
      siap.onclick = () => { siap.disabled = true; res(k); };
      papar(ctx, el('div', 'atas', gambar(w)), t, g, siap); ctx.arah(() => ctx.sebut(['arahan:tepuk', 'kata:' + w]));
    });
    if (kira === n || cuba === 2) { if (kira === n) { ctx.akar.classList.add('ya'); await ctx.sebut('arahan:bagus'); ctx.akar.classList.remove('ya'); } return cuba === 0 && kira === n; }
    ctx.tersilap(); if (cuba === 0) await ctx.sebut('arahan:cubaLagi'); else await tunjukTepuk(ctx, w, n);
  }
}
function awal(h, ctx) {
  const [w, jawapan] = kocok(AWAL[h]), lain = hurufLain(h, 2).map(x => pilih1(AWAL[x]));
  return pilih(ctx, { tanya: ['kata:' + w, 'arahan:awal'], atas: gambar(w), kelas: 'bergambar', pilihan: kocok([jawapan, ...lain]).map(x => ({ html: gambar(x), label: x, klip: 'kata:' + x, betul: x === jawapan })) });
}
async function huruf(h, ctx) {
  const b = 'bunyi:' + h, contoh = pilih1(AWAL[h]);
  if (ctx.ajar) { papar(ctx, el('div', 'ajar', svgKata(h, { kelas: 'besar' }) + gambar(contoh))); await ctx.sebut(['arahan:iniBunyi', b, 500, b, 300, 'kata:' + contoh, 300, b]); await tunggu(500); }
  if (!ctx.ajar && ctx.giliran % 2) return pilih(ctx, { tanya: 'arahan:cariGambar', atas: svgKata(h, { kelas: 'besar' }), kelas: 'bergambar', pilihan: kocok([h, ...hurufLain(h, 2)]).map(x => { const w = pilih1(AWAL[x]); return { html: gambar(w), label: w, klip: 'kata:' + w, betul: x === h }; }) });
  return pilih(ctx, { tanya: ['arahan:cariHuruf', b], pilihan: kocok([h, ...hurufLain(h, 2)]).map(x => ({ ...kad(x), betul: x === h })) });
}
async function suku(s, ctx) {
  const k = 'suku:' + s;
  if (ctx.ajar) {
    const a = el('div', 'cantum', `<span>${svgKata(s[0])}</span><span>${svgKata(s[1])}</span>`); papar(ctx, a);
    await ctx.sebut(['arahan:cantum', 'bunyi:' + s[0], 300, 'bunyi:' + s[1]]); a.classList.add('rapat'); await tunggu(600); await ctx.sebut([k, 500, k]); await tunggu(500);
  }
  if (!ctx.ajar && ctx.giliran % 2) return susun(ctx, { tanya: ['arahan:susun', k], kepingan: [...s].map(kad), gangguan: hurufLain(s[0], 4).filter(x => !s.includes(x)).slice(0, 1).map(kad) });
  // ba dan bi tidak dipaparkan bersebelahan.
  const lain = []; for (const x of kocok(['ma', 'mi', 'mu', 'ba', 'bi', 'bu'].filter(x => x !== s && (x[0] === s[0] || x[1] === s[1])))) if (lain.length < 2 && !seiring(x, [s, ...lain])) lain.push(x);
  return pilih(ctx, { tanya: ['arahan:cariSuku', k], pilihan: kocok([s, ...lain]).map(x => ({ ...kad(x), betul: x === s })) });
}
async function kata(w, ctx) {
  const { suku: bahagian } = PERKATAAN[w], klip = bahagian.map(s => (s.length > 1 ? 'suku:' : 'bunyi:') + s);
  if (ctx.ajar) { papar(ctx, el('div', 'ajar perkataan', `<div class="cantum">${bahagian.map(s => `<span>${svgKata(s)}</span>`).join('')}</div>${gambar(w)}`)); await ctx.sebut(['arahan:iniPerkataan', klip[0], 350, klip[1], 500, 'kata:' + w]); await tunggu(600); }
  if (!ctx.ajar && ctx.giliran % 2) return susun(ctx, { tanya: ['arahan:susun', 'kata:' + w], atas: gambar(w), kepingan: bahagian.map(kad), gangguan: kocok(['ma', 'mi', 'ba', 'bi', 'bu'].filter(s => !bahagian.includes(s) && !seiring(s, bahagian))).slice(0, 1).map(kad) });
  // Perkataan dipaparkan tanpa disebut: anak mesti membacanya sendiri.
  return pilih(ctx, { tanya: 'arahan:baca', atas: svgKata(w, { kelas: 'besar' }), kelas: 'bergambar', pilihan: pilihanKata(w).map(x => ({ html: gambar(x), label: x, betul: x === w })) });
}
export default { tepuk: (n, c) => tepuk(+n, c), awal, huruf, suku, kata };
