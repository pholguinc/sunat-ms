import { ApiProperty } from "@nestjs/swagger";
import { CompanyAllResponseDto } from "./company-all-response.dto";


export class CompanyPaginatedResponseDto {
  @ApiProperty({ type: [CompanyAllResponseDto] })
  items: CompanyAllResponseDto[];

  @ApiProperty({ example: 1 })
  currentPage: number;

  @ApiProperty({ example: 10 })
  totalPages: number;

  @ApiProperty({ example: 100 })
  totalItems: number;
}
