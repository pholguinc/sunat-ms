import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsBoolean, IsArray } from 'class-validator';

export class CreateRoleRequestDto {

  @ApiProperty({ example: 'Admin', description: 'The name of the role' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({ example: 'Administrator role with full permissions', description: 'The description of the role' })
  @IsOptional()
  @IsString()
  description: string;

  @ApiProperty({ example: true, description: 'Is the role active?' })
  @IsOptional()
  @IsBoolean()
  isActive: boolean;

  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000', description: 'The ID of the branch' })
  @IsNotEmpty()
  @IsString()
  branchId: string;

  @ApiProperty({ example: ['550e8400-e29b-41d4-a716-446655440000', '660e8400-e29b-41d4-a716-446655440000'], description: 'Array of permission IDs assigned to the role' })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  permissions: string[];
}
