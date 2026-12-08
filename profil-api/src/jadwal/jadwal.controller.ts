import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import {
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateJadwalDto } from './dto/create-jadwal.dto.js';
import { QueryJadwalDto } from './dto/query-jadwal.dto.js';
import { JadwalService } from './jadwal.service.js';

@ApiTags('Jadwal')
@Controller('jadwal')
export class JadwalController {
  constructor(private readonly jadwalService: JadwalService) {}

  @Get()
  @ApiOperation({
    summary: 'Ambil daftar jadwal kuliah (dengan paginasi page & limit)',
  })
  @ApiResponse({
    status: 200,
    description: 'Daftar jadwal kuliah berhasil diambil dari PostgreSQL.',
  })
  findAll(@Query() query: QueryJadwalDto) {
    return this.jadwalService.findAll(query);
  }

  @Get(':hari')
  @ApiOperation({ summary: 'Ambil jadwal kuliah berdasarkan hari' })
  @ApiParam({
    name: 'hari',
    example: 'Senin',
    description: 'Nama hari kuliah (case-insensitive)',
  })
  @ApiResponse({ status: 200, description: 'Jadwal hari ditemukan.' })
  @ApiResponse({ status: 404, description: 'Jadwal untuk hari tidak ada.' })
  findByHari(@Param('hari') hari: string) {
    return this.jadwalService.findByHari(hari);
  }

  @Post()
  @ApiOperation({ summary: 'Tambah jadwal kuliah baru ke database PostgreSQL' })
  @ApiResponse({
    status: 201,
    description: 'Jadwal berhasil ditambahkan ke PostgreSQL.',
  })
  @ApiResponse({
    status: 400,
    description: 'Validasi gagal (hari, mataKuliah, atau jam kosong/tidak valid).',
  })
  @ApiResponse({
    status: 409,
    description: 'Jadwal bentrok (kombinasi hari dan jam sudah ada).',
  })
  create(@Body() createJadwalDto: CreateJadwalDto) {
    return this.jadwalService.create(createJadwalDto);
  }
}
