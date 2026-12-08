import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateJadwalDto } from './dto/create-jadwal.dto.js';
import { QueryJadwalDto } from './dto/query-jadwal.dto.js';

@Injectable()
export class JadwalService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: QueryJadwalDto = {}) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.jadwal.findMany({
        skip,
        take: limit,
        orderBy: { id: 'asc' },
      }),
      this.prisma.jadwal.count(),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
    };
  }

  async findByHari(hari: string) {
    const keyword = hari.trim();
    const matched = await this.prisma.jadwal.findMany({
      where: {
        hari: {
          equals: keyword,
          mode: 'insensitive',
        },
      },
      orderBy: { id: 'asc' },
    });

    if (matched.length === 0) {
      throw new NotFoundException(
        `Jadwal untuk hari '${hari}' tidak ditemukan`,
      );
    }

    return matched.length === 1 ? matched[0] : matched;
  }

  async create(createJadwalDto: CreateJadwalDto) {
    // Cek bentrok secara case-insensitive sebelum insert untuk pesan error lebih jelas
    const existing = await this.prisma.jadwal.findFirst({
      where: {
        hari: { equals: createJadwalDto.hari, mode: 'insensitive' },
        jam: createJadwalDto.jam,
      },
    });

    if (existing) {
      throw new ConflictException(
        `Jadwal pada hari '${createJadwalDto.hari}' jam '${createJadwalDto.jam}' sudah terisi (${existing.mataKuliah}).`,
      );
    }

    try {
      return await this.prisma.jadwal.create({
        data: {
          hari: createJadwalDto.hari,
          mataKuliah: createJadwalDto.mataKuliah,
          jam: createJadwalDto.jam,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          `Jadwal pada hari '${createJadwalDto.hari}' jam '${createJadwalDto.jam}' bentrok dengan jadwal yang sudah ada.`,
        );
      }
      throw error;
    }
  }
}
