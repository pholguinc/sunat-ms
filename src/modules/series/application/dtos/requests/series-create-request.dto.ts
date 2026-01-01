import { IsNotEmpty, IsNumber, IsString, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class SeriesCreateRequestDto {
  @ApiProperty({ description: 'ID de la sucursal (UUID)', example: 'b0161136-f19b-441e-934f-b115c0b36964' })
  @IsNotEmpty()
  @IsUUID()
  branchId: string;

  @ApiProperty({ description: 'ID del tipo de comprobante (UUID)', example: '46d0ad1b-f635-4163-bead-7c8daa00ecfb' })
  @IsNotEmpty()
  @IsString()
  receiptTypeId: string;

  @ApiProperty({ description: 'Serie del documento (alphanumérico, 4 caracteres)', example: 'F001' })
  @IsNotEmpty()
  @IsString()
  serie: string;

  @ApiProperty({ description: 'Número correlativo inicial', example: 1 })
  @IsNotEmpty()
  @IsNumber()
  correlative: number;
}
