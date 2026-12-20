import { kirim } from './http'

export const ambilSemuaJurnal = () => kirim('/jurnal')

export const buatJurnal = (data) => kirim('/jurnal', { method: 'POST', body: JSON.stringify(data) })

export const ubahJurnal = (id, data) => kirim(`/jurnal/${id}`, { method: 'PATCH', body: JSON.stringify(data) })

export const hapusJurnal = (id) => kirim(`/jurnal/${id}`, { method: 'DELETE' })