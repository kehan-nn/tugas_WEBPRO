-- CreateTable
CREATE TABLE "Jurnal" (
    "id" SERIAL NOT NULL,
    "tanggal" TEXT NOT NULL,
    "ticker" TEXT NOT NULL,
    "namaPerusahaan" TEXT NOT NULL DEFAULT '',
    "harga" INTEGER NOT NULL,
    "lot" INTEGER NOT NULL,
    "sekuritas" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "alasan" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Jurnal_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Jurnal_ticker_tanggal_key" ON "Jurnal"("ticker", "tanggal");
