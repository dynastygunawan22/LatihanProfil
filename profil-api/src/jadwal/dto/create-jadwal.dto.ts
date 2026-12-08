import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateJadwalDto {
  @ApiProperty({
    description: 'Hari perkuliahan',
    example: 'Sabtu',
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'hari harus berupa teks' })
  @IsNotEmpty({ message: 'hari wajib diisi' })
  hari: string;

  @ApiProperty({
    description: 'Nama mata kuliah',
    example: 'Cloud Computing',
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'mataKuliah harus berupa teks' })
  @IsNotEmpty({ message: 'mataKuliah wajib diisi' })
  mataKuliah: string;

  @ApiProperty({
    description: 'Jam perkuliahan',
    example: '09.00 - 11.00',
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'jam harus berupa teks' })
  @IsNotEmpty({ message: 'jam wajib diisi' })
  jam: string;
}
