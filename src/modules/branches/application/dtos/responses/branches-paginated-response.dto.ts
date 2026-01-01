import { ApiProperty } from '@nestjs/swagger';
import { BranchesAllResponse } from './branches-all-response.dto';

export class BranchesPaginatedResponseDto {
  @ApiProperty({ type: [BranchesAllResponse] })
  items: BranchesAllResponse[];

  @ApiProperty({ example: 1 })
  currentPage: number;

  @ApiProperty({ example: 10 })
  totalPages: number;

  @ApiProperty({ example: 100 })
  totalItems: number;
}
