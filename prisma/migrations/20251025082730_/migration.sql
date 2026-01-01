/*
  Warnings:

  - You are about to drop the column `rutaCertificado` on the `companies` table. All the data in the column will be lost.
  - Added the required column `certificado` to the `companies` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "companies" DROP COLUMN "rutaCertificado",
ADD COLUMN     "certificado" TEXT NOT NULL;
