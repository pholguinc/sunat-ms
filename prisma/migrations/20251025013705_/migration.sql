/*
  Warnings:

  - You are about to drop the column `direccion` on the `companies` table. All the data in the column will be lost.
  - Added the required column `domicilioFiscal` to the `companies` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "companies" DROP COLUMN "direccion",
ADD COLUMN     "domicilioFiscal" TEXT NOT NULL;
