import { memo, useCallback, useEffect, useState } from 'react'
import { ambilKurs } from '../services/kursApi'
import { formatRupiah } from '../utils/format'

function KursPasar() {
  // status: 'loading' | 'success' | 'error'
  const [status, setStatus] = useState('loading')
  const [kurs, setKurs] = useState(null)
  const [pesanError, setPesanError] = useState('')

  const muatKurs = useCallback(async (signal) => {
    setStatus('loading')
    setPesanError('')
    try {
      const hasil = await ambilKurs(signal)
      setKurs(hasil)
      setStatus('success')
    } catch (error) {
      if (error.name === 'AbortError') return
      setPesanError(error.message || 'Terjadi kesalahan saat mengambil data kurs.')
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    const pengendali = new AbortController()
    muatKurs(pengendali.signal)
    return () => pengendali.abort()
  }, [muatKurs])

  return (
    <section className="kurs" aria-label="Kurs mata uang">
      <h2 className="judul-bagian">Kurs Rupiah Hari Ini</h2>

      {status === 'loading' && (
        <p className="kurs-loading" role="status">
          <span className="spinner" aria-hidden="true" /> Memuat data kurs...
        </p>
      )}

      {status === 'error' && (
        <div className="pesan-error" role="alert">
          <p>Gagal memuat data kurs: {pesanError}</p>
          <button type="button" className="tombol tombol-ulang" onClick={() => muatKurs()}>
            Coba Lagi
          </button>
        </div>
      )}

      {status === 'success' && kurs && (
        <>
          <ul className="kurs-daftar">
            {kurs.daftarKurs.map((item) => (
              <li key={item.kode} className="kurs-item">
                <span className="kurs-kode">1 {item.kode}</span>
                <span className="kurs-nilai">{formatRupiah(Math.round(item.rupiah))}</span>
              </li>
            ))}
          </ul>
          <p className="kurs-sumber">Sumber: Frankfurter API &middot; data per {kurs.tanggal}</p>
        </>
      )}
    </section>
  )
}

export default memo(KursPasar)
