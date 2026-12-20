import { IsEmail, IsString, Matches, MaxLength, MinLength } from 'class-validator';

export class RegisterDto {
  @IsString()
  @MinLength(2, { message: 'nama minimal 2 karakter' })
  @MaxLength(50, { message: 'nama maksimal 50 karakter' })
  nama: string;

  @IsEmail({}, { message: 'format email tidak valid' })
  @MaxLength(100)
  email: string;

  // bcrypt hanya memakai 72 byte pertama, jadi batasi panjang maksimal
  @IsString()
  @MinLength(8, { message: 'password minimal 8 karakter' })
  @MaxLength(72, { message: 'password maksimal 72 karakter' })
  @Matches(/(?=.*[A-Za-z])(?=.*\d)/, { message: 'password harus mengandung huruf dan angka' })
  password: string;
}
