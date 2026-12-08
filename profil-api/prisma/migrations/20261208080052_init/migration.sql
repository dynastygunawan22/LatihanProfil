-- CreateTable
CREATE TABLE "Jadwal" (
    "id" SERIAL NOT NULL,
    "hari" VARCHAR(20) NOT NULL,
    "mataKuliah" VARCHAR(120) NOT NULL,
    "jam" VARCHAR(30) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Jadwal_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Jadwal_hari_jam_key" ON "Jadwal"("hari", "jam");
