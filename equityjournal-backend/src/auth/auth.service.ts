import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';
import type { JwtPayload } from './jwt-payload.js';

const SALT_ROUNDS = 10;

// Hash palsu: dipakai agar waktu respons sama baik email ada maupun tidak
// (mencegah penyerang menebak email terdaftar lewat selisih waktu)
const HASH_PALSU = bcrypt.hashSync('password-palsu', SALT_ROUNDS);

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const email = dto.email.trim().toLowerCase();

    const sudahAda = await this.prisma.user.findUnique({ where: { email } });
    if (sudahAda) {
      throw new ConflictException('Email sudah terdaftar');
    }

    // Password di-hash dengan bcrypt (salt otomatis); plaintext tidak pernah disimpan
    const passwordHash = await bcrypt.hash(dto.password, SALT_ROUNDS);

    const user = await this.prisma.user.create({
      data: { email, nama: dto.nama.trim(), password: passwordHash },
      select: { id: true, email: true, nama: true, createdAt: true },
    });
    return user;
  }

  async login(dto: LoginDto) {
    const email = dto.email.trim().toLowerCase();
    const user = await this.prisma.user.findUnique({ where: { email } });

    // Selalu jalankan bcrypt.compare, dan beri pesan yang sama untuk
    // "email tidak ada" maupun "password salah"
    const cocok = await bcrypt.compare(dto.password, user?.password ?? HASH_PALSU);
    if (!user || !cocok) {
      throw new UnauthorizedException('Email atau password salah');
    }

    const payload: JwtPayload = { sub: user.id, email: user.email };
    const accessToken = await this.jwtService.signAsync(payload);

    return {
      accessToken,
      tokenType: 'Bearer',
      user: { id: user.id, email: user.email, nama: user.nama },
    };
  }

  async profil(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, nama: true, createdAt: true },
    });
    if (!user) {
      throw new UnauthorizedException('User tidak ditemukan');
    }
    return user;
  }
}
