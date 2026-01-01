/*
  Warnings:

  - You are about to drop the column `isMain` on the `branches` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "public"."branches_address_key";

-- DropIndex
DROP INDEX "public"."branches_email_key";

-- DropIndex
DROP INDEX "public"."branches_phone_key";

-- AlterTable
ALTER TABLE "branches" DROP COLUMN "isMain",
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT false;
