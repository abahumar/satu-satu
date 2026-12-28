import { K, simpan, skrin, rumah, jalankan, bolehGuna, luar } from './app.js'; import { ITEM, LUAR, HURUF_TAHAP, SEMAKAN, TAHAP_APP, tahapApp, tahapSemakan, tahapTeks } from './kandungan.js'; import { tersangkut, hariIni } from './jadual.js';
import { KLIP, PERLU_LULUS, UJIAN } from './klip.js'; import * as suara from './suara.js'; import * as rakaman from './rakaman.js'; import { el, svgKata } from './skrin.js'; import { tahapDibuka, tahapSemasa } from './sesi.js'; import { eksport, import_, muat } from './simpan.js';
const NAMA = { baca: 'Membaca', tulis: 'Menulis', kira: 'Mengira' };
const TAHAP = { baca: ['Mendengar suku kata dan bunyi awal', 'Huruf a, i, u, m, b dan perkataan pertama', 'Huruf s dan k, perkataan dan ayat pendek', 'Huruf t, l dan n, perkataan dan ayat'], tulis: ['Garis asas', 'Huruf a, i, u, m, b dan angka 1 hingga 5', 'Huruf s, k dan angka 6 hingga 9, 0', 'Huruf t, l dan n'], kira: ['Nampak 1 hingga 3', 'Bilang hingga 5', 'Lebih, kurang, sama', 'Angka 1 hingga 5', 'Bilang dan angka 6 hingga 10, dan 0', 'Urutan pada garis nombor 0 hingga 10'] };
let tab = 'kemajuan', perakam = null;

export function bukaIbuBapa() {
  const tajuk = el('header', 'ib-atas', '<h1>Untuk ibu bapa</h1>'), tutup = el('button', 'sekunder', 'Kembali ke app'), nav = el('nav', 'ib-tab'), isi = el('div', 'ib-isi'); tutup.onclick = () => { hentiRakam(); rumah(); }; tajuk.append(tutup);
  for (const [k, n] of Object.entries({ kemajuan: 'Kemajuan', tahap: 'Tahap', suara: 'Suara', semakan: 'Semakan mingguan', cuba: 'Cuba aktiviti', data: 'Data' })) { const b = el('button', k === tab ? 'aktif' : '', n); if (k === tab) b.setAttribute('aria-current', 'page'); b.onclick = () => { hentiRakam(); tab = k; bukaIbuBapa(); }; nav.append(b); }
  skrin('ib', tajuk, nav, isi); ({ kemajuan, tahap: halamanTahap, suara: halamanSuara, semakan, cuba, data })[tab](isi);
}
const belumLulus = (tahap = 0) => PERLU_LULUS.filter(c => (!tahap || tahapTeks(c.split(':')[1]) === tahap) && !suara.lulus(c, K.data)).length;

function kemajuan(isi) {
  const { rekod, sejarah, tulisan } = K.data;
  isi.append(el('p', '', sejarah.length ? `${sejarah.length} sesi selesai. Sesi terakhir pada ${tarikh(sejarah.at(-1))}.` : 'Belum ada sesi yang selesai.'));
  const baki = Object.keys(HURUF_TAHAP).map(Number).filter(belumLulus); if (baki.length) { const b = el('div', 'amaran', `<p><strong>${baki[0] === 1 ? 'Huruf' : `Huruf Tahap ${baki.join(' dan ')} (${baki.flatMap(n => HURUF_TAHAP[n]).join(', ')})`} belum boleh dibuka.</strong> ${belumLulus()} klip bunyi perlu didengar dan diluluskan dahulu. Aktiviti lain tetap berjalan.</p>`), g = el('button', '', 'Buka halaman suara'); g.onclick = () => { tab = 'suara'; bukaIbuBapa(); }; b.append(g); isi.append(b); }
  for (const k of Object.keys(NAMA)) {
    const milik = ITEM.filter(i => i.kemahiran === k), t = tahapDibuka(k, K.data), kumpulan = { 'Tersangkut': [], 'Sedang dipelajari': [], 'Dikuasai': [] };
    for (const i of milik) { const r = rekod[i.id]; if (r) kumpulan[r.dikuasai ? 'Dikuasai' : tersangkut(r) ? 'Tersangkut' : 'Sedang dipelajari'].push(i); }
    const s = el('section', 'ib-kemahiran', `<h2>${NAMA[k]}</h2><p>Sekarang: ${TAHAP[k][t]}${t > tahapSemasa(k, rekod) ? ' (dibuka oleh anda)' : ''}. Dikuasai ${kumpulan.Dikuasai.length} daripada ${milik.length}.</p>`);
    for (const [n, a] of Object.entries(kumpulan)) if (a.length) s.append(el('h3', '', n), el('ul', 'cip ' + n.split(' ')[0].toLowerCase(), a.map(i => `<li>${i.nama}</li>`).join('')));
    isi.append(s);
  }
  const ada = Object.keys(tulisan); if (ada.length) isi.append(el('section', '', `<h2>Tulisan terkini</h2><div class="tulisan">${ada.map(c => svgKata(c, { bentuk: tulisan, kelas: 'tulisan-anak' })).join('')}</div>`));
  isi.append(el('p', 'nota', 'Satu perkara dikira dikuasai bila anak betul pada percubaan pertama selepas 1, 3 dan 7 hari.'));
}

