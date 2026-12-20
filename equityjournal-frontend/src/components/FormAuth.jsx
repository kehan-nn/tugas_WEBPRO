import { useState } from 'react'

const nilaiAwal = { nama: '', email: '', password: '' }

// Satu form untuk dua mode: "masuk" (login) dan "daftar" (registrasi)
function FormAuth({ onMasuk, onDaftar }) {
  const [mode, setMode] = useState('masuk')
  const [nilai, setNilai] = useState(nilaiAwal)
  const [pesanError, setPesanError] = useState('')
  const [pesanSukses, setPesanSukses] = useState('')
  const [mengirim, setMengirim] = useState(false)

  const modeDaftar = mode === 'daftar'

  const handleChange = (event) => {
    const { name, value } = event.target
    setNilai({ ...nilai, [name]: value })
  }

  const gantiMode = () => {
    setMode(modeDaftar ? 'masuk' : 'daftar')
    setPesanError('')
    setPesanSukses('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setPesanError('')
    setPesanSukses('')

    if (nilai.email.trim() === '' || nilai.password === '' || (modeDaftar && nilai.nama.trim() === '')) {
      setPesanError('Lengkapi semua kolom terlebih dahulu.')
      return
    }

    setMengirim(true)
    try {
      if (modeDaftar) {
        await onDaftar({ nama: nilai.nama.trim(), email: nilai.email.trim(), password: nilai.password })
        setPesanSukses('Registrasi berhasil. Silakan masuk dengan akun Anda.')
        setMode('masuk')
        setNilai({ ...nilaiAwal, email: nilai.email.trim() })
      } else {
        await onMasuk(nilai.email.trim(), nilai.password)
      }
    } catch (error) {
      setPesanError(error.message)
    } finally {
      setMengirim(false)
    }
  }

  return (
    <section className="form-jurnal form-auth" aria-label={modeDaftar ? 'Form registrasi' : 'Form login'}>
      <h2 className="judul-bagian">{modeDaftar ? 'Daftar Akun' : 'Masuk'}</h2>

      {pesanError && <p className="pesan-error" role="alert">{pesanError}</p>}
      {pesanSukses && <p className="pesan-sukses" role="status">{pesanSukses}</p>}

      <form onSubmit={handleSubmit} noValidate>
        {modeDaftar && (
          <div className="kolom">
            <label htmlFor="nama">Nama</label>
            <input id="nama" name="nama" type="text" autoComplete="name" value={nilai.nama} onChange={handleChange} />
          </div>
        )}

        <div className="kolom">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" value={nilai.email} onChange={handleChange} />
        </div>

        <div className="kolom">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete={modeDaftar ? 'new-password' : 'current-password'}
            placeholder={modeDaftar ? 'Minimal 8 karakter, huruf dan angka' : ''}
            value={nilai.password}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="tombol tombol-utama" disabled={mengirim}>
          {mengirim ? 'Memproses...' : modeDaftar ? 'Daftar' : 'Masuk'}
        </button>
      </form>

      <p className="auth-ganti">
        {modeDaftar ? 'Sudah punya akun?' : 'Belum punya akun?'}{' '}
        <button type="button" className="tombol-tautan" onClick={gantiMode}>
          {modeDaftar ? 'Masuk' : 'Daftar'}
        </button>
      </p>
    </section>
  )
}

export default FormAuth