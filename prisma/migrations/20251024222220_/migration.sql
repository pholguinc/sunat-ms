-- CreateEnum
CREATE TYPE "TipoComprobante" AS ENUM ('FACTURA', 'BOLETA', 'NOTA_CREDITO', 'NOTA_DEBITO');

-- CreateEnum
CREATE TYPE "EstadoSunat" AS ENUM ('PENDIENTE', 'ENVIADO', 'ACEPTADO', 'RECHAZADO', 'ERROR');

-- CreateTable
CREATE TABLE "companies" (
    "id" TEXT NOT NULL,
    "businessName" TEXT NOT NULL,
    "documentNumber" TEXT NOT NULL,
    "tradeName" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "condition" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "ubigeo" TEXT NOT NULL,
    "province" TEXT NOT NULL,
    "district" TEXT NOT NULL,
    "department" TEXT NOT NULL,
    "streetType" TEXT NOT NULL,
    "streetName" TEXT NOT NULL,
    "zoneCode" TEXT NOT NULL,
    "zoneType" TEXT NOT NULL,
    "number" TEXT NOT NULL,
    "inside" TEXT NOT NULL,
    "lot" TEXT NOT NULL,
    "isRetentionAgent" BOOLEAN NOT NULL DEFAULT false,
    "isGoodTaxpayer" BOOLEAN NOT NULL DEFAULT false,
    "annexLocations" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "economicActivity" TEXT NOT NULL,
    "numberOfEmployees" TEXT NOT NULL,
    "billingType" TEXT NOT NULL,
    "accountingType" TEXT NOT NULL,
    "foreignTrade" TEXT NOT NULL,
    "vat" DECIMAL(10,2) NOT NULL,
    "exchangeRate" DECIMAL(10,4) NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "certificatePath" TEXT NOT NULL,
    "certificatePassword" TEXT NOT NULL,
    "usu_secundario_produccion_user" TEXT NOT NULL,
    "usu_secundario_produccion_password" TEXT NOT NULL,
    "is_production" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "companies_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Invoice" (
    "id" TEXT NOT NULL,
    "companyId" TEXT,
    "tipoComprobante" "TipoComprobante" NOT NULL,
    "serie" TEXT NOT NULL,
    "correlativo" INTEGER NOT NULL,
    "xmlFirmadoPath" TEXT NOT NULL,
    "cdrPath" TEXT,
    "estadoEnvio" "EstadoSunat" NOT NULL,
    "mensajeSunat" TEXT,
    "fechaEnvio" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Invoice_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "companies_documentNumber_key" ON "companies"("documentNumber");

-- CreateIndex
CREATE UNIQUE INDEX "companies_tradeName_key" ON "companies"("tradeName");

-- CreateIndex
CREATE UNIQUE INDEX "users_username_key" ON "users"("username");

-- AddForeignKey
ALTER TABLE "Invoice" ADD CONSTRAINT "Invoice_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "companies"("id") ON DELETE SET NULL ON UPDATE CASCADE;
