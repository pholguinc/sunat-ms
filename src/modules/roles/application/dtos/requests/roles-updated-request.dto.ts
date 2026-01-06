import { IsOptional, IsString, IsBoolean, IsArray, IsNotEmpty } from 'class-validator';

export class UpdateRoleRequestDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description: string;

  @IsOptional()
  @IsBoolean()
  isActive: boolean;

  @IsNotEmpty()
  @IsString()
  branchId: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  permissions: string[];
}
