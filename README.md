# Anggaran Rumah Tangga

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/astarothXYZ/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/astarothXYZ/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Situs anggaran rumah tangga untuk keluarga Indonesia — dibuat untuk bounty
[best-household-budget-site-20261126-1457](https://make.fun/bounty/best-household-budget-site-20261126-1457)
di make.fun. Berjalan offline di browser, desktop maupun telepon, tanpa
permintaan jaringan dan tanpa build step.

## Isinya

- **Beranda** — ringkasan bulan: pemasukan, pengeluaran, tabungan, sisa, donat
  pengeluaran per kategori, anggaran yang paling cepat habis, transaksi terakhir.
- **Anggaran** — anggaran per kategori dengan progress bar, bisa diubah angkanya,
  plus pembagian aturan 50/30/20 yang dihitung langsung.
- **Transaksi** — catat pemasukan/pengeluaran baru, saring per kategori, cari
  keterangan, hapus transaksi sendiri. Tersimpan di localStorage browser.
- **Laporan** — grafik pemasukan vs pengeluaran 6 bulan, perbandingan per
  kategori, pengeluaran terbesar, rata-rata belanja, dan tingkat tabungan.
- **Kalkulator** — aturan 50/30/20 dan dana darurat (3–6 bulan pengeluaran).
- **Tips** — enam kebiasaan hemat dengan hitungannya.

Data contohnya keluarga fiktif di Jakarta, November 2026: pemasukan
Rp 12.500.000/bulan, 27 transaksi tercatat, semua angka bisa diubah.

## Menjalankan

```sh
node serve.ts        # lalu buka http://localhost:8080
```

## Penyerahan

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` menyalin `app/` dan `screenshots/` ke output lalu menulis
`dossier.json` dengan `vendor/makefun-frontend.ts` (salinan kit, tidak diubah).
