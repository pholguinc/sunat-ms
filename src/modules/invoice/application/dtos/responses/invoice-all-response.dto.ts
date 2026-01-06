import { IsBoolean, IsNotEmpty, IsNumber, IsString, IsUUID } from "class-validator";
import { ApiProperty } from '@nestjs/swagger';

export class InvoiceAllResponseDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000', description: 'ID único de la empresa' })
  @IsUUID()
  id: string;

  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000', description: 'ID único de la factura' })
  @IsUUID()
  invoiceId: string;

  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000', description: 'ID único del tipo de documento' })
  @IsUUID()
  receiptTypeId: string;

  @ApiProperty({ description: 'ID único del xml' })
  @IsString()
  xml: string;

  @ApiProperty({ description: 'ID único del cdr' })
  @IsString()
  cdr: string;

}