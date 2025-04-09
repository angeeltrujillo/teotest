/*
  Warnings:

  - You are about to drop the column `packageId` on the `Attendance` table. All the data in the column will be lost.
  - You are about to drop the column `patientId` on the `Attendance` table. All the data in the column will be lost.
  - Added the required column `patientPackageId` to the `Attendance` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Attendance" DROP CONSTRAINT "Attendance_packageId_fkey";

-- DropForeignKey
ALTER TABLE "Attendance" DROP CONSTRAINT "Attendance_patientId_fkey";

-- AlterTable
ALTER TABLE "Attendance" DROP COLUMN "packageId",
DROP COLUMN "patientId",
ADD COLUMN     "patientPackageId" INTEGER NOT NULL;

-- CreateIndex
CREATE INDEX "Attendance_patientPackageId_idx" ON "Attendance"("patientPackageId");

-- AddForeignKey
ALTER TABLE "Attendance" ADD CONSTRAINT "Attendance_patientPackageId_fkey" FOREIGN KEY ("patientPackageId") REFERENCES "PatientPackage"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
