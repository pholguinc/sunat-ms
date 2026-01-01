/*
  Warnings:

  - You are about to drop the column `createdAt` on the `currencies` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `currencies` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "currencies" DROP COLUMN "createdAt",
DROP COLUMN "updatedAt";
