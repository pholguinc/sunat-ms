import { ApiProperty } from "@nestjs/swagger";
import { VoidedReasonsAllResponseDto } from "./voided-reasons-all-response.dto";

export class VoidedReasonsPaginatedResponseDto {
    @ApiProperty({
        type: [VoidedReasonsAllResponseDto],
        description: 'Lista de motivos de anulación',
    })
    items: VoidedReasonsAllResponseDto[];

    @ApiProperty({
        example: 1,
        description: 'Página actual de la paginación',
    })
    currentPage: number;

    @ApiProperty({
        example: 10,
        description: 'Número total de páginas disponibles',
    })
    totalPages: number;

    @ApiProperty({
        example: 100,
        description: 'Número total de registros encontrados',
    })
    totalItems: number;
}