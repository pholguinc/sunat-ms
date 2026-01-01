import { Type } from "class-transformer";
import { IsArray, IsNotEmpty, IsOptional, IsString, ValidateNested } from "class-validator";
import { CustomerRequestDto } from "./customer-request.dto";
import { SaleRequestDto } from "./sale-request.dto";
import { InvoiceItemRequestDto } from "./invoice-item-request.dto";
import { InvoicePaymentTermRequestDto } from "./invoice-payment-term.request.dto";

export class BillCreateRequestDto {
    @IsNotEmpty()
    @IsString()
    companyId: string;

    @IsNotEmpty()
    @IsString()
    branchId: string;

    @IsNotEmpty()
    @IsString()
    receiptTypeId: string;

    @IsNotEmpty()
    @IsString()
    paymentTerm: string; // Contado, Credito

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => InvoicePaymentTermRequestDto)
    paymentTermsFees?: InvoicePaymentTermRequestDto[];

    @IsOptional()
    @IsString()
    operationType?: string;

    @ValidateNested()
    @Type(() => CustomerRequestDto)
    customer: CustomerRequestDto;

    @ValidateNested()
    @Type(() => SaleRequestDto)
    sale: SaleRequestDto;

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => InvoiceItemRequestDto)
    items: InvoiceItemRequestDto[];
}