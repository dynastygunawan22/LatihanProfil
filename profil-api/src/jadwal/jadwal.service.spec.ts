import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { vi } from 'vitest';
import { PrismaService } from '../prisma/prisma.service.js';
import { JadwalService } from './jadwal.service.js';

describe('JadwalService', () => {
  let service: JadwalService;
  const mockJadwalList = [
    { id: 1, hari: 'Senin', mataKuliah: 'Pemrograman Web', jam: '08.00 - 10.30' },
    { id: 2, hari: 'Selasa', mataKuliah: 'Konstruksi Perangkat Lunak', jam: '09.30 - 12.00' },
  ];

  const mockPrisma = {
    jadwal: {
      findMany: vi.fn(),
      count: vi.fn(),
      findFirst: vi.fn(),
      create: vi.fn(),
    },
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        JadwalService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<JadwalService>(JadwalService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return paginated jadwal list', async () => {
    mockPrisma.jadwal.findMany.mockResolvedValue(mockJadwalList);
    mockPrisma.jadwal.count.mockResolvedValue(2);

    const res = await service.findAll({ page: 1, limit: 10 });
    expect(res.data).toEqual(mockJadwalList);
    expect(res.meta).toEqual({ total: 2, page: 1, limit: 10, totalPages: 1 });
    expect(mockPrisma.jadwal.findMany).toHaveBeenCalledWith({
      skip: 0,
      take: 10,
      orderBy: { id: 'asc' },
    });
  });

  it('should find jadwal by hari', async () => {
    mockPrisma.jadwal.findMany.mockResolvedValue([mockJadwalList[0]]);
    const item = await service.findByHari('senin');
    expect(item).toMatchObject({ hari: 'Senin', mataKuliah: 'Pemrograman Web' });
  });

  it('should throw NotFoundException if hari does not exist', async () => {
    mockPrisma.jadwal.findMany.mockResolvedValue([]);
    await expect(service.findByHari('Minggu')).rejects.toThrow(NotFoundException);
  });

  it('should create new jadwal when no conflict', async () => {
    mockPrisma.jadwal.findFirst.mockResolvedValue(null);
    const created = { id: 6, hari: 'Sabtu', mataKuliah: 'Cloud Computing', jam: '09.00 - 11.00' };
    mockPrisma.jadwal.create.mockResolvedValue(created);

    const res = await service.create({
      hari: 'Sabtu',
      mataKuliah: 'Cloud Computing',
      jam: '09.00 - 11.00',
    });
    expect(res).toEqual(created);
  });

  it('should throw ConflictException when schedule conflicts', async () => {
    mockPrisma.jadwal.findFirst.mockResolvedValue(mockJadwalList[0]);
    await expect(
      service.create({
        hari: 'Senin',
        mataKuliah: 'Bentrok MK',
        jam: '08.00 - 10.30',
      }),
    ).rejects.toThrow(ConflictException);
  });
});
