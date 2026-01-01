import { JsonValue } from "@prisma/client/runtime/library";

export class InvoiceDocumentEntity {
  constructor(
    public readonly id: string,
    public readonly invoiceId: string,
    public readonly receiptTypeId: string,

    public readonly xml: string,
    public readonly cdr: string,
  ) { }
}
