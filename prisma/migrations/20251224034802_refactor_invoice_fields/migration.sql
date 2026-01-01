-- Rename Enums
ALTER TYPE "EstadoSunat" RENAME TO "SunatStatus";
ALTER TYPE "TipoComprobante" RENAME TO "DocumentType";

-- Rename Columns in Invoice
ALTER TABLE "Invoice" RENAME COLUMN "estadoEnvio" TO "sunatStatus";
ALTER TABLE "Invoice" RENAME COLUMN "fechaEnvio" TO "sunatDateSend";
ALTER TABLE "Invoice" RENAME COLUMN "mensajeSunat" TO "sunatMessage";

-- Rename Columns in document_series
ALTER TABLE "document_series" RENAME COLUMN "correlativo" TO "correlative";

-- Rename Columns in invoice_documents
ALTER TABLE "invoice_documents" RENAME COLUMN "correlativoUsado" TO "correlativeUsed";
ALTER TABLE "invoice_documents" RENAME COLUMN "detalles" TO "details";
