import { ApiProperty } from '@nestjs/swagger';
import {
  IsOptional,
  IsString,
  IsBoolean,
  IsArray,
  IsNotEmpty,
  IsUUID,
} from 'class-validator';

export class UpdatePermissionRequestDto {
  @ApiProperty({
    example: 'Create Permission',
    description: 'The name of the permission',
  })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({
    example: 'create_permission',
    description: 'The slug of the permission',
  })
  @IsNotEmpty()
  @IsString()
  slug: string;

  @ApiProperty({
    example: '550e8400-e29b-41d4-a716-446655440000',
    description: 'The ID of the module',
  })
  @IsNotEmpty()
  @IsUUID()
  moduleId: string;

  @IsOptional()
  @ApiProperty({
    example: true,
    description: 'Indicates if the permission is active',
    required: false,
  })
  @IsBoolean()
  isActive?: boolean;
}