// Ibu bapa boleh membuka tahap seterusnya lebih awal. Tanpa suis ini, tahap dibuka sendiri bila anak bersedia.
function halamanTahap(isi) {
  isi.append(el('p', '', 'Biasanya app membuka tahap seterusnya sendiri, selepas 80% tahap sebelumnya betul pada dua hari berlainan. Hidupkan suis ini jika anda mahu sesi harian anak mula dengan tahap itu sekarang.'));
  const status = el('p', 'status'); status.setAttribute('role', 'status');
  for (const [n, a] of Object.entries(TAHAP_APP)) {
    const sampai = Object.keys(NAMA).filter(k => tahapSemasa(k, K.data.rekod) >= a[k]).map(k => NAMA[k]), baki = belumLulus(+n);
    const s = el('section', 'suis', `<label><input type="checkbox" role="switch"${K.data.bukaTahap[n] ? ' checked' : ''}> <span><strong>Buka Tahap ${n} sekarang</strong><br>${a.nama}</span></label>`);
    s.append(el('p', 'nota', sampai.length ? `Sudah dicapai oleh anak: ${sampai.join(', ')}. Bahagian ini kekal dibuka walaupun suis dimatikan.` : 'Anak belum sampai ke tahap ini. Huruf dan nombor asas yang diperlukan akan diajar bersama.'));
    if (baki) { const b = el('div', 'amaran', `<p>${baki} bunyi Tahap ${n} belum diluluskan, jadi hurufnya masih terkunci.</p>`), g = el('button', '', 'Buka halaman suara'); g.onclick = () => { tab = 'suara'; bukaIbuBapa(); }; b.append(g); s.append(b); }
    s.querySelector('input').onchange = e => {
      K.data.bukaTahap = { ...K.data.bukaTahap, [n]: e.target.checked };
      const h = hariIni(), x = K.data.sesi, bermula = x?.tarikh === h && (x.siap || x.di.soalan > 0 || Object.values(K.data.rekod).some(r => r.akhir === h));
      if (!bermula) K.data.sesi = null; // Sesi hari ini disusun semula.
      status.textContent = !simpan() ? 'Tetapan tidak dapat disimpan. Semak ruang storan peranti.' : `Tahap ${n} ${e.target.checked ? 'dibuka' : 'kembali automatik'}. ${bermula ? 'Sesi hari ini sudah bermula, jadi perubahan ini berkuat kuasa esok.' : 'Sesi hari ini sudah disusun semula.'}`;
    };
    isi.append(s);
  }
  isi.append(status);
}
const tarikh = t => new Date(t + 'T12:00').toLocaleDateString('ms-MY', { day: 'numeric', month: 'long', year: 'numeric' });

