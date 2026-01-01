import { InvoiceDataRequestDto } from "src/modules/invoice/application/dtos/requests/invoice-data-request.dto";
import { InvoiceDocumentRequestDto } from "src/modules/invoice/application/dtos/requests/invoice-document-request.dto";
import { InvoiceDocumentEntity } from "src/modules/invoice/domain/entities/invoice-document.entity";
import { InvoiceReceiptTypeEntity } from "src/modules/invoice/domain/entities/invoice-receipt-type.entity";
import { InvoiceEntity } from "src/modules/invoice/domain/entities/invoice.entity";
import { InvoiceDataForPdfDto } from "../../../application/dtos/responses/invoice-pdf-data.response.dto";

export abstract class InvoiceRepositoryPort {
  abstract getBranchWithCompany(
    branchId: string,
    companyId: string,
  ): Promise<any>;
  abstract updateDocumentSeries(
    seriesId: string,
    correlativo: number,
  ): Promise<any>;
  abstract saveInvoice(invoiceData: InvoiceDataRequestDto): Promise<InvoiceEntity>;
  abstract saveInvoiceDocument(data: InvoiceDocumentRequestDto): Promise<InvoiceDocumentEntity>;
  abstract updateInvoiceDocument(id: string, cdr: string, xml?: string): Promise<void>;
  abstract findInvoiceDocumentById(
    id: string,
  ): Promise<InvoiceDocumentEntity | null>;
  abstract findInvoiceDocumentByInvoiceId(
    invoiceId: string,
  ): Promise<InvoiceDocumentEntity | null>;

  abstract getInvoiceDataForSunat(documentId: string): Promise<any>;

  abstract findReceiptTypeByCode(code: string): Promise<InvoiceReceiptTypeEntity | null>;
  abstract findReceiptTypeById(id: string): Promise<InvoiceReceiptTypeEntity | null>;

  abstract updateInvoiceStatus(id: string, status: string, sunatMessage?: string): Promise<void>;

  abstract updateInvoiceDocumentCorrelativo(documentId: string, correlativo: number): Promise<void>;

  abstract findOrCreateClient(customer: {
    documentType: string;
    documentNumber: string;
    name: string;
    address?: string;
    email?: string;
    ubigeo?: string;
  }): Promise<{ id: string }>;

  abstract getInvoiceById(id: string): Promise<InvoiceDataForPdfDto | null>;

  abstract saveInvoiceFees(fees: Array<{
    invoiceId: string;
    number: string;
    amount: number;
    expirationDate: Date;
    status: string;
  }>): Promise<void>;
}
