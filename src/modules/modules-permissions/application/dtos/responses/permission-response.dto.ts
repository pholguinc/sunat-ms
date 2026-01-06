import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class ModulesPermissionsResponseDto {

  @ApiProperty({
    description: 'Mensaje de la respuesta',
    example: 'Módulo creado correctamente',
  })
  @IsString()
  @IsNotEmpty()
  message: string;

  constructor(message: string) {
    this.message = message;
  }
}
