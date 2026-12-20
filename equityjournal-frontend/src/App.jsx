import { useCallback, useEffect, useMemo, useState } from 'react'
import Header from './components/Header'
import RingkasanJurnal from './components/RingkasanJurnal'
import KursPasar from './components/KursPasar'
import FormJurnal from './components/FormJurnal'
import DaftarJurnal from './components/DaftarJurnal'
import Footer from './components/Footer'
import FormAuth from './components/FormAuth'
import { daftar, keluar, masuk } from './services/authApi'
import { aturSaatTidakAuth, ambilToken, ambilUser } from './services/http'
import { ambilSemuaJurnal, buatJurnal, ubahJurnal, hapusJurnal } from './services/jurnalApi'
import { hitungTotal } from './utils/format'
import './App.css'

function App() {
  const [user, setUser] = useState(() => (ambilToken() ? ambilUser() : null))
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

  // Jika server menolak token (401), kembali ke halaman login
  useEffect(() => {
    aturSaatTidakAuth(() => {
      setDaftarJurnal([])
      setUser(null)
    })
  }, [])

  // Data jurnal hanya dimuat setelah user login
  useEffect(() => {
    if (user) muatJurnal()
  }, [user])

  const handleMasuk = async (email, password) => {
    setUser(await masuk(email, password))
  }

  const handleKeluar = () => {
    keluar()
    setDaftarJurnal([])
    setPesanError('')
    setUser(null)
  }

   // useCallback: fungsi dibuat sekali saja, jadi KartuJurnal/FormJurnal (memo)
  // tidak dirender ulang hanya karena App dirender ulang.
  const tambahJurnal = useCallback(async (jurnalBaru) => {
    const tersimpan = await buatJurnal(jurnalBaru)
    setDaftarJurnal((sebelumnya) => [tersimpan, ...sebelumnya])
  }, [])

  const ubahStatus = useCallback(async (jurnal) => {
    try {
      const statusBaru = jurnal.status === 'hold' ? 'jual' : 'hold'
      const diperbarui = await ubahJurnal(jurnal.id, { status: statusBaru })
      setDaftarJurnal((sebelumnya) => sebelumnya.map((item) => (item.id === jurnal.id ? diperbarui : item)))
    } catch (error) {
      setPesanError(error.message)
    }
  }, [])

  const hapus = useCallback(async (id) => {
    try {
      await hapusJurnal(id)
      setDaftarJurnal((sebelumnya) => sebelumnya.filter((jurnal) => jurnal.id !== id))
    } catch (error) {
      setPesanError(error.message)
    }
  }, [])

  // useMemo: ringkasan dihitung satu kali jalan (satu loop), hanya saat daftar berubah
  const { jumlahHold, jumlahJual, totalNilai } = useMemo(() => {
    let jumlahHold = 0
    let jumlahJual = 0
    let totalNilai = 0
    for (const jurnal of daftarJurnal) {
      if (jurnal.status === 'hold') jumlahHold++
      else if (jurnal.status === 'jual') jumlahJual++
      totalNilai += hitungTotal(jurnal)
    }
    return { jumlahHold, jumlahJual, totalNilai }
  }, [daftarJurnal])

  if (!user) {
    return (
      <>
        <Header
          judul="EquityJournal"
          deskripsi="Catat transaksi saham, alasan beli, dan evaluasinya di satu tempat."
        />
        <main className="kontainer utama utama-auth">
          <FormAuth onMasuk={handleMasuk} onDaftar={daftar} />
        </main>
        <Footer namaAplikasi="EquityJournal" tahun={2026} />
      </>
    )
  }

  return (
    <>
      <Header
        judul="EquityJournal"
        deskripsi="Catat transaksi saham, alasan beli, dan evaluasinya di satu tempat."
      >
        <span className="header-user">{user.nama}</span>
        <button type="button" className="tombol tombol-keluar" onClick={handleKeluar}>
          Keluar
        </button>
      </Header>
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