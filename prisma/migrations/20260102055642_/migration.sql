/*
  Warnings:

  - A unique constraint covering the columns `[nombre]` on the table `voided_reasons` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "voided_reasons_nombre_key" ON "voided_reasons"("nombre");
