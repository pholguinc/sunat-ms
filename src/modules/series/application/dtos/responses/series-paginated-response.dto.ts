import { ApiProperty } from '@nestjs/swagger';
import { SeriesAllResponseDto } from './series-all-response.dto';

export class SeriesPaginatedResponseDto {
  @ApiProperty({ type: [SeriesAllResponseDto] })
  items: SeriesAllResponseDto[];

  @ApiProperty({ example: 1 })
  currentPage: number;

  @ApiProperty({ example: 10 })
  totalPages: number;

  @ApiProperty({ example: 100 })
  totalItems: number;
}