function hentiRakam() { if (perakam?.state === 'recording') perakam.stop(); }
function halamanSuara(isi) {
  const baki = belumLulus();
  isi.append(el('p', '', baki ? `Anak akan meniru apa yang dia dengar. Dengar setiap klip, kemudian luluskan atau ganti dengan rakaman anda. ${baki} daripada ${PERLU_LULUS.length} belum lulus.` : 'Semua bunyi huruf dan suku kata sudah lulus.'));
  const status = el('p', 'status'); status.setAttribute('role', 'status'); isi.append(status);
  const s = el('ul', 'klip'); isi.append(s);
  for (const id of [...UJIAN].sort((a, b) => suara.lulus(a, K.data) - suara.lulus(b, K.data))) { // Yang belum lulus di atas.
    const c = KLIP[id], asal = suara.sumber(id), perlu = PERLU_LULUS.includes(id), ok = suara.lulus(id, K.data), li = el('li', ok ? 'ok' : '');
    li.append(el('span', 'nama', `<strong>${c.teks}</strong> ${c.jenis === 'bunyi' ? 'bunyi huruf ' + id.at(-1) : c.jenis === 'suku' ? 'suku kata' : 'perkataan'}`), el('span', 'asal', { rakaman: 'Rakaman anda', fail: ok ? 'ElevenLabs, lulus' : 'ElevenLabs, belum lulus', peranti: 'Suara peranti' }[asal] || 'Belum ada suara'));
    const tindakan = el('span', 'tindakan'), btn = (n, f, k = 'sekunder') => { const b = el('button', k, n); b.setAttribute('aria-label', `${n}: ${c.teks}`); b.onclick = f; tindakan.append(b); return b; };
    if (asal) btn('Dengar', () => suara.sebut(id));
    if (perlu && asal === 'fail' && !ok) btn('Luluskan', () => { K.data.klipLulus[id] = suara.manifest[id].cap; simpan(); bukaIbuBapa(); }, '');
    if (perlu) { const r = btn(asal === 'rakaman' ? 'Rakam semula' : 'Rakam', () => rakam(id, r, status)); }
    if (asal === 'rakaman') btn('Buang rakaman', async () => { await rakaman.buang(id); await suara.segarRakaman(); bukaIbuBapa(); });
    li.append(tindakan); s.append(li);
  }
  const lain = Object.keys(KLIP).filter(k => !UJIAN.includes(k)), fail = lain.filter(k => suara.manifest[k]).length;
  isi.append(el('h2', '', 'Arahan dan perkataan'), el('p', '', fail === lain.length ? 'Semua menggunakan suara ElevenLabs.' : suara.suaraPeranti() ? `${fail} daripada ${lain.length} klip ElevenLabs tersedia. Selebihnya menggunakan suara Melayu pada peranti ini.` : `<strong>Peranti ini tiada suara Bahasa Melayu</strong> dan ${lain.length - fail} klip belum dijana. Anak tidak akan mendengar sebahagian arahan.`));
  const senarai = el('details', '', '<summary>Dengar setiap arahan dan perkataan</summary>'), g = el('div', 'cuba'); senarai.append(g); isi.append(senarai);
  for (const id of lain) if (suara.sumber(id)) { const b = el('button', 'sekunder', KLIP[id].teks); b.onclick = () => suara.sebut(id); g.append(b); }
}
async function rakam(id, b, status) {
  if (perakam?.state === 'recording') { perakam.stop(); return; }
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { status.textContent = 'Rakaman memerlukan alamat HTTPS dan browser yang menyokong mikrofon.'; return; }
  let aliran; try { aliran = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { status.textContent = 'Mikrofon tidak dapat digunakan. Benarkan mikrofon untuk laman ini dalam tetapan browser, kemudian cuba lagi.'; return; }
  suara.senyap(); const isi = []; perakam = new MediaRecorder(aliran); perakam.ondataavailable = e => { if (e.data.size) isi.push(e.data); };
  const had = setTimeout(hentiRakam, 5000); b.textContent = 'Berhenti'; b.classList.add('merakam'); status.textContent = `Merakam "${KLIP[id].teks}". Sebut sekali, kemudian tekan Berhenti.`;
  perakam.onstop = async () => { clearTimeout(had); aliran.getTracks().forEach(t => t.stop()); try { await rakaman.letak(id, new Blob(isi, { type: perakam.mimeType })); await suara.segarRakaman(); if (document.querySelector('.ib')) bukaIbuBapa(); suara.sebut(id); } catch { status.textContent = 'Rakaman tidak dapat disimpan. Semak ruang storan peranti.'; } };
  perakam.start();
}

function semakan(isi) {
  const t = tahapSemakan(K.data.rekod), senarai = SEMAKAN[t];
  if (!t) { isi.append(el('p', '', 'Semakan ini dibuka selepas anak belajar bunyi a, i, u, m dan b. Seminggu sekali, anda dengar dia membaca lima perkataan dan tandakan hasilnya.')); return; }
  isi.append(el('p', '', `Tunjukkan satu perkataan pada satu masa. Jangan sebutkan dahulu. "${senarai.at(-2)}" dan "${senarai.at(-1)}" tidak pernah dilatih dalam app, jadi ia menunjukkan sama ada anak benar-benar boleh membaca.`));
  const f = el('form', 'semakan'); for (const w of senarai) f.append(el('fieldset', '', `<legend>${svgKata(w)}</legend><label><input type="radio" name="${w}" value="1" required> Boleh baca</label><label><input type="radio" name="${w}" value="0"> Belum</label>`));
  f.append(Object.assign(el('button', '', 'Simpan semakan'), { type: 'submit' })); f.onsubmit = e => { e.preventDefault(); const d = new FormData(f); K.data.semakan.push({ tarikh: hariIni(), jumlah: senarai.length, betul: senarai.filter(w => d.get(w) === '1') }); simpan(); bukaIbuBapa(); }; isi.append(f);
  if (K.data.semakan.length) isi.append(el('h2', '', 'Semakan lalu'), el('ul', '', K.data.semakan.slice(-8).reverse().map(s => `<li>${tarikh(s.tarikh)}: ${s.betul.length} daripada ${s.jumlah || 5}${s.betul.length ? ` (${s.betul.join(', ')})` : ''}</li>`).join('')));
}
function cuba(isi) {
  isi.append(el('p', '', 'Cuba mana-mana aktiviti. Jawapan di sini tidak mengubah kemajuan anak.'));
  for (const k of Object.keys(NAMA)) {
    isi.append(el('h2', '', NAMA[k]));
    for (const n of [1, ...Object.keys(TAHAP_APP).map(Number)]) {
      const g = el('div', 'cuba'); for (const i of ITEM.filter(i => i.kemahiran === k && tahapApp(i) === n)) { const b = el('button', 'sekunder', i.nama); b.disabled = !bolehGuna(i); if (b.disabled) b.title = 'Klip bunyi belum diluluskan'; b.onclick = async () => { await jalankan(i.id, { ajar: !i.cubaDulu, uji: true, balik: bukaIbuBapa }); bukaIbuBapa(); }; g.append(b); }
      isi.append(el('h3', '', `Tahap ${n}`), g);
    }
  }
  const g = el('div', 'cuba'); LUAR.forEach((a, i) => { const b = el('button', 'sekunder', a.tajuk); b.onclick = () => luar({ aktiviti: i }, bukaIbuBapa); g.append(b); });
  isi.append(el('h2', '', 'Bersama ibu bapa'), g);
}
function data(isi) {
  isi.append(el('p', '', 'Semua kemajuan, tulisan dan rakaman disimpan pada peranti ini sahaja. Browser boleh memadamnya jika app lama tidak dibuka, jadi simpan salinan sekali-sekala.'));
  const status = el('p', 'status'), s = el('button', '', 'Simpan salinan data'), p = el('label', 'butang-fail', 'Pulihkan daripada salinan<input type="file" accept="application/json,.json">'); status.setAttribute('role', 'status');
  s.onclick = async () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([eksport(K.data, await rakaman.semuaSebagaiTeks())], { type: 'application/json' })); a.download = `satu-satu-${hariIni()}.json`; a.click(); status.textContent = 'Salinan data disimpan.'; };
  p.querySelector('input').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { const d = import_(await f.text()); if (!confirm('Kemajuan pada peranti ini akan diganti dengan salinan. Teruskan?')) return; K.data = d.keadaan; await rakaman.pulih(d.rakaman); await suara.segarRakaman(); status.textContent = simpan() ? 'Data dipulihkan.' : 'Data tidak dapat disimpan. Semak ruang storan peranti.'; } catch (x) { status.textContent = x.message; } };
  const m = el('button', 'sekunder', 'Kosongkan kemajuan'); m.onclick = () => { if (!confirm('Semua kemajuan, tulisan dan Buku Saya pada peranti ini akan dipadam. Suara kekal. Teruskan?')) return; K.data = { ...muat({ getItem: () => null }), klipLulus: K.data.klipLulus }; status.textContent = simpan() ? 'Kemajuan dikosongkan.' : 'Data tidak dapat disimpan. Semak ruang storan peranti.'; };
  isi.append(s, p, status, el('h2', '', 'Mula dari kosong'), el('p', '', 'Berguna selepas anda sendiri mencuba app, sebelum anak bermula.'), m);
}
