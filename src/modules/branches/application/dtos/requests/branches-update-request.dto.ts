import { IsBoolean, IsNotEmpty, IsString } from 'class-validator';

export class BranchesUpdateRequestDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  address: string;

  @IsNotEmpty()
  @IsString()
  phone: string;

  @IsNotEmpty()
  @IsString()
  email: string;

  @IsBoolean()
  isActive: boolean;
}
