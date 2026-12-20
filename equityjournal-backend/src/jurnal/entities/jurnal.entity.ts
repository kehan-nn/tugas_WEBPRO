// Bentuk data jurnal (mengikuti model Jurnal di prisma/schema.prisma)
export class Jurnal {
  id: number;
  tanggal: string;
  ticker: string;
  namaPerusahaan: string;
  harga: number;
  lot: number;
  sekuritas: string;
  status: string;
  alasan: string;
  createdAt: Date;
  updatedAt: Date;
}