import { ApiProperty } from '@nestjs/swagger';
import { ModulesPermissionsAllResponseDto } from './permission-all-response.dto';

export class ModulesPermissionsPaginatedResponseDto {
  @ApiProperty({ type: [ModulesPermissionsAllResponseDto] })
  items: ModulesPermissionsAllResponseDto[];

  @ApiProperty({ example: 1 })
  currentPage: number;

  @ApiProperty({ example: 10 })
  totalPages: number;

  @ApiProperty({ example: 100 })
  totalItems: number;
}
