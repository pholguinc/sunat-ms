import { IsBoolean, IsNotEmpty, IsNumber, IsString, IsUUID } from "class-validator";
import { ApiProperty } from '@nestjs/swagger';

export class CompanyAllResponseDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000', description: 'ID único de la empresa' })
  @IsUUID()
  id: string;

  @ApiProperty({ example: 'EMPRESA DEMO S.A.C.', description: 'Razón social' })
  @IsString() @IsNotEmpty() razonSocial: string;

  @ApiProperty({ example: '20100000001', description: 'RUC' })
  @IsString() @IsNotEmpty() numeroDocumento: string;

  @ApiProperty({ example: 'MI EMPRESA', description: 'Nombre comercial' })
  @IsString() @IsNotEmpty() nombreComercial: string;

  @ApiProperty({ example: 'ACTIVO', description: 'Estado' })
  @IsString() @IsNotEmpty() estado: string;

  @ApiProperty({ example: 'HABIDO', description: 'Condición' })
  @IsString() @IsNotEmpty() condicion: string;

  @ApiProperty({ example: 'AV. PRINCIPAL 123', description: 'Domicilio fiscal' })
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

  @ApiProperty({ example: 'PRINCIPAL', description: 'Nombre de vía' })
  @IsString() @IsNotEmpty() nombreVia: string;

  @ApiProperty({ example: '0000', description: 'Código de zona' })
  @IsString() @IsNotEmpty() codigoZona: string;

  @ApiProperty({ example: 'URB.', description: 'Tipo de zona' })
  @IsString() @IsNotEmpty() tipoZona: string;

  @ApiProperty({ example: '-', description: 'Interior' })
  @IsString() @IsNotEmpty() interior: string;

  @ApiProperty({ example: '-', description: 'Lote' })
  @IsString() @IsNotEmpty() lote: string;

  @ApiProperty({ example: false, description: 'Es agente de retención' })
  @IsBoolean() @IsNotEmpty() esAgenteRetencion: boolean;

  @ApiProperty({ example: true, description: 'Es buen contribuyente' })
  @IsBoolean() @IsNotEmpty() esBuenContribuyente: boolean;

  @ApiProperty({ example: '-', description: 'Locales anexos' })
  @IsString() @IsNotEmpty() localesAnexos: string;

  @ApiProperty({ example: 'PERSONA JURIDICA', description: 'Tipo de contribuyente' })
  @IsString() @IsNotEmpty() tipoContribuyente: string;

  @ApiProperty({ example: 'VENTA AL POR MAYOR', description: 'Actividad económica' })
  @IsString() @IsNotEmpty() actividadEconomica: string;

  @ApiProperty({ example: '10', description: 'Número de empleados' })
  @IsString() @IsNotEmpty() numeroEmpleados: string;

  @ApiProperty({ example: 'ELECTRONICA', description: 'Tipo de facturación' })
  @IsString() @IsNotEmpty() tipoFacturacion: string;

  @ApiProperty({ example: 'COMPUTARIZADA', description: 'Tipo de contabilidad' })
  @IsString() @IsNotEmpty() tipoContabilidad: string;

  @ApiProperty({ example: 'SIN ACTIVIDAD', description: 'Comercio exterior' })
  @IsString() @IsNotEmpty() comercioExterior: string;

  @ApiProperty({ example: 18, description: 'IGV' })
  @IsNumber() @IsNotEmpty() igv: number;

  @ApiProperty({ example: 3.8, description: 'Tipo de cambio' })
  @IsNumber() @IsNotEmpty() tipoCambio: number;

  @ApiProperty({ example: 'contacto@empresa.com', description: 'Correo' })
  @IsString() @IsNotEmpty() correo: string;

  @ApiProperty({ example: '999999999', description: 'Teléfono' })
  @IsString() @IsNotEmpty() telefono: string;

  @ApiProperty({ example: 'encoded_string', description: 'Certificado (Base64/Path)' })
  @IsString() @IsNotEmpty() rutaCertificado: string;

  @ApiProperty({ example: 'password123', description: 'Clave del certificado' })
  @IsString() @IsNotEmpty() claveCertificado: string;

  @ApiProperty({ example: 'MODDATOS', description: 'Usuario Secundario SOL' })
  @IsString() @IsNotEmpty() usuarioSecundarioProduccion: string;

  @ApiProperty({ example: 'moddatos', description: 'Clave Usuario Secundario SOL' })
  @IsString() @IsNotEmpty() claveUsuarioSecundarioProduccion: string;

  @ApiProperty({ example: true, description: 'Producción' })
  @IsBoolean() @IsNotEmpty() esProduccion: boolean;
}