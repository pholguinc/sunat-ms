import { IsNotEmpty, IsString } from "class-validator";

export class PermissionResponseDto {
  @IsString()
  @IsNotEmpty()
  message: string;

  constructor(message: string) {
    this.message = message;
  }
}
