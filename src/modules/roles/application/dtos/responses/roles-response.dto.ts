import { IsNotEmpty, IsString } from 'class-validator';

export class RolesResponseDto {
  
  @IsString()
  @IsNotEmpty()
  message: string;

  constructor(message: string) {
    this.message = message;
  }
}
