const API_URL = 'http://localhost:3000/jurnal'

// Helper: kirim request, lalu ubah error dari backend menjadi Error biasa
async function kirim(url, opsi) {
  let respons
  try {
    respons = await fetch(url, opsi)
  } catch {
    throw new Error('Tidak dapat terhubung ke server. Pastikan backend NestJS sudah berjalan.')
  }

  const data = await respons.json().catch(() => null)

  if (!respons.ok) {
    // NestJS mengirim message berupa string, atau array jika validasi DTO gagal
    const pesan = Array.isArray(data?.message) ? data.message.join('. ') : data?.message
    throw new Error(pesan || `Server membalas dengan status ${respons.status}`)
  }
  return data
}

const headerJson = { 'Content-Type': 'application/json' }

export const ambilSemuaJurnal = () => kirim(API_URL)

export const buatJurnal = (data) =>
  kirim(API_URL, { method: 'POST', headers: headerJson, body: JSON.stringify(data) })

export const ubahJurnal = (id, data) =>
  kirim(`${API_URL}/${id}`, { method: 'PATCH', headers: headerJson, body: JSON.stringify(data) })

export const hapusJurnal = (id) => kirim(`${API_URL}/${id}`, { method: 'DELETE' })