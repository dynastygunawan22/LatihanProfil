import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { JadwalService } from './jadwal.service.js';

describe('JadwalService', () => {
  let service: JadwalService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [JadwalService],
    }).compile();

    service = module.get<JadwalService>(JadwalService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should find jadwal by hari (case-insensitive)', () => {
    const item = service.findByHari('senin');
    expect(item).toMatchObject({ hari: 'Senin', mataKuliah: 'Pemrograman Web' });
  });

  it('should throw NotFoundException if hari does not exist', () => {
    expect(() => service.findByHari('Minggu')).toThrow(NotFoundException);
  });

  it('should create new jadwal', () => {
    const created = service.create({
      hari: 'Sabtu',
      mataKuliah: 'Kuliah Umum',
      jam: '09.00 - 11.00',
    });
    expect(created.id).toBe(6);
    expect(created.hari).toBe('Sabtu');
  });
});
