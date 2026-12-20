/**
 * filterJurnal - menyaring daftar jurnal berdasarkan kata kunci dan status.
 *
 * Kontrak:
 * - kataKunci dicocokkan (tanpa membedakan huruf besar/kecil) dengan kode saham
 *   ATAU nama perusahaan. Spasi di awal/akhir kata kunci diabaikan.
 * - Kata kunci kosong atau hanya spasi = tidak ada penyaringan teks.
 * - status 'hold' atau 'jual' hanya meloloskan jurnal dengan status itu;
 *   'semua' (default) meloloskan semuanya.
 * - Jika kata kunci dan status diberikan bersamaan, keduanya harus cocok.
 * - Selalu mengembalikan array baru; array asal tidak diubah. Tidak ada
 *   yang cocok = array kosong (bukan error).
 * - Jurnal tanpa nama perusahaan tidak boleh menyebabkan error.
 */
export function filterJurnal(daftar, { kataKunci = '', status = 'semua' } = {}) {
  const kunci = kataKunci.trim().toLowerCase()

  return daftar.filter((jurnal) => {
    const cocokStatus = status === 'semua' || jurnal.status === status
    const cocokTeks =
      kunci === '' ||
      jurnal.ticker.toLowerCase().includes(kunci) ||
      (jurnal.namaPerusahaan ?? '').toLowerCase().includes(kunci)
    return cocokStatus && cocokTeks
  })
}