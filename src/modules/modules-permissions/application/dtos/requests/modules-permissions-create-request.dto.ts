import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsString } from 'class-validator';

export class CreateModulesPermissionsRequestDto {
  @ApiProperty({
    description: 'Nombre del módulo',
    example: 'Gestión de usuarios',
  })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({
    description: 'Estado del módulo',
    example: true,
  })
  @IsBoolean()
  isActive: boolean;
}
