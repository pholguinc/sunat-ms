/*
  Warnings:

  - Added the required column `status` to the `invoice_fees` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "invoice_fees" ADD COLUMN     "status" TEXT NOT NULL;
