-- CreateEnum
CREATE TYPE "DocumentTypeEnum" AS ENUM ('FACTURA', 'BOLETA', 'GUIA_REMISION', 'NOTA_CREDITO', 'NOTA_DEBITO');

-- CreateTable
CREATE TABLE "document_series" (
    "id" TEXT NOT NULL,
    "branchId" TEXT NOT NULL,
    "documentType" "DocumentTypeEnum" NOT NULL,
    "serie" TEXT NOT NULL,
    "correlativo" INTEGER NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "document_series_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "document_series_branchId_documentType_serie_key" ON "document_series"("branchId", "documentType", "serie");

-- AddForeignKey
ALTER TABLE "document_series" ADD CONSTRAINT "document_series_branchId_fkey" FOREIGN KEY ("branchId") REFERENCES "branches"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
