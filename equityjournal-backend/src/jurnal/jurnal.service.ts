import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateJurnalDto } from './dto/create-jurnal.dto.js';
import { UpdateJurnalDto } from './dto/update-jurnal.dto.js';
import { Jurnal } from './entities/jurnal.entity.js';

@Injectable()
export class JurnalService {
  constructor(private readonly prisma: PrismaService) {}

  // Jurnal dianggap duplikat jika ticker + tanggal sama (selain dirinya sendiri)
  private async cekDuplikat(ticker: string, tanggal: string, abaikanId?: number) {
    const ada = await this.prisma.jurnal.findFirst({
      where: { ticker, tanggal, NOT: abaikanId ? { id: abaikanId } : undefined },
    });
    if (ada) {
      throw new ConflictException(`Jurnal ${ticker} pada tanggal ${tanggal} sudah ada`);
    }
  }

  async create(dto: CreateJurnalDto): Promise<Jurnal> {
    await this.cekDuplikat(dto.ticker, dto.tanggal);
    return this.prisma.jurnal.create({
      data: {
        tanggal: dto.tanggal,
        ticker: dto.ticker,
        namaPerusahaan: dto.namaPerusahaan ?? '',
        harga: dto.harga,
        lot: dto.lot,
        sekuritas: dto.sekuritas,
        status: dto.status,
        alasan: dto.alasan,
      },
    });
  }

  // Filter opsional: ?status=hold dan/atau ?ticker=BBCA
  findAll(status?: string, ticker?: string): Promise<Jurnal[]> {
    return this.prisma.jurnal.findMany({
      where: {
        ...(status ? { status } : {}),
        ...(ticker ? { ticker: ticker.toUpperCase() } : {}),
      },
      orderBy: { id: 'desc' },
    });
  }

  async findOne(id: number): Promise<Jurnal> {
    const jurnal = await this.prisma.jurnal.findUnique({ where: { id } });
    if (!jurnal) {
      throw new NotFoundException(`Jurnal dengan id ${id} tidak ditemukan`);
    }
    return jurnal;
  }

  async update(id: number, dto: UpdateJurnalDto): Promise<Jurnal> {
    const jurnal = await this.findOne(id);
    await this.cekDuplikat(dto.ticker ?? jurnal.ticker, dto.tanggal ?? jurnal.tanggal, id);
    return this.prisma.jurnal.update({ where: { id }, data: dto });
  }

  async remove(id: number): Promise<{ pesan: string }> {
    const jurnal = await this.findOne(id);
    await this.prisma.jurnal.delete({ where: { id } });
    return { pesan: `Jurnal ${jurnal.ticker} berhasil dihapus` };
  }

  // Query lanjutan: statistik sederhana memakai count
  async statistik() {
    const [total, hold, jual] = await Promise.all([
      this.prisma.jurnal.count(),
      this.prisma.jurnal.count({ where: { status: 'hold' } }),
      this.prisma.jurnal.count({ where: { status: 'jual' } }),
    ]);
    return { total, hold, jual };
  }
}