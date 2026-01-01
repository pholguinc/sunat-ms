import { IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { Type } from "class-transformer";

export class InvoicePaymentTermRequestDto {

    @IsOptional()
    @IsString()
    moneda?: string;

    @IsOptional()
    @IsNumber()
    monto?: number;

    @IsOptional()
    @Type(() => Date)
    fechaPago?: Date;
}
