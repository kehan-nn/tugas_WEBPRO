export const LEMBAR_PER_LOT = 100

export function formatRupiah(angka) {
  return 'Rp ' + Number(angka).toLocaleString('id-ID')
}

/**
 * hitungTotal - total nilai beli satu jurnal.
 *
 * Kontrak:
 * - Total = harga x lot x 100 (1 lot = 100 lembar saham).
 * - Harga/lot yang berbentuk teks angka ("292") tetap dihitung sebagai angka.
 * - Tidak boleh menghasilkan NaN: jika harga/lot kosong atau bukan angka, hasilnya 0.
 * - Tidak mengubah objek jurnal yang diberikan.
 */
export function hitungTotal(jurnal) {
  const total = Number(jurnal?.harga) * Number(jurnal?.lot) * LEMBAR_PER_LOT
  return Number.isFinite(total) ? total : 0
}