import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateJurnalDto } from './dto/create-jurnal.dto.js';
import { UpdateJurnalDto } from './dto/update-jurnal.dto.js';
import { Jurnal } from './entities/jurnal.entity.js';

@Injectable()
export class JurnalService {
  // Penyimpanan sementara di memori (hilang saat server restart)
  private daftarJurnal: Jurnal[] = [
    {
      id: 1,
      tanggal: '2026-09-02',
      ticker: 'SUPA',
      namaPerusahaan: 'PT Sumber Alfaria Trijaya',
      harga: 292,
      lot: 50,
      sekuritas: 'Stockbit',
      status: 'hold',
      alasan: 'Harga menembus resisten 300 dengan volume naik. Target take profit 340, cut loss 270.',
    },
    {
      id: 2,
      tanggal: '2026-09-10',
      ticker: 'RLCO',
      namaPerusahaan: 'PT Abadi Lestari Indonesia',
      harga: 855,
      lot: 20,
      sekuritas: 'Stockbit',
      status: 'jual',
      alasan: 'Trading jangka pendek berdasarkan analisis teknikal harga dan volume.',
    },
    {
      id: 3,
      tanggal: '2026-09-18',
      ticker: 'BBCA',
      namaPerusahaan: 'PT Bank Central Asia Tbk',
      harga: 10150,
      lot: 10,
      sekuritas: 'Stockbit',
      status: 'hold',
      alasan: 'Saham berkapitalisasi besar dengan likuiditas tinggi, dipegang untuk jangka menengah hingga panjang.',
    },
    {
      id: 4,
      tanggal: '2026-09-24',
      ticker: 'ANTM',
      namaPerusahaan: 'PT Aneka Tambang Tbk',
      harga: 1590,
      lot: 30,
      sekuritas: 'Stockbit',
      status: 'jual',
      alasan: 'Momentum teknikal dan pergerakan harga komoditas. Level take profit dan cut loss sudah ditetapkan.',
    },
  ];

  private idBerikutnya = 5;

  // Jurnal dianggap duplikat jika ticker + tanggal sama (selain dirinya sendiri)
  private cekDuplikat(ticker: string, tanggal: string, abaikanId?: number) {
    const ada = this.daftarJurnal.some(
      (jurnal) => jurnal.ticker === ticker && jurnal.tanggal === tanggal && jurnal.id !== abaikanId,
    );
    if (ada) {
      throw new ConflictException(`Jurnal ${ticker} pada tanggal ${tanggal} sudah ada`);
    }
  }

  create(dto: CreateJurnalDto): Jurnal {
    this.cekDuplikat(dto.ticker, dto.tanggal);

    const jurnalBaru: Jurnal = {
      id: this.idBerikutnya++,
      tanggal: dto.tanggal,
      ticker: dto.ticker,
      namaPerusahaan: dto.namaPerusahaan ?? '',
      harga: dto.harga,
      lot: dto.lot,
      sekuritas: dto.sekuritas,
      status: dto.status,
      alasan: dto.alasan,
    };
    this.daftarJurnal.unshift(jurnalBaru);
    return jurnalBaru;
  }

  findAll(): Jurnal[] {
    return this.daftarJurnal;
  }

  findOne(id: number): Jurnal {
    const jurnal = this.daftarJurnal.find((item) => item.id === id);
    if (!jurnal) {
      throw new NotFoundException(`Jurnal dengan id ${id} tidak ditemukan`);
    }
    return jurnal;
  }

  update(id: number, dto: UpdateJurnalDto): Jurnal {
    const jurnal = this.findOne(id);
    this.cekDuplikat(dto.ticker ?? jurnal.ticker, dto.tanggal ?? jurnal.tanggal, id);
    Object.assign(jurnal, dto);
    return jurnal;
  }

  remove(id: number): { pesan: string } {
    const jurnal = this.findOne(id);
    this.daftarJurnal = this.daftarJurnal.filter((item) => item.id !== jurnal.id);
    return { pesan: `Jurnal ${jurnal.ticker} berhasil dihapus` };
  }
}