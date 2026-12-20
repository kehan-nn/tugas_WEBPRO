import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'format email tidak valid' })
  email: string;

  @IsString()
  @MinLength(1, { message: 'password wajib diisi' })
  @MaxLength(72)
  password: string;
}
