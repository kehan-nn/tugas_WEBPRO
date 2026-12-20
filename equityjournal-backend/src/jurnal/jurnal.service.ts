import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateJurnalDto } from './dto/create-jurnal.dto.js';
import { UpdateJurnalDto } from './dto/update-jurnal.dto.js';
import { Jurnal } from './entities/jurnal.entity.js';

@Injectable()
export class JurnalService {
  constructor(private readonly prisma: PrismaService) {}

  // Jurnal dianggap duplikat jika ticker + tanggal sama (selain dirinya sendiri)
  private async cekDuplikat(userId: number, ticker: string, tanggal: string, abaikanId?: number) {
    const ada = await this.prisma.jurnal.findFirst({
      where: { userId, ticker, tanggal, NOT: abaikanId ? { id: abaikanId } : undefined },
    });
    if (ada) {
      throw new ConflictException(`Jurnal ${ticker} pada tanggal ${tanggal} sudah ada`);
    }
  }

  async create(userId: number, dto: CreateJurnalDto): Promise<Jurnal> {
    await this.cekDuplikat(userId, dto.ticker, dto.tanggal);
    return this.prisma.jurnal.create({
      data: {
        userId,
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
  findAll(userId: number, status?: string, ticker?: string): Promise<Jurnal[]> {
    return this.prisma.jurnal.findMany({
      where: {
        userId,
        ...(status ? { status } : {}),
        ...(ticker ? { ticker: ticker.toUpperCase() } : {}),
      },
      orderBy: { id: 'desc' },
    });
  }

  // Hanya mencari jurnal milik user yang login. Jurnal milik orang lain dijawab 404
  // (bukan 403) supaya keberadaan datanya tidak bocor.
  async findOne(userId: number, id: number): Promise<Jurnal> {
    const jurnal = await this.prisma.jurnal.findFirst({ where: { id, userId } });
    if (!jurnal) {
      throw new NotFoundException(`Jurnal dengan id ${id} tidak ditemukan`);
    }
    return jurnal;
  }

  async update(userId: number, id: number, dto: UpdateJurnalDto): Promise<Jurnal> {
    const jurnal = await this.findOne(userId, id);
    await this.cekDuplikat(userId, dto.ticker ?? jurnal.ticker, dto.tanggal ?? jurnal.tanggal, id);
    return this.prisma.jurnal.update({ where: { id }, data: dto });
  }

  async remove(userId: number, id: number): Promise<{ pesan: string }> {
    const jurnal = await this.findOne(userId, id);
    await this.prisma.jurnal.delete({ where: { id } });
    return { pesan: `Jurnal ${jurnal.ticker} berhasil dihapus` };
  }

  // Query lanjutan: statistik sederhana memakai count
  async statistik(userId: number) {
    const [total, hold, jual] = await Promise.all([
      this.prisma.jurnal.count({ where: { userId } }),
      this.prisma.jurnal.count({ where: { userId, status: 'hold' } }),
      this.prisma.jurnal.count({ where: { userId, status: 'jual' } }),
    ]);
    return { total, hold, jual };
  }
}