import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class InvoiceItemRequestDto {
  @ApiProperty({ description: 'Nombre o descripción del producto/servicio', example: 'SERVICIO DE CONSULTORIA' })
  @IsNotEmpty()
  @IsString()
  producto: string;

  @ApiProperty({ description: 'Cantidad', example: '1' })
  @IsNotEmpty()
  @IsString()
  cantidad: string;

  @ApiProperty({ description: 'Precio unitario (incluye IGV si aplica)', example: '118.00' })
  @IsNotEmpty()
  @IsString()
  mtoPrecioUnitario: string;

  @ApiProperty({ description: 'Código del producto (interno o SUNAT)', example: 'P001', required: false })
  @IsString()
  @IsOptional()
  codigo_producto?: string;

  @ApiProperty({ description: 'Tipo de afectación al IGV (10: Gravado, 20: Exonerado, 30: Inafecto)', example: '10' })
  @IsNotEmpty()
  @IsString()
  tipo_afectacion_igv: string; // 10: Gravado, 20: Exonerado, 30: Inafecto

  @ApiProperty({ description: 'Porcentaje o monto de IGV aplicable (normalmente 18)', example: 18 })
  @IsNotEmpty()
  @IsNumber()
  mtoIgv: number; // Monto IGV del item

  // Campos opcionales adicionales del controlador
  @ApiProperty({ description: 'Descripción adicional del item', required: false })
  @IsOptional()
  @IsString()
  descripcion?: string;

  @ApiProperty({ description: 'Unidad de medida (NIU, ZZ, etc.)', example: 'NIU', required: false })
  @IsOptional()
  @IsString()
  unidad?: string;

  @ApiProperty({ description: 'Subtotal calculado', required: false })
  @IsOptional()
  subtotal?: number;

  @ApiProperty({ description: 'Total calculado', required: false })
  @IsOptional()
  total?: number;

  @ApiProperty({ description: 'Descuento aplicado', required: false })
  @IsOptional()
  descuento?: number;
}
