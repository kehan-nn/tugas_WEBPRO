/**
 * validasiJurnal - memeriksa isian form tambah jurnal.
 *
 * Kontrak:
 * - Mengembalikan string pesan error (kalimat untuk pengguna), atau '' jika semua valid.
 * - Tanggal, kode saham, harga, lot, dan alasan wajib diisi. Alasan yang hanya
 *   berisi spasi dianggap kosong.
 * - Kode saham harus tepat 4 karakter.
 * - Harga dan lot minimal 1 (0 dan angka negatif ditolak).
 * - Hanya satu pesan yang dikembalikan, sesuai urutan pemeriksaan di atas.
 * - Tidak mengubah objek isian.
 */
export function validasiJurnal(nilai) {
  const kolomKosong =
    nilai.tanggal === '' ||
    nilai.ticker === '' ||
    nilai.harga === '' ||
    nilai.lot === '' ||
    nilai.alasan.trim() === ''

  if (kolomKosong) {
    return 'Lengkapi tanggal, kode saham, harga, lot, dan alasan beli terlebih dahulu.'
  }

  if (nilai.ticker.length !== 4) {
    return 'Kode saham harus terdiri dari 4 huruf.'
  }

  if (Number(nilai.harga) < 1 || Number(nilai.lot) < 1) {
    return 'Harga dan jumlah lot minimal 1.'
  }

  return ''
}