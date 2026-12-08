import { Test, TestingModule } from '@nestjs/testing';
import { vi } from 'vitest';
import { PrismaService } from '../prisma/prisma.service.js';
import { JadwalController } from './jadwal.controller.js';
import { JadwalService } from './jadwal.service.js';

describe('JadwalController', () => {
  let controller: JadwalController;
  const mockData = [
    { id: 1, hari: 'Senin', mataKuliah: 'Pemrograman Web', jam: '08.00 - 10.30' },
  ];

  const mockPrisma = {
    jadwal: {
      findMany: vi.fn().mockResolvedValue(mockData),
      count: vi.fn().mockResolvedValue(1),
      findFirst: vi.fn().mockResolvedValue(null),
      create: vi.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [JadwalController],
      providers: [
        JadwalService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    controller = module.get<JadwalController>(JadwalController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return paginated jadwal', async () => {
    const result = await controller.findAll({ page: 1, limit: 10 });
    expect(Array.isArray(result.data)).toBe(true);
    expect(result.meta.total).toBe(1);
  });
});
