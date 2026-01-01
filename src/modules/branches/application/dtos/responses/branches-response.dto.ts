import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class BranchesResponseDto {
  @ApiProperty({ example: 'Sucursal creada correctamente', description: 'Mensaje de confirmación' })
  @IsString()
  @IsNotEmpty()
  message: string;

  constructor(message: string) {
    this.message = message;
  }
}