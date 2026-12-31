import { BENTUK } from './garisan.js'; import { kocok } from './kandungan.js';
export const el = (tag, kelas = '', html = '') => { const e = document.createElement(tag); if (kelas) e.className = kelas; e.innerHTML = html; if (tag === 'button') e.type = 'button'; return e; };
export const tunggu = ms => new Promise(r => setTimeout(r, ms));
export const laluan = s => s.map(p => p.length === 1 ? `M${p[0].x} ${p[0].y}h.01` : 'M' + p.map(q => `${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join('L')).join('');

// Melukis perkataan atau angka daripada bentuk tulisan yang sama diajar kepada anak.
export function svgKata(teks, { bentuk = BENTUK, kelas = '' } = {}) {
  let x = 9, d = '';
  for (const c of String(teks)) {
    const s = bentuk[c] || BENTUK[c], xs = s.flat().map(p => p.x), x0 = Math.min(...xs), x1 = Math.max(...xs);
    d += laluan(s.map(g => g.map(p => ({ x: p.x - x0 + x, y: p.y })))); x += x1 - x0 + 25;
  }
  // p dan g turun di bawah garis dasar, jadi kotaknya lebih tinggi; --k mengekalkan saiz hurufnya.
  const turun = /[pg]/.test(teks);
  return `<svg class="aksara ${kelas}${turun ? ' turun' : ''}" viewBox="0 0 ${(x - 16).toFixed(0)} ${turun ? 137 : 112}" role="img" aria-label="${teks}"><path d="${d}"/></svg>`;
}
const LIMA = (y, n) => Array.from({ length: n }, (_, i) => [12 + i * 19, y]); // Lebih daripada lima: sebaris lima dan bakinya di bawah.
const TITIK = { 0: [], 1: [[50, 50]], 2: [[30, 30], [70, 70]], 3: [[25, 25], [50, 50], [75, 75]], 4: [[28, 28], [72, 28], [28, 72], [72, 72]], 5: [[25, 25], [75, 25], [50, 50], [25, 75], [75, 75]] };
export const kadTitik = n => `<svg class="titik" viewBox="0 0 100 100" aria-hidden="true">${(TITIK[n] || [...LIMA(35, 5), ...LIMA(65, n - 5)]).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${n > 5 ? 8 : 11}"/>`).join('')}</svg>`;

// Benda bertaburan tanpa bertindih; susunannya berbeza setiap kali.
export function taburan(gambar, n, tag = 'span') {
  const lajur = n > 6 ? 5 : 3, petak = kocok(Array.from({ length: lajur * 2 }, (_, i) => i)).slice(0, n), k = el('div', 'taburan' + (n > 6 ? ' ramai' : ''));
  for (const p of petak) { const b = el(tag, 'benda', gambar); b.style.left = `${(p % lajur + .5) * 100 / lajur + (Math.random() * 6 - 3) * 3 / lajur}%`; b.style.top = `${p < lajur ? 27 : 73}%`; k.append(b); }
  return k;
}
export function papar(ctx, ...nod) { ctx.akar.replaceChildren(...nod.filter(Boolean)); }
const pujian = ctx => ctx.sebut(Math.random() < .5 ? 'arahan:bagus' : 'arahan:bagus2');

// Satu soalan pilihan. Memulangkan true hanya jika betul pada percubaan pertama.
export function pilih(ctx, { tanya, atas, pilihan, kelas = '', semula = tanya }) {
  return new Promise(res => { // semula: soalan penuh bila diulang, selepas cerita dimainkan sekali.
    const kotak = el('div', `pilihan ${kelas}`); let salah = 0, kunci = true, kali = 0;
    const butang = pilihan.map(p => { const b = el('button', 'jubin', p.html); b.setAttribute('aria-label', p.label); b.onclick = () => tekan(p, b); kotak.append(b); return b; });
    papar(ctx, atas && (atas instanceof Node ? atas : el('div', 'atas', atas)), kotak);
    ctx.arah(async () => {
      if (!await ctx.sebut(kali++ ? semula : tanya)) return;
      for (const [i, p] of pilihan.entries()) if (p.klip && !butang[i].disabled) { butang[i].classList.add('sebut'); const terus = await ctx.sebut(p.klip); butang[i].classList.remove('sebut'); if (!terus) return; }
    });
    setTimeout(() => { kunci = false; }, 400);
    async function tekan(p, b) {
      if (kunci || b.disabled) return;
      ctx.disentuh();
      if (p.betul) { kunci = true; b.classList.remove('bersama'); b.classList.add('betul'); kotak.classList.add('selesai'); await pujian(ctx); await tunggu(350); res(salah === 0); return; }
      salah++; ctx.tersilap(); b.disabled = true;
      const tinggal = pilihan.filter((q, i) => !q.betul && !butang[i].disabled).length;
      if (salah >= 2 || !tinggal) { butang.forEach((x, i) => { if (pilihan[i].betul) x.classList.add('bersama'); else x.disabled = true; }); ctx.sebut('arahan:bersama'); }
      else ctx.sebut(['arahan:cubaLagi', ...[].concat(semula)]);
    }
  });
}

// Susun kepingan mengikut turutan. Kepingan: [{html, label}], gangguan: sama.
export function susun(ctx, { tanya, atas, kepingan, gangguan = [], kelas = '', dahulu }) {
  return new Promise(res => {
    let di = 0, salah = 0, silap = 0, kunci = true;
    const slot = el('div', `slot ${kelas}`), kotak = el('div', `pilihan kepingan ${kelas}`); if (dahulu) slot.append(dahulu); const lubang = kepingan.map(() => { const l = el('span', 'lubang'); slot.append(l); return l; });
    const semua = kocok([...kepingan, ...gangguan]).map(k => { const b = el('button', 'jubin', k.html); b.setAttribute('aria-label', k.label); b.dataset.l = k.label; kotak.append(b); b.onclick = () => tekan(k, b); return b; });
    papar(ctx, atas && el('div', 'atas', atas), slot, kotak); ctx.arah(() => ctx.sebut(tanya)); setTimeout(() => { kunci = false; }, 400);
    async function tekan(k, b) {
      if (kunci || b.disabled) return; ctx.disentuh();
      if (k.label !== kepingan[di].label) {
        salah++; silap++; ctx.tersilap(); b.classList.remove('goyang'); void b.offsetWidth; b.classList.add('goyang');
        if (silap >= 2) { semua.find(x => !x.disabled && x.dataset.l === kepingan[di].label).classList.add('bersama'); ctx.sebut('arahan:bersama'); } else ctx.sebut(['arahan:cubaLagi', ...[].concat(tanya)]);
        return;
      }
      silap = 0; b.classList.remove('bersama'); b.disabled = true; b.classList.add('diguna'); lubang[di].innerHTML = k.html; lubang[di].classList.add('isi'); di++;
      if (di === kepingan.length) { kunci = true; await pujian(ctx); await tunggu(350); res(salah === 0); }
    }
  });
}
