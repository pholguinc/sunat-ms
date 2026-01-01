/*
  Warnings:

  - You are about to drop the column `fechaActualizacion` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `fechaCreacion` on the `companies` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "companies" DROP COLUMN "fechaActualizacion",
DROP COLUMN "fechaCreacion",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updatedAt" TIMESTAMP(3);
