/*
  Warnings:

  - You are about to drop the column `documentTypeId` on the `document_series` table. All the data in the column will be lost.
  - You are about to drop the `document_types` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[branchId,ReceiptTypeId,serie]` on the table `document_series` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `ReceiptTypeId` to the `document_series` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."document_series" DROP CONSTRAINT "document_series_documentTypeId_fkey";

-- DropIndex
DROP INDEX "public"."document_series_branchId_documentTypeId_serie_key";

-- AlterTable
ALTER TABLE "document_series" DROP COLUMN "documentTypeId",
ADD COLUMN     "ReceiptTypeId" TEXT NOT NULL;

-- DropTable
DROP TABLE "public"."document_types";

-- CreateTable
CREATE TABLE "receipt_types" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "receipt_types_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "receipt_types_code_key" ON "receipt_types"("code");

-- CreateIndex
CREATE UNIQUE INDEX "document_series_branchId_ReceiptTypeId_serie_key" ON "document_series"("branchId", "ReceiptTypeId", "serie");

-- AddForeignKey
ALTER TABLE "document_series" ADD CONSTRAINT "document_series_ReceiptTypeId_fkey" FOREIGN KEY ("ReceiptTypeId") REFERENCES "receipt_types"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
