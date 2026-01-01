import { IsNotEmpty, IsString } from 'class-validator';

export class AuthResponseDto {

  @IsString()
  @IsNotEmpty()
  message: string;

  constructor(message: string) {
    this.message = message;
  }
}
