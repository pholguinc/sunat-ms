/*
  Warnings:

  - You are about to drop the column `correlativo` on the `invoices` table. All the data in the column will be lost.
  - You are about to drop the column `serie` on the `invoices` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[companyId,numeroCompleto]` on the table `invoices` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "public"."invoices_companyId_serie_correlativo_key";

-- AlterTable
ALTER TABLE "invoices" DROP COLUMN "correlativo",
DROP COLUMN "serie";

-- CreateIndex
CREATE UNIQUE INDEX "invoices_companyId_numeroCompleto_key" ON "invoices"("companyId", "numeroCompleto");
