/*
  Warnings:

  - You are about to drop the column `cdrPath` on the `invoices` table. All the data in the column will be lost.
  - You are about to drop the column `pdfPath` on the `invoices` table. All the data in the column will be lost.
  - You are about to drop the column `xmlPath` on the `invoices` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "invoices" DROP COLUMN "cdrPath",
DROP COLUMN "pdfPath",
DROP COLUMN "xmlPath";
