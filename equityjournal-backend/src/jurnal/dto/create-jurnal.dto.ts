import {
  IsDateString,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Matches,
  Min,
  MinLength,
} from 'class-validator';

export const DAFTAR_SEKURITAS = ['Stockbit', 'IndoPremier', 'Ajaib', 'Mirae Asset Sekuritas'];
export const DAFTAR_STATUS = ['hold', 'jual'];

export class CreateJurnalDto {
  @IsDateString({}, { message: 'tanggal harus berformat YYYY-MM-DD' })
  tanggal: string;

  @IsString()
  @Matches(/^[A-Z]{4}$/, { message: 'ticker harus 4 huruf kapital, contoh: BBCA' })
  ticker: string;

  @IsOptional()
  @IsString()
  namaPerusahaan?: string;

  @IsInt({ message: 'harga harus berupa bilangan bulat' })
  @Min(1, { message: 'harga minimal 1' })
  harga: number;

  @IsInt({ message: 'lot harus berupa bilangan bulat' })
  @Min(1, { message: 'lot minimal 1' })
  lot: number;

  @IsIn(DAFTAR_SEKURITAS, { message: `sekuritas harus salah satu dari: ${DAFTAR_SEKURITAS.join(', ')}` })
  sekuritas: string;

  @IsIn(DAFTAR_STATUS, { message: 'status harus hold atau jual' })
  status: 'hold' | 'jual';

  @IsString()
  @MinLength(10, { message: 'alasan minimal 10 karakter' })
  alasan: string;
}