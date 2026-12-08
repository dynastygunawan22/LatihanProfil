import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { JadwalModule } from './jadwal/jadwal.module.js';
import { PrismaModule } from './prisma/prisma.module.js';

@Module({
  imports: [PrismaModule, JadwalModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
