import { hapusSesi, kirim, simpanSesi } from './http'

export const daftar = (data) => kirim('/auth/register', { method: 'POST', body: JSON.stringify(data) })

export async function masuk(email, password) {
  const hasil = await kirim('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) })
  simpanSesi(hasil.accessToken, hasil.user)
  return hasil.user
}

export const keluar = hapusSesi