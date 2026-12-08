import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../dist/generated/prisma/client.js';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({ adapter });

const initialJadwal = [
  { hari: 'Senin', mataKuliah: 'Pemrograman Web', jam: '08.00 - 10.30' },
  {
    hari: 'Selasa',
    mataKuliah: 'Konstruksi Perangkat Lunak',
    jam: '09.30 - 12.00',
  },
  { hari: 'Rabu', mataKuliah: 'Basis Data Lanjut', jam: '13.00 - 15.30' },
  {
    hari: 'Kamis',
    mataKuliah: 'Arsitektur & Desain Perangkat Lunak',
    jam: '08.00 - 10.30',
  },
  { hari: 'Jumat', mataKuliah: 'Proyek Tingkat', jam: '13.30 - 16.00' },
];

async function main() {
  for (const item of initialJadwal) {
    await prisma.jadwal.upsert({
      where: {
        hari_jam: {
          hari: item.hari,
          jam: item.jam,
        },
      },
      update: {
        mataKuliah: item.mataKuliah,
      },
      create: item,
    });
  }
  const rows = await prisma.jadwal.findMany({ orderBy: { id: 'asc' } });
  console.log('Seed jadwal kuliah berhasil:', rows.length, 'baris tersimpan.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
