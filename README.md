# DocShields

Beri stempel tujuan pada KTP, SIM, dan KK sebelum dikirim, langsung di browser.

Format stempel: `UNTUK APA * TUJUAN`

## Fitur
- Stempel diagonal berulang, ukuran, transparansi, dan jarak bisa diatur
- Tanggal opsional di stempel
- Tutup data manual dengan kotak hitam
- Deteksi dan tutup NIK/No. KK otomatis (OCR di browser)
- Hasil diunduh sebagai JPG
- Sensor data KTP per bagian: tandai tepi kartu, lalu centang data yang mau ditutup. Foto harus lurus, dan hasilnya perlu diperiksa

## Privasi
Foto diproses di perangkatmu dan tidak diunggah. Fitur deteksi otomatis mengunduh mesin OCR dari CDN, jadi butuh internet.

Deteksi otomatis bisa meleset. Selalu periksa hasilnya sebelum dikirim.

## preview
![Tampilan DocShields](./docs/preview1.png)


## Menjalankan
```bash
npm install
npm run dev
```

## Batasan
Watermark mengurangi risiko penyalahgunaan, tapi masih bisa dihapus dengan alat edit. Ini bukan jaminan keamanan.

## Lisensi
MIT

[def]: docs/preview.png