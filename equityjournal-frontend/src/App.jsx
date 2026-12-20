import { useEffect, useState } from 'react'
import Header from './components/Header'
import RingkasanJurnal from './components/RingkasanJurnal'
import KursPasar from './components/KursPasar'
import FormJurnal from './components/FormJurnal'
import DaftarJurnal from './components/DaftarJurnal'
import Footer from './components/Footer'
import { ambilSemuaJurnal, buatJurnal, ubahJurnal, hapusJurnal } from './services/jurnalApi'
import { hitungTotal } from './utils/format'
import './App.css'

function App() {
  const [daftarJurnal, setDaftarJurnal] = useState([])
  const [memuat, setMemuat] = useState(true)
  const [pesanError, setPesanError] = useState('')

  const muatJurnal = async () => {
    setMemuat(true)
    setPesanError('')
    try {
      setDaftarJurnal(await ambilSemuaJurnal())
    } catch (error) {
      setPesanError(error.message)
    } finally {
      setMemuat(false)
    }
  }

  useEffect(() => {
    muatJurnal()
  }, [])

  // Dilempar ke FormJurnal; error dari backend ditangani di form
  const tambahJurnal = async (jurnalBaru) => {
    const tersimpan = await buatJurnal(jurnalBaru)
    setDaftarJurnal((sebelumnya) => [tersimpan, ...sebelumnya])
  }

  const ubahStatus = async (jurnal) => {
    try {
      const statusBaru = jurnal.status === 'hold' ? 'jual' : 'hold'
      const diperbarui = await ubahJurnal(jurnal.id, { status: statusBaru })
      setDaftarJurnal((sebelumnya) => sebelumnya.map((item) => (item.id === jurnal.id ? diperbarui : item)))
    } catch (error) {
      setPesanError(error.message)
    }
  }

  const hapus = async (id) => {
    try {
      await hapusJurnal(id)
      setDaftarJurnal((sebelumnya) => sebelumnya.filter((jurnal) => jurnal.id !== id))
    } catch (error) {
      setPesanError(error.message)
    }
  }

  const jumlahHold = daftarJurnal.filter((jurnal) => jurnal.status === 'hold').length
  const jumlahJual = daftarJurnal.filter((jurnal) => jurnal.status === 'jual').length
  const totalNilai = daftarJurnal.reduce((total, jurnal) => total + hitungTotal(jurnal), 0)

  return (
    <>
      <Header
        judul="EquityJournal"
        deskripsi="Catat transaksi saham, alasan beli, dan evaluasinya di satu tempat."
      />
      <main className="kontainer utama">
        <RingkasanJurnal
          total={daftarJurnal.length}
          jumlahHold={jumlahHold}
          jumlahJual={jumlahJual}
          totalNilai={totalNilai}
        />
        <KursPasar />

        {pesanError && (
          <div className="pesan-error" role="alert">
            <p className="pesan-error-teks">{pesanError}</p>
            <button type="button" className="tombol tombol-ulang" onClick={muatJurnal}>
              Coba Lagi
            </button>
          </div>
        )}

        <div className="tata-letak">
          <FormJurnal onTambah={tambahJurnal} />
          {memuat ? (
            <p className="kosong" role="status">Memuat data jurnal...</p>
          ) : (
            <DaftarJurnal daftarJurnal={daftarJurnal} onHapus={hapus} onUbahStatus={ubahStatus} />
          )}
        </div>
      </main>
      <Footer namaAplikasi="EquityJournal" tahun={2026} />
    </>
  )
}

export default App