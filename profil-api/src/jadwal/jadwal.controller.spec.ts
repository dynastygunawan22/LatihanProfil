import { Test, TestingModule } from '@nestjs/testing';
import { JadwalController } from './jadwal.controller.js';
import { JadwalService } from './jadwal.service.js';

describe('JadwalController', () => {
  let controller: JadwalController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [JadwalController],
      providers: [JadwalService],
    }).compile();

    controller = module.get<JadwalController>(JadwalController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return all jadwal', () => {
    const result = controller.findAll();
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThanOrEqual(5);
  });
});
