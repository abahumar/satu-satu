# Satu-Satu

App 3M untuk anak di rumah: sesi berpandu kira-kira 10 minit sehari. Versi ini mengandungi Tahap 1 hingga 3.

## Buka pada Mac ini

```bash
python3 -m http.server 8437 --bind 127.0.0.1
```

Kemudian buka http://localhost:8437

## Suara ElevenLabs

1. Salin `.env.contoh` kepada `.env`, kemudian isi kunci API dan ID suara anda.
2. `node tools/jana-suara.mjs --ujian` menjana bunyi huruf, suku kata dan dua klip ujian.
3. Dalam app, tekan lama "Ibu bapa", buka **Suara**, dengar dan luluskan.
4. `node tools/jana-suara.mjs --semua` menjana baki klip.

Jana semula satu klip: `node tools/jana-suara.mjs bunyi:m --paksa`. Sebutan diubah dalam `js/klip.js`.

Untuk hosting, muat naik `index.html`, `manifest.webmanifest`, `sw.js`, `css`, `js`, `audio` dan `ikon` sahaja. Jangan muat naik `.env`.

## Ujian

`npm test`
