import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';
import type { JwtPayload } from './jwt-payload.js';

export type RequestDenganUser = Request & { user?: JwtPayload };

// Guard: mengecek header "Authorization: Bearer <token>" sebelum request sampai ke controller.
// Token tidak ada / salah / kedaluwarsa  ->  401 Unauthorized.
@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<RequestDenganUser>();
    const token = this.ambilToken(request);
    if (!token) {
      throw new UnauthorizedException('Token tidak ditemukan. Login terlebih dahulu.');
    }

    try {
      // verifyAsync memeriksa tanda tangan (signature) dan masa berlaku (exp)
      request.user = await this.jwtService.verifyAsync<JwtPayload>(token);
    } catch {
      throw new UnauthorizedException('Token tidak valid atau sudah kedaluwarsa.');
    }
    return true;
  }

  private ambilToken(request: Request): string | undefined {
    const [tipe, token] = request.headers.authorization?.split(' ') ?? [];
    return tipe === 'Bearer' && token ? token : undefined;
  }
}
