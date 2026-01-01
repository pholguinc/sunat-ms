/*
  Warnings:

  - You are about to drop the column `documentType` on the `document_series` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[branchId,documentTypeId,serie]` on the table `document_series` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `documentTypeId` to the `document_series` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "public"."document_series_branchId_documentType_serie_key";

-- AlterTable
ALTER TABLE "document_series" DROP COLUMN "documentType",
ADD COLUMN     "documentTypeId" TEXT NOT NULL;

-- DropEnum
DROP TYPE "public"."DocumentTypeEnum";

-- CreateIndex
CREATE UNIQUE INDEX "document_series_branchId_documentTypeId_serie_key" ON "document_series"("branchId", "documentTypeId", "serie");

-- AddForeignKey
ALTER TABLE "document_series" ADD CONSTRAINT "document_series_documentTypeId_fkey" FOREIGN KEY ("documentTypeId") REFERENCES "document_types"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
