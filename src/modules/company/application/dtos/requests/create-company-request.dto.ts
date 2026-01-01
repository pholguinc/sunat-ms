import { Type } from 'class-transformer';
import { IsNotEmpty, IsString, IsBoolean, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCompanyRequestDto {
  @ApiProperty({ example: 'EMPRESA DEMO S.A.C.', description: 'Razón social de la empresa' })
  @IsString() @IsNotEmpty() razonSocial: string;

  @ApiProperty({ example: '20100000001', description: 'Número de RUC de la empresa' })
  @IsString() @IsNotEmpty() numeroDocumento: string;

  @ApiProperty({ example: 'MI EMPRESA', description: 'Nombre comercial' })
  @IsString() @IsNotEmpty() nombreComercial: string;

  @ApiProperty({ example: 'ACTIVO', description: 'Estado del contribuyente' })
  @IsString() @IsNotEmpty() estado: string;

  @ApiProperty({ example: 'HABIDO', description: 'Condición del contribuyente' })
  @IsString() @IsNotEmpty() condicion: string;

  @ApiProperty({ example: 'AV. EXAMPLE 123', description: 'Domicilio fiscal' })
  @IsString() @IsNotEmpty() domicilioFiscal: string;

  @ApiProperty({ example: '150101', description: 'Ubigeo' })
  @IsString() @IsNotEmpty() ubigeo: string;

  @ApiProperty({ example: 'LIMA', description: 'Provincia' })
  @IsString() @IsNotEmpty() provincia: string;

  @ApiProperty({ example: 'LIMA', description: 'Distrito' })
  @IsString() @IsNotEmpty() distrito: string;

  @ApiProperty({ example: 'LIMA', description: 'Departamento' })
  @IsString() @IsNotEmpty() departamento: string;

  @ApiProperty({ example: 'AV.', description: 'Tipo de vía' })
  @IsString() @IsNotEmpty() tipoVia: string;

  @ApiProperty({ example: 'EXAMPLE', description: 'Nombre de vía' })
  @IsString() @IsNotEmpty() nombreVia: string;

  @ApiProperty({ example: '0000', description: 'Código de zona' })
  @IsString() @IsNotEmpty() codigoZona: string;

  @ApiProperty({ example: 'URB.', description: 'Tipo de zona' })
  @IsString() @IsNotEmpty() tipoZona: string;

  @ApiProperty({ example: '-', description: 'Número interior' })
  @IsString() @IsNotEmpty() interior: string;

  @ApiProperty({ example: '-', description: 'Número de lote' })
  @IsString() @IsNotEmpty() lote: string;

  @ApiProperty({ example: false, description: 'Es agente de retención' })
  @IsBoolean() @Type(() => Boolean) esAgenteRetencion: boolean;

  @ApiProperty({ example: true, description: 'Es buen contribuyente' })
  @IsBoolean() @Type(() => Boolean) esBuenContribuyente: boolean;

  @ApiProperty({ example: '-', description: 'Locales anexos' })
  @IsString() @IsNotEmpty() localesAnexos: string;

  @ApiProperty({ example: 'PERSONA JURIDICA', description: 'Tipo de contribuyente' })
  @IsString() @IsNotEmpty() tipoContribuyente: string;

  @ApiProperty({ example: 'VENTA AL POR MAYOR', description: 'Actividad económica principal' })
  @IsString() @IsNotEmpty() actividadEconomica: string;

  @ApiProperty({ example: '10', description: 'Número de empleados' })
  @IsString() @IsNotEmpty() numeroEmpleados: string;

  @ApiProperty({ example: 'ELECTRONICA', description: 'Tipo de facturación' })
  @IsString() @IsNotEmpty() tipoFacturacion: string;

  @ApiProperty({ example: 'COMPUTARIZADA', description: 'Tipo de contabilidad' })
  @IsString() @IsNotEmpty() tipoContabilidad: string;

  @ApiProperty({ example: 'SIN ACTIVIDAD', description: 'Comercio exterior' })
  @IsString() @IsNotEmpty() comercioExterior: string;

  @ApiProperty({ example: 18, description: 'Porcentaje de IGV' })
  @IsNumber() @Type(() => Number) igv: number;

  @ApiProperty({ example: 3.8, description: 'Tipo de cambio referencial' })
  @IsNumber() @Type(() => Number) tipoCambio: number;

  @ApiProperty({ example: 'contacto@empresa.com', description: 'Correo electrónico' })
  @IsString() @IsNotEmpty() correo: string;

  @ApiProperty({ example: '999999999', description: 'Teléfono de contacto' })
  @IsString() @IsNotEmpty() telefono: string;

  @ApiProperty({ example: 'password123', description: 'Clave del certificado digital' })
  @IsString() @IsNotEmpty() claveCertificado: string;

  @ApiProperty({ example: 'MODDATOS', description: 'Usuario secundario SOL (Producción)' })
  @IsString() @IsNotEmpty() usuarioSecundarioProduccion: string;

  @ApiProperty({ example: 'moddatos', description: 'Clave usuario secundario SOL (Producción)' })
  @IsString() @IsNotEmpty() claveUsuarioSecundarioProduccion: string;

  @ApiProperty({ example: true, description: 'Indicador de producción' })
  @IsBoolean() @Type(() => Boolean) esProduccion: boolean;
}

