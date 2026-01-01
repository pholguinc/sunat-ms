/*
  Warnings:

  - You are about to drop the `InvoiceFees` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."InvoiceFees" DROP CONSTRAINT "InvoiceFees_invoiceId_fkey";

-- DropTable
DROP TABLE "public"."InvoiceFees";

-- CreateTable
CREATE TABLE "invoice_fees" (
    "id" TEXT NOT NULL,
    "invoiceId" TEXT NOT NULL,
    "number" TEXT NOT NULL,
    "amount" DECIMAL(15,2) NOT NULL,
    "expirationDate" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "invoice_fees_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "invoice_fees" ADD CONSTRAINT "invoice_fees_invoiceId_fkey" FOREIGN KEY ("invoiceId") REFERENCES "Invoice"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
