import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsNotEmpty, IsString, IsUUID } from "class-validator";

export class BranchesCreateRequestDto {
  @ApiProperty({ example: 'Sede Principal', description: 'Nombre de la sucursal' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({ example: 'Av. Larco 123, Miraflores', description: 'Dirección física de la sucursal' })
  @IsNotEmpty()
  @IsString()
  address: string;

  @ApiProperty({ example: '+51 987654321', description: 'Teléfono de contacto' })
  @IsNotEmpty()
  @IsString()
  phone: string;

  @ApiProperty({ example: 'contacto@empresa.com', description: 'Correo electrónico de contacto' })
  @IsNotEmpty()
  @IsString()
  email: string;

  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000', description: 'ID de la empresa asociada' })
  @IsNotEmpty()
  @IsUUID()
  companyId: string;

  @ApiProperty({ example: true, description: 'Estado de la sucursal' })
  @IsBoolean()
  isActive: boolean;
}