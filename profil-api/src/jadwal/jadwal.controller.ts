import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateJadwalDto } from './dto/create-jadwal.dto.js';
import { JadwalService } from './jadwal.service.js';
import type { JadwalItem } from './jadwal.service.js';

@Controller('jadwal')
export class JadwalController {
  constructor(private readonly jadwalService: JadwalService) {}

  @Get()
  findAll(): JadwalItem[] {
    return this.jadwalService.findAll();
  }

  @Get(':hari')
  findByHari(@Param('hari') hari: string): JadwalItem | JadwalItem[] {
    return this.jadwalService.findByHari(hari);
  }

  @Post()
  create(@Body() createJadwalDto: CreateJadwalDto): JadwalItem {
    return this.jadwalService.create(createJadwalDto);
  }
}
