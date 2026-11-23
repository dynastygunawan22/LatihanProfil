import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateJadwalDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'hari harus berupa teks' })
  @IsNotEmpty({ message: 'hari wajib diisi' })
  hari: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'mataKuliah harus berupa teks' })
  @IsNotEmpty({ message: 'mataKuliah wajib diisi' })
  mataKuliah: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'jam harus berupa teks' })
  @IsNotEmpty({ message: 'jam wajib diisi' })
  jam: string;
}
