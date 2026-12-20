import { useMemo, useState } from 'react'
import KartuJurnal from './KartuJurnal'
import { useDebounce } from '../hooks/useDebounce'
import { filterJurnal } from '../utils/filter'

// Pagination "muat lebih banyak": hanya sebagian kartu yang dirender sekaligus
const JUMLAH_PER_HALAMAN = 12

function DaftarJurnal({ daftarJurnal, onHapus, onUbahStatus }) {
  const [kataKunci, setKataKunci] = useState('')
  const [status, setStatus] = useState('semua')
  const [jumlahTampil, setJumlahTampil] = useState(JUMLAH_PER_HALAMAN)

  // Debounce: pencarian baru diproses 300 ms setelah pengguna berhenti mengetik
  const kataKunciTunda = useDebounce(kataKunci, 300)

  // useMemo: daftar tidak disaring ulang jika masukan filter tidak berubah
  const hasil = useMemo(
    () => filterJurnal(daftarJurnal, { kataKunci: kataKunciTunda, status }),
    [daftarJurnal, kataKunciTunda, status],
  )

  const tampil = hasil.slice(0, jumlahTampil)
  const sisa = hasil.length - tampil.length

  const handleCari = (event) => {
    setKataKunci(event.target.value)
    setJumlahTampil(JUMLAH_PER_HALAMAN)
  }

  const handleStatus = (event) => {
    setStatus(event.target.value)
    setJumlahTampil(JUMLAH_PER_HALAMAN)
  }

  return (
    <section className="daftar" aria-label="Daftar jurnal">
      <h2 className="judul-bagian">Riwayat Jurnal ({hasil.length})</h2>

      <div className="alat-daftar">
        <input
          type="search"
          className="input-cari"
          placeholder="Cari kode saham atau nama perusahaan"
          aria-label="Cari jurnal"
          value={kataKunci}
          onChange={handleCari}
        />
        <select className="pilih-status" aria-label="Filter status" value={status} onChange={handleStatus}>
          <option value="semua">Semua status</option>
          <option value="hold">Hold</option>
          <option value="jual">Jual</option>
        </select>
      </div>

      {hasil.length === 0 ? (
        <p className="kosong">
          {daftarJurnal.length === 0 ? 'Belum ada data jurnal' : 'Tidak ada jurnal yang cocok dengan pencarian'}
        </p>
      ) : (
        <>
          <div className="daftar-kartu">
            {tampil.map((jurnal) => (
              <KartuJurnal key={jurnal.id} jurnal={jurnal} onUbahStatus={onUbahStatus} onHapus={onHapus} />
            ))}
          </div>

          {sisa > 0 && (
            <button
              type="button"
              className="tombol tombol-muat"
              onClick={() => setJumlahTampil((jumlah) => jumlah + JUMLAH_PER_HALAMAN)}
            >
              Muat lebih banyak ({sisa} lagi)
            </button>
          )}
        </>
      )}
    </section>
  )
}

export default DaftarJurnal