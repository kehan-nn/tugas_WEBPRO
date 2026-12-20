import { memo } from 'react'
import { formatRupiah, hitungTotal } from '../utils/format'

// memo: kartu hanya dirender ulang jika data jurnalnya sendiri berubah
function KartuJurnal({ jurnal, onUbahStatus, onHapus }) {
  const { id, ticker, namaPerusahaan, tanggal, harga, lot, sekuritas, status, alasan } = jurnal
  const total = hitungTotal({ harga, lot })

  return (
    <article className="kartu">
      <div className="kartu-atas">
        <div>
          <h3 className="kartu-ticker">{ticker}</h3>
          {namaPerusahaan && <p className="kartu-nama">{namaPerusahaan}</p>}
        </div>
        <span className={'lencana ' + status}>{status === 'hold' ? 'Hold' : 'Jual'}</span>
      </div>

      <dl className="kartu-rincian">
        <div>
          <dt>Tanggal</dt>
          <dd>{tanggal}</dd>
        </div>
        <div>
          <dt>Sekuritas</dt>
          <dd>{sekuritas}</dd>
        </div>
        <div>
          <dt>Harga beli</dt>
          <dd>{formatRupiah(harga)}</dd>
        </div>
        <div>
          <dt>Jumlah lot</dt>
          <dd>{lot}</dd>
        </div>
      </dl>

      <p className="kartu-total">{formatRupiah(total)}</p>
      <p className="kartu-alasan">{alasan}</p>

      <div className="kartu-aksi">
        <button type="button" className="tombol tombol-ubah" onClick={() => onUbahStatus(jurnal)}>
          Ubah ke {status === 'hold' ? 'Jual' : 'Hold'}
        </button>
        <button type="button" className="tombol tombol-hapus" onClick={() => onHapus(id)}>
          Hapus
        </button>
      </div>
    </article>
  )
}

export default memo(KartuJurnal)