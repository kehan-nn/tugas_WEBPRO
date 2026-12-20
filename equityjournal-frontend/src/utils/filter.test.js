import { describe, expect, it } from 'vitest'
import { filterJurnal } from './filter'

const data = [
  { id: 1, ticker: 'SUPA', namaPerusahaan: 'PT Sumber Alfaria Trijaya', status: 'hold' },
  { id: 2, ticker: 'BBCA', namaPerusahaan: 'PT Bank Central Asia Tbk', status: 'jual' },
  { id: 3, ticker: 'ANTM', namaPerusahaan: 'PT Aneka Tambang Tbk', status: 'hold' },
  { id: 4, ticker: 'TLKM', status: 'jual' }, // tanpa nama perusahaan
]

describe('filterJurnal', () => {
  it('mencari berdasarkan kode saham tanpa membedakan huruf besar/kecil', () => {
    const hasil = filterJurnal(data, { kataKunci: 'bbca' })
    expect(hasil.map((j) => j.id)).toEqual([2])
  })

  it('mencari berdasarkan nama perusahaan', () => {
    const hasil = filterJurnal(data, { kataKunci: 'tambang' })
    expect(hasil.map((j) => j.id)).toEqual([3])
  })

  it('menyaring berdasarkan status', () => {
    const hasil = filterJurnal(data, { status: 'hold' })
    expect(hasil.map((j) => j.id)).toEqual([1, 3])
  })

  it('menggabungkan kata kunci dan status', () => {
    const hasil = filterJurnal(data, { kataKunci: 'pt', status: 'jual' })
    expect(hasil.map((j) => j.id)).toEqual([2])
  })

  it('mengembalikan semua data jika kata kunci kosong atau hanya spasi', () => {
    const hasil = filterJurnal(data, { kataKunci: '   ' })
    expect(hasil).toHaveLength(4)
  })

  it('mengembalikan array kosong jika tidak ada yang cocok', () => {
    const hasil = filterJurnal(data, { kataKunci: 'xyz' })
    expect(hasil).toEqual([])
  })

  it('tidak error pada jurnal tanpa nama perusahaan dan tidak mengubah array asal', () => {
    const salinan = [...data]
    const hasil = filterJurnal(data, { kataKunci: 'tlkm' })
    expect(hasil.map((j) => j.id)).toEqual([4])
    expect(data).toEqual(salinan)
  })
})