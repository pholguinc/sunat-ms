/*
  Warnings:

  - You are about to drop the column `cdrPath` on the `Invoice` table. All the data in the column will be lost.
  - You are about to drop the column `tipoComprobante` on the `Invoice` table. All the data in the column will be lost.
  - You are about to drop the column `xmlFirmadoPath` on the `Invoice` table. All the data in the column will be lost.
  - You are about to drop the column `accountingType` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `address` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `annexLocations` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `billingType` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `businessName` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `certificatePassword` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `certificatePath` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `condition` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `department` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `district` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `documentNumber` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `economicActivity` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `email` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `exchangeRate` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `foreignTrade` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `inside` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `isGoodTaxpayer` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `isRetentionAgent` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `is_production` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `lot` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `number` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `numberOfEmployees` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `phone` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `province` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `status` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `streetName` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `streetType` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `tradeName` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `type` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `usu_secundario_produccion_password` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `usu_secundario_produccion_user` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `vat` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `zoneCode` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `zoneType` on the `companies` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[numeroDocumento]` on the table `companies` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[nombreComercial]` on the table `companies` will be added. If there are existing duplicate values, this will fail.
  - Made the column `companyId` on table `Invoice` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `actividadEconomica` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `claveCertificado` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `claveUsuarioSecundarioProduccion` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `codigoZona` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `comercioExterior` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `condicion` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `correo` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `departamento` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `direccion` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `distrito` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `estado` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `igv` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `interior` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `localesAnexos` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `lote` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nombreComercial` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nombreVia` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `numeroDireccion` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `numeroDocumento` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `numeroEmpleados` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `provincia` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `razonSocial` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `rutaCertificado` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `telefono` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tipoCambio` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tipoContabilidad` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tipoContribuyente` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tipoFacturacion` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tipoVia` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tipoZona` to the `companies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `usuarioSecundarioProduccion` to the `companies` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."Invoice" DROP CONSTRAINT "Invoice_companyId_fkey";

-- DropIndex
DROP INDEX "public"."companies_documentNumber_key";

-- DropIndex
DROP INDEX "public"."companies_tradeName_key";

-- AlterTable
ALTER TABLE "Invoice" DROP COLUMN "cdrPath",
DROP COLUMN "tipoComprobante",
DROP COLUMN "xmlFirmadoPath",
ALTER COLUMN "companyId" SET NOT NULL;

-- AlterTable
ALTER TABLE "companies" DROP COLUMN "accountingType",
DROP COLUMN "address",
DROP COLUMN "annexLocations",
DROP COLUMN "billingType",
DROP COLUMN "businessName",
DROP COLUMN "certificatePassword",
DROP COLUMN "certificatePath",
DROP COLUMN "condition",
DROP COLUMN "createdAt",
DROP COLUMN "department",
DROP COLUMN "district",
DROP COLUMN "documentNumber",
DROP COLUMN "economicActivity",
DROP COLUMN "email",
DROP COLUMN "exchangeRate",
DROP COLUMN "foreignTrade",
DROP COLUMN "inside",
DROP COLUMN "isGoodTaxpayer",
DROP COLUMN "isRetentionAgent",
DROP COLUMN "is_production",
DROP COLUMN "lot",
DROP COLUMN "number",
DROP COLUMN "numberOfEmployees",
DROP COLUMN "phone",
DROP COLUMN "province",
DROP COLUMN "status",
DROP COLUMN "streetName",
DROP COLUMN "streetType",
DROP COLUMN "tradeName",
DROP COLUMN "type",
DROP COLUMN "updatedAt",
DROP COLUMN "usu_secundario_produccion_password",
DROP COLUMN "usu_secundario_produccion_user",
DROP COLUMN "vat",
DROP COLUMN "zoneCode",
DROP COLUMN "zoneType",
ADD COLUMN     "actividadEconomica" TEXT NOT NULL,
ADD COLUMN     "claveCertificado" TEXT NOT NULL,
ADD COLUMN     "claveUsuarioSecundarioProduccion" TEXT NOT NULL,
ADD COLUMN     "codigoZona" TEXT NOT NULL,
ADD COLUMN     "comercioExterior" TEXT NOT NULL,
ADD COLUMN     "condicion" TEXT NOT NULL,
ADD COLUMN     "correo" TEXT NOT NULL,
ADD COLUMN     "departamento" TEXT NOT NULL,
ADD COLUMN     "direccion" TEXT NOT NULL,
ADD COLUMN     "distrito" TEXT NOT NULL,
ADD COLUMN     "esAgenteRetencion" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "esBuenContribuyente" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "esProduccion" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "estado" TEXT NOT NULL,
ADD COLUMN     "fechaActualizacion" TIMESTAMP(3),
ADD COLUMN     "fechaCreacion" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "igv" DECIMAL(10,2) NOT NULL,
ADD COLUMN     "interior" TEXT NOT NULL,
ADD COLUMN     "localesAnexos" TEXT NOT NULL,
ADD COLUMN     "lote" TEXT NOT NULL,
ADD COLUMN     "nombreComercial" TEXT NOT NULL,
ADD COLUMN     "nombreVia" TEXT NOT NULL,
ADD COLUMN     "numeroDireccion" TEXT NOT NULL,
ADD COLUMN     "numeroDocumento" TEXT NOT NULL,
ADD COLUMN     "numeroEmpleados" TEXT NOT NULL,
ADD COLUMN     "provincia" TEXT NOT NULL,
ADD COLUMN     "razonSocial" TEXT NOT NULL,
ADD COLUMN     "rutaCertificado" TEXT NOT NULL,
ADD COLUMN     "telefono" TEXT NOT NULL,
ADD COLUMN     "tipoCambio" DECIMAL(10,4) NOT NULL,
ADD COLUMN     "tipoContabilidad" TEXT NOT NULL,
ADD COLUMN     "tipoContribuyente" TEXT NOT NULL,
ADD COLUMN     "tipoFacturacion" TEXT NOT NULL,
ADD COLUMN     "tipoVia" TEXT NOT NULL,
ADD COLUMN     "tipoZona" TEXT NOT NULL,
ADD COLUMN     "usuarioSecundarioProduccion" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "invoice_documents" (
    "id" TEXT NOT NULL,
    "invoiceId" TEXT NOT NULL,
    "tipoComprobante" TEXT NOT NULL,
    "xml" TEXT NOT NULL,
    "cdr" TEXT NOT NULL,

    CONSTRAINT "invoice_documents_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "companies_numeroDocumento_key" ON "companies"("numeroDocumento");

-- CreateIndex
CREATE UNIQUE INDEX "companies_nombreComercial_key" ON "companies"("nombreComercial");

-- AddForeignKey
ALTER TABLE "Invoice" ADD CONSTRAINT "Invoice_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "companies"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "invoice_documents" ADD CONSTRAINT "invoice_documents_invoiceId_fkey" FOREIGN KEY ("invoiceId") REFERENCES "Invoice"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
