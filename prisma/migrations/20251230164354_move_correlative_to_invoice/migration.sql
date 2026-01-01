/*
  Warnings:

  - You are about to drop the column `correlativeUsed` on the `invoice_documents` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "invoice_documents" DROP COLUMN "correlativeUsed";

-- AlterTable
ALTER TABLE "invoices" ADD COLUMN     "correlative" INTEGER,
ADD COLUMN     "serie" TEXT;
