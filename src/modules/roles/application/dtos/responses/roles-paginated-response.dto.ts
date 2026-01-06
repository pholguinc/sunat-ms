import { ApiProperty } from '@nestjs/swagger';
import { RolesAllResponseDto } from './roles-all-response.dto';

export class RolesPaginatedResponseDto {
  @ApiProperty({ type: [RolesAllResponseDto] })
  items: RolesAllResponseDto[];

  @ApiProperty({ example: 1 })
  currentPage: number;

  @ApiProperty({ example: 10 })
  totalPages: number;

  @ApiProperty({ example: 100 })
  totalItems: number;
}
