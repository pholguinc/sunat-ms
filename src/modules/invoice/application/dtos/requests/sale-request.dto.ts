import { IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class SaleRequestDto {
  // Nuevo formato
  @ApiProperty({ description: 'Moneda del documento', example: 'PEN', required: false, default: 'PEN' })
  @IsOptional()
  @IsString()
  currency?: string;

  @ApiProperty({ description: 'Subtotal (sin impuestos)', example: 100.00, required: false })
  @IsOptional()
  @IsNumber()
  subtotal?: number;

  @ApiProperty({ description: 'Monto total del IGV', example: 18.00, required: false })
  @IsOptional()
  valor_igv?: number | string;

  @ApiProperty({ description: 'Total IGV (alias)', required: false })
  @IsOptional()
  total_igv?: number | string;

  @ApiProperty({ description: 'Monto total del documento (incluye impuestos)', example: 118.00, required: false })
  @IsOptional()
  @IsNumber()
  total?: number;

  @ApiProperty({ description: 'Total Descuentos', required: false })
  @IsOptional()
  total_descuento?: number | string;

  @ApiProperty({ description: 'Total Operaciones Gravadas', required: false })
  @IsOptional()
  total_gravada?: number | string;

  @ApiProperty({ description: 'Total Operaciones Exoneradas', required: false })
  @IsOptional()
  total_exonerada?: number | string;

  @ApiProperty({ description: 'Total Operaciones Inafectas', required: false })
  @IsOptional()
  total_inafecta?: number | string;

  @ApiProperty({ description: 'Total Operaciones Gratuitas', required: false })
  @IsOptional()
  total_gratuita?: number | string;

  // Formato legacy
  @ApiProperty({ description: 'Legacy: Fecha Emisión', required: false, deprecated: true })
  @IsOptional()
  @IsString()
  fecha_emision?: string;

  @ApiProperty({ description: 'Legacy: Hora Emisión', required: false, deprecated: true })
  @IsOptional()
  @IsString()
  hora_emision?: string;

  @ApiProperty({ description: 'Legacy: Fecha Vencimiento', required: false, deprecated: true })
  @IsOptional()
  @IsString()
  fecha_vencimiento?: string;

  @ApiProperty({ description: 'Legacy: ID Moneda', required: false, deprecated: true })
  @IsOptional()
  @IsString()
  moneda_id?: string;

  @ApiProperty({ description: 'Legacy: ID Forma Pago', required: false, deprecated: true })
  @IsOptional()
  @IsString()
  forma_pago_id?: string;

  @ApiProperty({ description: 'Legacy: Código Documento', required: false, deprecated: true })
  @IsOptional()
  @IsString()
  codigo_documento?: string;

  @ApiProperty({ description: 'Nota o Glosa', required: false })
  @IsOptional()
  @IsString()
  nota?: string;
}
