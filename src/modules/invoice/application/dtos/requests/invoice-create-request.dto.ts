import { Type } from "class-transformer";
import { IsArray, IsNotEmpty, IsOptional, IsString, ValidateNested } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";
import { InvoiceItemRequestDto } from "./invoice-item-request.dto";
import { CustomerRequestDto } from "./customer-request.dto";
import { SaleRequestDto } from "./sale-request.dto";
import { InvoicePaymentTermRequestDto } from "./invoice-payment-term.request.dto";

export class InvoiceCreateRequestDto {
  @ApiProperty({ description: 'ID de la compañía (UUID)', example: '324a764b-c756-4ed1-916c-4651d4a7e7af' })
  @IsNotEmpty()
  @IsString()
  companyId: string;

  @ApiProperty({ description: 'ID de la sucursal (UUID)', example: 'b0161136-f19b-441e-934f-b115c0b36964' })
  @IsNotEmpty()
  @IsString()
  branchId: string;

  @ApiProperty({ description: 'ID del tipo de comprobante (UUID)', example: '46d0ad1b-f635-4163-bead-7c8daa00ecfb' })
  @IsNotEmpty()
  @IsString()
  receiptTypeId: string;

  @ApiProperty({ description: 'Término de pago (Contado/Credito)', example: 'Contado' })
  @IsNotEmpty()
  @IsString()
  paymentTerm: string; // Contado, Credito

  @ApiProperty({ description: 'Cuotas de pago (Para crédito)', type: [InvoicePaymentTermRequestDto], required: false })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => InvoicePaymentTermRequestDto)
  paymentTermsFees?: InvoicePaymentTermRequestDto[];

  @ApiProperty({ description: 'Tipo de operación (SUNAT)', example: '0101', required: false, default: '0101' })
  @IsOptional()
  @IsString()
  operationType?: string; // 0101 para operación onerosa

  @ApiProperty({ description: 'Fecha de emisión del documento', required: false })
  @IsOptional()
  fechaEmision?: Date; // Fecha de emisión del documento

  @ApiProperty({ description: 'Datos del cliente', type: CustomerRequestDto })
  @ValidateNested()
  @Type(() => CustomerRequestDto)
  customer: CustomerRequestDto;

  @ApiProperty({ description: 'Datos de la venta (totales, moneda)', type: SaleRequestDto })
  @ValidateNested()
  @Type(() => SaleRequestDto)
  sale: SaleRequestDto;

  @ApiProperty({ description: 'Lista de items del documento', type: [InvoiceItemRequestDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => InvoiceItemRequestDto)
  items: InvoiceItemRequestDto[];
}
