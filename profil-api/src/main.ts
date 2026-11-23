import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Prefix global /api -> endpoint menjadi /api/jadwal
  app.setGlobalPrefix('api');

  // Aktifkan CORS agar frontend React / profil.html dapat mengakses API
  app.enableCors();

  // Aktifkan ValidationPipe global agar kiriman kosong/tidak valid ditolak 400
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
