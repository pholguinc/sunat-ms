import { IsNotEmpty, IsOptional, IsString } from "class-validator";
import { ApiProperty } from '@nestjs/swagger';

export class UpdateCompanyRequestDto {
  @ApiProperty({ example: '20100000001', description: 'Número de RUC de la empresa' })
  @IsString()
  @IsNotEmpty()
  ruc: string;

  @ApiProperty({ example: 'EMPRESA MODIFY S.A.C.', description: 'Razón social' })
  @IsString()
  @IsNotEmpty()
  razonSocial: string;

  @ApiProperty({ example: 'MI EMPRESA MODIFICADA', description: 'Nombre comercial', required: false })
  @IsString()
  @IsOptional()
  nombreComercial?: string;

  @ApiProperty({ example: 'AV. NUEVA 456', description: 'Dirección fiscal', required: false })
  @IsString()
  @IsOptional()
  direccion?: string;

  @ApiProperty({ example: '150102', description: 'Ubigeo', required: false })
  @IsString()
  @IsOptional()
  ubigeo?: string;

  @ApiProperty({ example: 'BASE64_CONTENT...', description: 'Contenido del certificado digital (Base64)', required: false })
  @IsString()
  @IsOptional()
  certificado?: string;

  @ApiProperty({ example: 'password123', description: 'Contraseña del certificado', required: false })
  @IsString()
  @IsOptional()
  claveCertificado?: string;

  @ApiProperty({ example: 'MODDATOS', description: 'Usuario SOL' })
  @IsString()
  @IsNotEmpty()
  usuarioSol: string;

  @ApiProperty({ example: 'moddatos', description: 'Clave SOL' })
  @IsString()
  @IsNotEmpty()
  claveSol: string;

  @ApiProperty({ example: 'nuevo@empresa.com', description: 'Correo de contacto', required: false })
  @IsString()
  @IsOptional()
  email?: string;

  @ApiProperty({ example: '987654321', description: 'Teléfono de contacto', required: false })
  @IsString()
  @IsOptional()
  telefono?: string;
}

