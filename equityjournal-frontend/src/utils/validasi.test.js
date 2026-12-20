import { describe, expect, it } from 'vitest'
import { validasiJurnal } from './validasi'

const isianValid = {
  tanggal: '2026-10-01',
  ticker: 'TLKM',
  harga: '3500',
  lot: '5',
  alasan: 'Dividen stabil untuk jangka panjang',
}

describe('validasiJurnal', () => {
  it('mengembalikan string kosong untuk isian yang valid', () => {
    const hasil = validasiJurnal(isianValid)
    expect(hasil).toBe('')
  })

  it('menolak jika ada kolom wajib yang kosong', () => {
    const hasil = validasiJurnal({ ...isianValid, tanggal: '' })
    expect(hasil).toBe('Lengkapi tanggal, kode saham, harga, lot, dan alasan beli terlebih dahulu.')
  })

  it('menganggap alasan yang hanya berisi spasi sebagai kosong', () => {
    const hasil = validasiJurnal({ ...isianValid, alasan: '    ' })
    expect(hasil).toContain('Lengkapi')
  })

  it('menolak kode saham yang tidak 4 huruf', () => {
    const hasil = validasiJurnal({ ...isianValid, ticker: 'BBC' })
    expect(hasil).toBe('Kode saham harus terdiri dari 4 huruf.')
  })

  it('menolak harga 0 atau lot negatif', () => {
    const hargaNol = validasiJurnal({ ...isianValid, harga: '0' })
    const lotNegatif = validasiJurnal({ ...isianValid, lot: '-3' })
    expect(hargaNol).toBe('Harga dan jumlah lot minimal 1.')
    expect(lotNegatif).toBe('Harga dan jumlah lot minimal 1.')
  })
})