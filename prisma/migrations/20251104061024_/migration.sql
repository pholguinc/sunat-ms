/*
  Warnings:

  - You are about to drop the column `correlativo` on the `Invoice` table. All the data in the column will be lost.
  - You are about to drop the column `serie` on the `Invoice` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Invoice" DROP COLUMN "correlativo",
DROP COLUMN "serie";
