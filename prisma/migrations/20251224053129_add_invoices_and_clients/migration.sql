/*
  Warnings:

  - You are about to drop the `Invoice` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."Invoice" DROP CONSTRAINT "Invoice_branchId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Invoice" DROP CONSTRAINT "Invoice_companyId_fkey";

-- DropForeignKey
ALTER TABLE "public"."invoice_documents" DROP CONSTRAINT "invoice_documents_invoiceId_fkey";

-- DropForeignKey
ALTER TABLE "public"."invoice_fees" DROP CONSTRAINT "invoice_fees_invoiceId_fkey";

-- DropTable
DROP TABLE "public"."Invoice";

-- CreateTable
CREATE TABLE "clients" (
    "id" TEXT NOT NULL,
    "tipoDoc" TEXT NOT NULL,
    "numDoc" TEXT NOT NULL,
    "rznSocial" TEXT NOT NULL,
    "address" TEXT,
    "email" TEXT,
    "telephone" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "clients_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "invoices" (
    "id" TEXT NOT NULL,
    "companyId" TEXT NOT NULL,
    "branchId" TEXT NOT NULL,
    "clientId" TEXT NOT NULL,
    "tipoDocumento" TEXT NOT NULL DEFAULT '01',
    "serie" TEXT NOT NULL,
    "correlativo" TEXT NOT NULL,
    "numeroCompleto" TEXT NOT NULL,
    "fechaEmision" DATE NOT NULL,
    "fechaVencimiento" DATE,
    "ublVersion" TEXT NOT NULL DEFAULT '2.1',
    "tipoOperacion" TEXT NOT NULL DEFAULT '0101',
    "moneda" TEXT NOT NULL DEFAULT 'PEN',
    "formaPagoTipo" TEXT NOT NULL DEFAULT 'Contado',
    "formaPagoCuotas" JSONB,
    "valorVenta" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "mtoOperGravadas" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "mtoOperExoneradas" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "mtoOperInafectas" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "mtoOperExportacion" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "mtoOperGratuitas" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "mtoIgvGratuitas" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "mtoIgv" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "mtoIsc" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "mtoIcbper" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "mtoOtrosTributos" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "mtoDetraccion" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "mtoPercepcion" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "mtoRetencion" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "totalImpuestos" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "subTotal" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "mtoImpVenta" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "mtoAnticipos" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "detalles" JSONB NOT NULL,
    "leyendas" JSONB,
    "guias" JSONB,
    "documentosRelacionados" JSONB,
    "detraccion" JSONB,
    "percepcion" JSONB,
    "retencion" JSONB,
    "datosAdicionales" JSONB,
    "xmlPath" TEXT,
    "cdrPath" TEXT,
    "pdfPath" TEXT,
    "estadoSunat" TEXT NOT NULL DEFAULT 'PENDIENTE',
    "respuestaSunat" TEXT,
    "codigoHash" TEXT,
    "usuarioCreacion" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "invoices_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "clients_numDoc_key" ON "clients"("numDoc");

-- CreateIndex
CREATE INDEX "invoices_companyId_branchId_idx" ON "invoices"("companyId", "branchId");

-- CreateIndex
CREATE INDEX "invoices_fechaEmision_idx" ON "invoices"("fechaEmision");

-- CreateIndex
CREATE INDEX "invoices_estadoSunat_idx" ON "invoices"("estadoSunat");

-- CreateIndex
CREATE UNIQUE INDEX "invoices_companyId_serie_correlativo_key" ON "invoices"("companyId", "serie", "correlativo");

-- AddForeignKey
ALTER TABLE "invoices" ADD CONSTRAINT "invoices_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "companies"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "invoices" ADD CONSTRAINT "invoices_branchId_fkey" FOREIGN KEY ("branchId") REFERENCES "branches"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "invoices" ADD CONSTRAINT "invoices_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "clients"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "invoice_documents" ADD CONSTRAINT "invoice_documents_invoiceId_fkey" FOREIGN KEY ("invoiceId") REFERENCES "invoices"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "invoice_fees" ADD CONSTRAINT "invoice_fees_invoiceId_fkey" FOREIGN KEY ("invoiceId") REFERENCES "invoices"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
