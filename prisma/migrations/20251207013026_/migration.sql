/*
  Warnings:

  - You are about to drop the column `ReceiptTypeId` on the `document_series` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[branchId,receiptTypeId,serie]` on the table `document_series` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `receiptTypeId` to the `document_series` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."document_series" DROP CONSTRAINT "document_series_ReceiptTypeId_fkey";

-- DropIndex
DROP INDEX "public"."document_series_branchId_ReceiptTypeId_serie_key";

-- AlterTable
ALTER TABLE "document_series" DROP COLUMN "ReceiptTypeId",
ADD COLUMN     "receiptTypeId" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "document_series_branchId_receiptTypeId_serie_key" ON "document_series"("branchId", "receiptTypeId", "serie");

-- AddForeignKey
ALTER TABLE "document_series" ADD CONSTRAINT "document_series_receiptTypeId_fkey" FOREIGN KEY ("receiptTypeId") REFERENCES "receipt_types"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
