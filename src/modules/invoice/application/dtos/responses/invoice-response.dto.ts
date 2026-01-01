export class InvoiceResponseDto {
  constructor(
    public readonly message: string,
    public readonly invoiceNumber?: string,
  ) {}
}
