import { IsNotEmpty, IsOptional, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CustomerRequestDto {
  // Acepta ambos formatos: nuevo y legacy
  @ApiProperty({ description: 'Tipo de documento (1: DNI, 6: RUC)', example: '6', required: false })
  @IsOptional()
  @IsString()
  documentType?: string; // Nuevo formato

  @ApiProperty({ description: 'Legacy: Tipo de documento', required: false, deprecated: true })
  @IsOptional()
  @IsString()
  codigo_tipo_entidad?: string; // Formato legacy

  @ApiProperty({ description: 'Número de documento', example: '20123456789', required: false })
  @IsOptional()
  @IsString()
  documentNumber?: string; // Nuevo formato

  @ApiProperty({ description: 'Legacy: Número de documento', required: false, deprecated: true })
  @IsOptional()
  @IsString()
  numero_documento?: string; // Formato legacy

  @ApiProperty({ description: 'Razón Social o Nombre Completo', example: 'EMPRESA SAC', required: false })
  @IsOptional()
  @IsString()
  name?: string; // Nuevo formato

  @ApiProperty({ description: 'Legacy: Razón Social', required: false, deprecated: true })
  @IsOptional()
  @IsString()
  razon_social_nombres?: string; // Formato legacy

  @ApiProperty({ description: 'Dirección completa', example: 'Av. Principal 123', required: false })
  @IsOptional()
  @IsString()
  address?: string;

  @ApiProperty({ description: 'Legacy: Dirección', required: false, deprecated: true })
  @IsOptional()
  @IsString()
  cliente_direccion?: string; // Formato legacy

  @ApiProperty({ description: 'Correo electrónico', example: 'contacto@empresa.com', required: false })
  @IsOptional()
  @IsString()
  email?: string;

  @ApiProperty({ description: 'Ubigeo (6 dígitos)', example: '150101', required: false })
  @IsOptional()
  @IsString()
  ubigeo?: string;

  @ApiProperty({ description: 'Ciudad', required: false })
  @IsOptional()
  @IsString()
  ciudad?: string;

  @ApiProperty({ description: 'Provincia', required: false })
  @IsOptional()
  @IsString()
  provincia?: string;

  @ApiProperty({ description: 'Distrito', required: false })
  @IsOptional()
  @IsString()
  distrito?: string;

  @ApiProperty({ description: 'Dirección alfanumérica', required: false })
  @IsOptional()
  @IsString()
  direccion?: string;
}
