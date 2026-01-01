import { IsNotEmpty, IsString } from "class-validator";

export class SeriesResponseDto {
  @IsString()
  @IsNotEmpty()
  message: string;

  constructor(message: string) {
    this.message = message;
  }
}