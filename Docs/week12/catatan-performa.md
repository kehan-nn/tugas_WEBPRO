# Week 12 - Testing dan Optimasi Performa (EquityJournal)

## 1. Fungsi yang diuji (Vitest, pola Arrange-Act-Assert)

| Fungsi | File | Kontrak singkat |
|---|---|---|
| `hitungTotal` | `src/utils/format.js` | total = harga x lot x 100; harga/lot berupa teks angka tetap dihitung; data kosong menghasilkan 0 (bukan NaN) |
| `validasiJurnal` | `src/utils/validasi.js` | mengembalikan pesan error atau `''`; kolom wajib terisi, kode saham tepat 4 huruf, harga dan lot minimal 1 |
| `filterJurnal` | `src/utils/filter.js` | cari kode saham atau nama perusahaan (tanpa beda huruf besar/kecil) dan filter status; array asal tidak diubah |

Hasil: 3 file test, 16 test lulus (`npm test`).
Kasus yang diuji: happy path (data normal), edge case (lot 0, harga 0, alasan hanya spasi, kode saham bukan 4 huruf, kata kunci kosong, tidak ada yang cocok, nama perusahaan kosong).

## 2. Audit performa (Lighthouse, halaman dashboard setelah login, 150 data, emulasi iPhone 16 Pro Max, build produksi)

| Metrik | Sebelum optimasi | Sesudah optimasi |
|---|---|---|
| Skor Performance | 100 | (isi dari screenshot skor sesudah) |
| First Contentful Paint | 0,2 s | 0,8 s |
| Largest Contentful Paint | 0,2 s | 0,8 s |
| Total Blocking Time | 0 ms | 0 ms |
| Cumulative Layout Shift | 0,037 | 0,006 |
| Speed Index | 0,2 s | 0,8 s |
| Jumlah elemen DOM | 3.696 | (isi hasil `document.querySelectorAll('*').length`; perkiraan sekitar 390) |

Catatan pengukuran:
- Lighthouse hanya mengukur satu kali load halaman, dan 150 kartu teks masih ringan untuk build produksi, sehingga skor sudah maksimal sejak awal.
- Selisih FCP/LCP (0,2 s menjadi 0,8 s) dianggap variasi antar-run, bukan akibat optimasi: audit halaman login pada mesin dan pengaturan yang sama juga mencatat 0,8 s. Optimasi pagination dan memo bekerja setelah data tiba dan tidak memperlambat first paint.
- Karena itu bukti dampak optimasi dilihat dari jumlah elemen DOM, bukan dari skor.

Rekomendasi Lighthouse yang tercatat: (salin dari bagian Diagnostics/Opportunities pada hasil audit; tulis "tidak ada rekomendasi performa" bila memang kosong).

## 3. Optimasi yang diterapkan

1. **Pagination "muat lebih banyak"** (`DaftarJurnal.jsx`): hanya 12 kartu yang dirender di awal, bukan 150. Satu kartu berisi 24 elemen DOM, jadi DOM turun dari 3.696 menjadi sekitar 390. Elemen yang lebih sedikit berarti pekerjaan style, layout, dan paint yang lebih ringan, terutama di perangkat lambat.
2. **`React.memo` + `useCallback`** (`KartuJurnal`, `FormJurnal`, `KursPasar`, `App.jsx`): kartu yang datanya tidak berubah tidak dirender ulang ketika satu kartu diubah statusnya, ketika ada kartu dihapus, atau ketika state lain di `App` berubah. Fungsi handler dibuat sekali dengan `useCallback` supaya `memo` benar-benar efektif.
3. **Debounce 300 ms** (`hooks/useDebounce.js`): pencarian tidak menyaring seluruh daftar pada setiap ketikan, hanya setelah pengguna berhenti mengetik.
4. **`useMemo`**: hasil filter dan ringkasan (jumlah hold, jumlah jual, total nilai) hanya dihitung ulang saat datanya berubah, dan ringkasan dihitung dalam satu loop, bukan tiga.

## 4. Kenapa perubahan ini berdampak

Waktu render sebuah halaman berbanding lurus dengan jumlah elemen yang harus di-style, di-layout, dan digambar, serta jumlah komponen yang dijalankan ulang. Pagination memotong jumlah elemen sekitar 89%. Memo, useCallback, dan useMemo menghindari render ulang yang tidak perlu setelah data berubah. Debounce menghindari pemrosesan filter berulang selama mengetik. Dampaknya makin besar saat datanya makin banyak atau perangkatnya lebih lambat.

## 5. Daftar screenshot (folder ini)

- `01-unit-test-lulus.png`: hasil `npm test`
- `02-lighthouse-sebelum.png`, `02a-metrik-sebelum.png`, `02b-dom-sebelum.png`
- `03-lighthouse-sesudah.png`, `03a-metrik-sesudah.png`, `03b-dom-sesudah.png`
- `04-desktop.png`, `05-mobile.png`
