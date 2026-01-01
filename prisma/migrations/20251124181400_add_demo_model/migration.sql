-- CreateEnum
CREATE TYPE "CurrencyTypeEnum" AS ENUM ('PEN', 'USD');

-- CreateTable
CREATE TABLE "demos" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "demos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "type_affection" (
    "id" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "letter" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "type_affection_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "demos_name_key" ON "demos"("name");

-- CreateIndex
CREATE UNIQUE INDEX "type_affection_code_key" ON "type_affection"("code");
