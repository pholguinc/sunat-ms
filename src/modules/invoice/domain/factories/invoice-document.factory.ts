import { InvoiceDocumentEntity } from "../entities/invoice-document.entity";

export class InvoiceDocumentFactory {
    static createFromPrisma(data: any) {
        return new InvoiceDocumentEntity(
            data.id,
            data.invoiceId,
            data.receiptTypeId,
            data.xml,
            data.cdr,
        );
    }
}
