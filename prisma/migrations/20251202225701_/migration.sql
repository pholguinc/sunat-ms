/*
  Warnings:

  - You are about to drop the `demos` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `detalles` to the `invoice_documents` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "invoice_documents" ADD COLUMN     "detalles" JSONB NOT NULL;

-- DropTable
DROP TABLE "public"."demos";
