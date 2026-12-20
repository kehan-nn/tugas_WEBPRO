import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import helmet from 'helmet';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Security header (X-Content-Type-Options, X-Frame-Options, CSP, HSTS, dll.)
  app.use(helmet());

  // Validasi DTO aktif untuk seluruh endpoint
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // buang field yang tidak ada di DTO
      forbidNonWhitelisted: true, // tolak request jika ada field asing
      transform: true,
    }),
  );

  // Izinkan frontend Vite (localhost:5173) memanggil API ini
  app.enableCors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();