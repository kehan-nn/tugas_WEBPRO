import { describe, expect, it } from 'vitest'
import { hitungTotal } from './format'

describe('hitungTotal', () => {
  it('menghitung harga x lot x 100 untuk data normal', () => {
    // Arrange
    const jurnal = { harga: 292, lot: 50 }
    // Act
    const hasil = hitungTotal(jurnal)
    // Assert
    expect(hasil).toBe(1460000)
  })

  it('tetap benar jika harga dan lot berupa teks angka', () => {
    const jurnal = { harga: '10150', lot: '10' }
    const hasil = hitungTotal(jurnal)
    expect(hasil).toBe(10150000)
  })

  it('mengembalikan 0 jika lot bernilai 0', () => {
    const jurnal = { harga: 500, lot: 0 }
    const hasil = hitungTotal(jurnal)
    expect(hasil).toBe(0)
  })

  it('mengembalikan 0 (bukan NaN) jika data tidak lengkap', () => {
    const jurnal = { harga: undefined, lot: 10 }
    const hasil = hitungTotal(jurnal)
    expect(hasil).toBe(0)
  })
})