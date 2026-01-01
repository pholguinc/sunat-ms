/*
  Warnings:

  - You are about to drop the column `tipoComprobante` on the `invoice_documents` table. All the data in the column will be lost.
  - Added the required column `receiptTypeId` to the `invoice_documents` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "invoice_documents" DROP COLUMN "tipoComprobante",
ADD COLUMN     "receiptTypeId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "invoice_documents" ADD CONSTRAINT "invoice_documents_receiptTypeId_fkey" FOREIGN KEY ("receiptTypeId") REFERENCES "receipt_types"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
