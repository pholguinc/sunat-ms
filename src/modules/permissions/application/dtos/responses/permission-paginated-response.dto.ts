import { ApiProperty } from '@nestjs/swagger';
import { PermissionAllResponseDto } from './permission-all-response.dto';

export class PermissionPaginatedResponseDto {
  @ApiProperty({ type: [PermissionAllResponseDto] })
  items: PermissionAllResponseDto[];

  @ApiProperty({ example: 1 })
  currentPage: number;

  @ApiProperty({ example: 10 })
  totalPages: number;

  @ApiProperty({ example: 100 })
  totalItems: number;
}
