/*
  Warnings:

  - You are about to drop the column `discount` on the `Package` table. All the data in the column will be lost.
  - You are about to drop the column `expirationDate` on the `Package` table. All the data in the column will be lost.
  - You are about to drop the column `startDate` on the `Package` table. All the data in the column will be lost.
  - You are about to drop the `_PatientPackages` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "_PatientPackages" DROP CONSTRAINT "_PatientPackages_A_fkey";

-- DropForeignKey
ALTER TABLE "_PatientPackages" DROP CONSTRAINT "_PatientPackages_B_fkey";

-- AlterTable
ALTER TABLE "Package" DROP COLUMN "discount",
DROP COLUMN "expirationDate",
DROP COLUMN "startDate";

-- DropTable
DROP TABLE "_PatientPackages";

-- CreateTable
CREATE TABLE "PatientPackage" (
    "id" SERIAL NOT NULL,
    "packageId" INTEGER NOT NULL,
    "patientId" INTEGER NOT NULL,
    "discount" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "startDate" TIMESTAMP(3) NOT NULL,
    "expirationDate" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PatientPackage_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "PatientPackage_packageId_idx" ON "PatientPackage"("packageId");

-- CreateIndex
CREATE INDEX "PatientPackage_patientId_idx" ON "PatientPackage"("patientId");

-- AddForeignKey
ALTER TABLE "PatientPackage" ADD CONSTRAINT "PatientPackage_packageId_fkey" FOREIGN KEY ("packageId") REFERENCES "Package"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PatientPackage" ADD CONSTRAINT "PatientPackage_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
