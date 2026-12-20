// Pengirim request bersama untuk seluruh API.
// - Otomatis menambahkan header "Authorization: Bearer <token>" bila sudah login
// - Jika server membalas 401 (token tidak valid / kedaluwarsa), sesi dihapus dan
//   aplikasi kembali ke halaman login.
export const API_BASE = 'http://localhost:3000'

const KUNCI_TOKEN = 'equityjournal_token'
const KUNCI_USER = 'equityjournal_user'

// Token disimpan di localStorage agar login bertahan setelah refresh.
export const ambilToken = () => localStorage.getItem(KUNCI_TOKEN)

export const ambilUser = () => {
  try {
    return JSON.parse(localStorage.getItem(KUNCI_USER))
  } catch {
    return null
  }
}

export const simpanSesi = (token, user) => {
  localStorage.setItem(KUNCI_TOKEN, token)
  localStorage.setItem(KUNCI_USER, JSON.stringify(user))
}

export const hapusSesi = () => {
  localStorage.removeItem(KUNCI_TOKEN)
  localStorage.removeItem(KUNCI_USER)
}

let saatTidakAuth = () => {}
export const aturSaatTidakAuth = (fungsi) => {
  saatTidakAuth = fungsi
}

export async function kirim(path, opsi = {}) {
  const headers = { ...opsi.headers }
  if (opsi.body) headers['Content-Type'] = 'application/json'

  const token = ambilToken()
  if (token) headers.Authorization = `Bearer ${token}`

  let respons
  try {
    respons = await fetch(`${API_BASE}${path}`, { ...opsi, headers })
  } catch {
    throw new Error('Tidak dapat terhubung ke server. Pastikan backend NestJS sudah berjalan.')
  }

  const data = await respons.json().catch(() => null)

  if (!respons.ok) {
    // 401 pada request yang membawa token = token ditolak -> paksa login ulang.
    // (Pada login yang gagal tidak ada token, jadi pesan errornya tetap tampil di form.)
    if (respons.status === 401 && token) {
      hapusSesi()
      saatTidakAuth()
      throw new Error('Sesi berakhir. Silakan login kembali.')
    }
    // NestJS mengirim message berupa string, atau array jika validasi DTO gagal
    const pesan = Array.isArray(data?.message) ? data.message.join('. ') : data?.message
    if (respons.status === 429) {
      throw new Error('Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.')
    }
    throw new Error(pesan || `Server membalas dengan status ${respons.status}`)
  }
  return data
}