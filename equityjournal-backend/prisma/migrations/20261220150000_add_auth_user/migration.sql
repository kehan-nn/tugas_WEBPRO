-- CreateTable
CREATE TABLE "User" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- Jurnal lama (sebelum ada login) tidak punya pemilik, jadi dihapus
-- agar kolom userId bisa dibuat wajib (NOT NULL).
DELETE FROM "Jurnal";

-- DropIndex
DROP INDEX "Jurnal_ticker_tanggal_key";

-- AlterTable
ALTER TABLE "Jurnal" ADD COLUMN "userId" INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Jurnal_userId_ticker_tanggal_key" ON "Jurnal"("userId", "ticker", "tanggal");

-- AddForeignKey
ALTER TABLE "Jurnal" ADD CONSTRAINT "Jurnal_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;