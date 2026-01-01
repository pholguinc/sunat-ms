/*
  Warnings:

  - You are about to drop the column `numeroCompleto` on the `invoices` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "public"."invoices_companyId_numeroCompleto_key";

-- AlterTable
ALTER TABLE "invoices" DROP COLUMN "numeroCompleto";
