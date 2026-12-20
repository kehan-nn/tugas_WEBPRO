import 'dotenv/config';
import { Global, Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { JwtAuthGuard } from './jwt-auth.guard.js';

const secret = process.env.JWT_SECRET;
if (!secret || secret.length < 32) {
  // Gagal cepat: lebih baik server tidak jalan daripada memakai secret lemah
  throw new Error('JWT_SECRET belum diisi di .env atau kurang dari 32 karakter');
}

// @Global + exports: JwtAuthGuard bisa dipakai di modul lain (mis. JurnalModule)
@Global()
@Module({
  imports: [
    JwtModule.register({
      secret,
      signOptions: { algorithm: 'HS256', expiresIn: (process.env.JWT_EXPIRES_IN ?? '1h') as never },
      verifyOptions: { algorithms: ['HS256'] },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtAuthGuard],
  exports: [JwtModule, JwtAuthGuard],
})
export class AuthModule {}
