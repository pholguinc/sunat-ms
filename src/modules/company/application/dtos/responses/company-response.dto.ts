import { IsBoolean, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CompanyResponseDto {
  @ApiProperty({ example: true, description: 'Estado de la operación' })
  @IsBoolean()
  status: boolean;

  @ApiProperty({ example: 'Operación exitosa', description: 'Mensaje de respuesta' })
  @IsString()
  @IsNotEmpty()
  message: string;

  constructor(status: boolean, message: string) {
    this.status = status;
    this.message = message;
  }
}

