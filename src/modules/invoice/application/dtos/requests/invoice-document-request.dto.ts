import { IsNotEmpty, IsNumber, IsOptional, IsUUID } from "class-validator";

export class InvoiceDocumentRequestDto {
    @IsNotEmpty()
    @IsUUID()
    invoiceId: string;
    @IsNotEmpty()
    receiptTypeId: string;
    @IsOptional()
    @IsUUID()
    documentSeriesId?: string;


    @IsOptional()
    xml: string;
    @IsOptional()
    cdr: string;
}