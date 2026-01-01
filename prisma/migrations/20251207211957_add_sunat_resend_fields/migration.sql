/*
  Warnings:

  - Added the required column `branchId` to the `Invoice` table without a default value. This is not possible if the table is not empty.
  - Added the required column `customer` to the `Invoice` table without a default value. This is not possible if the table is not empty.
  - Added the required column `sale` to the `Invoice` table without a default value. This is not possible if the table is not empty.
  - Added the required column `correlativoUsado` to the `invoice_documents` table without a default value. This is not possible if the table is not empty.

*/

-- Step 1: Add columns as nullable first
ALTER TABLE "Invoice" ADD COLUMN "branchId" TEXT;
ALTER TABLE "Invoice" ADD COLUMN "customer" JSONB;
ALTER TABLE "Invoice" ADD COLUMN "operationType" TEXT;
ALTER TABLE "Invoice" ADD COLUMN "sale" JSONB;

ALTER TABLE "invoice_documents" ADD COLUMN "correlativoUsado" INTEGER;
ALTER TABLE "invoice_documents" ADD COLUMN "documentSeriesId" TEXT;

-- Step 2: Update existing rows with placeholder data
-- Get the first branch ID for placeholder (you may need to adjust this)
UPDATE "Invoice" 
SET "branchId" = (SELECT id FROM "branches" LIMIT 1)
WHERE "branchId" IS NULL;

UPDATE "Invoice" 
SET "customer" = '{}'::jsonb
WHERE "customer" IS NULL;

UPDATE "Invoice" 
SET "sale" = '{}'::jsonb
WHERE "sale" IS NULL;

UPDATE "invoice_documents" 
SET "correlativoUsado" = 0
WHERE "correlativoUsado" IS NULL;

-- Step 3: Make columns NOT NULL (except for nullable ones)
ALTER TABLE "Invoice" ALTER COLUMN "branchId" SET NOT NULL;
ALTER TABLE "Invoice" ALTER COLUMN "customer" SET NOT NULL;
ALTER TABLE "Invoice" ALTER COLUMN "sale" SET NOT NULL;
ALTER TABLE "invoice_documents" ALTER COLUMN "correlativoUsado" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "Invoice" ADD CONSTRAINT "Invoice_branchId_fkey" FOREIGN KEY ("branchId") REFERENCES "branches"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "invoice_documents" ADD CONSTRAINT "invoice_documents_documentSeriesId_fkey" FOREIGN KEY ("documentSeriesId") REFERENCES "document_series"("id") ON DELETE SET NULL ON UPDATE CASCADE;
