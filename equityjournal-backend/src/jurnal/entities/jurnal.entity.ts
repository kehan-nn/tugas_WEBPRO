export class Jurnal {
  id: number;
  tanggal: string;
  ticker: string;
  namaPerusahaan: string;
  harga: number;
  lot: number;
  sekuritas: string;
  status: 'hold' | 'jual';
  alasan: string;
}