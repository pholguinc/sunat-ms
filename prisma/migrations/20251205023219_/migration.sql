/*
  Warnings:

  - Added the required column `paymentTerm` to the `Invoice` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "PaymentTermEnum" AS ENUM ('Contado', 'Credito');

-- AlterTable
ALTER TABLE "Invoice" ADD COLUMN     "paymentTerm" "PaymentTermEnum" NOT NULL;
