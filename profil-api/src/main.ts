import 'dotenv/config';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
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

  // Konfigurasi Swagger UI di /api/docs
  const config = new DocumentBuilder()
    .setTitle('Profil & Jadwal Kuliah API')
    .setDescription(
      'REST API NestJS + PostgreSQL + Prisma untuk halaman profil Dynasty Danna Gunawan',
    )
    .setVersion('1.0')
    .addTag('Jadwal')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
