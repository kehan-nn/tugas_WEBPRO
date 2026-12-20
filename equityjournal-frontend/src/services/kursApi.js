// Endpoint publik Frankfurter (data kurs ECB): gratis, tanpa API key, mendukung CORS.
// Untuk uji kondisi error: ubah BASE_URL jadi salah (mis. 'https://api.frankfurter.dev/v1/salah'),
// screenshot, lalu kembalikan seperti semula.
const BASE_URL = 'https://api.frankfurter.dev/v1/latest'
const MATA_UANG = ['EUR', 'JPY', 'SGD', 'CNY', 'AUD']

// Mengambil kurs dengan basis USD, lalu mengubahnya menjadi "berapa Rupiah per 1 mata uang".
export async function ambilKurs(signal) {
  const simbol = ['IDR', ...MATA_UANG].join(',')
  const respons = await fetch(`${BASE_URL}?base=USD&symbols=${simbol}`, { signal })

  if (!respons.ok) {
    throw new Error(`Server membalas dengan status ${respons.status}`)
  }

  const data = await respons.json()
  const idrPerUsd = data.rates?.IDR
  if (!idrPerUsd) {
    throw new Error('Data kurs Rupiah tidak ditemukan pada respons API')
  }

  const daftarKurs = [
    { kode: 'USD', rupiah: idrPerUsd },
    ...MATA_UANG.filter((kode) => data.rates[kode]).map((kode) => ({
      kode,
      rupiah: idrPerUsd / data.rates[kode],
    })),
  ]

  return { tanggal: data.date, daftarKurs }
}
