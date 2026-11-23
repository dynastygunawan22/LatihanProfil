import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateJadwalDto } from './dto/create-jadwal.dto.js';

export interface JadwalItem {
  id: number;
  hari: string;
  mataKuliah: string;
  jam: string;
}

@Injectable()
export class JadwalService {
  private jadwalList: JadwalItem[] = [
    { id: 1, hari: 'Senin', mataKuliah: 'Pemrograman Web', jam: '08.00 - 10.30' },
    {
      id: 2,
      hari: 'Selasa',
      mataKuliah: 'Konstruksi Perangkat Lunak',
      jam: '09.30 - 12.00',
    },
    {
      id: 3,
      hari: 'Rabu',
      mataKuliah: 'Basis Data Lanjut',
      jam: '13.00 - 15.30',
    },
    {
      id: 4,
      hari: 'Kamis',
      mataKuliah: 'Arsitektur & Desain Perangkat Lunak',
      jam: '08.00 - 10.30',
    },
    {
      id: 5,
      hari: 'Jumat',
      mataKuliah: 'Proyek Tingkat',
      jam: '13.30 - 16.00',
    },
  ];

  findAll(): JadwalItem[] {
    return this.jadwalList;
  }

  findByHari(hari: string): JadwalItem | JadwalItem[] {
    const keyword = hari.trim().toLowerCase();
    const matched = this.jadwalList.filter(
      (item) => item.hari.toLowerCase() === keyword,
    );

    if (matched.length === 0) {
      throw new NotFoundException(
        `Jadwal untuk hari '${hari}' tidak ditemukan`,
      );
    }

    return matched.length === 1 ? matched[0] : matched;
  }

  create(createJadwalDto: CreateJadwalDto): JadwalItem {
    const newId =
      this.jadwalList.length > 0
        ? Math.max(...this.jadwalList.map((item) => item.id)) + 1
        : 1;

    const newItem: JadwalItem = {
      id: newId,
      hari: createJadwalDto.hari,
      mataKuliah: createJadwalDto.mataKuliah,
      jam: createJadwalDto.jam,
    };

    this.jadwalList.push(newItem);
    return newItem;
  }
}
