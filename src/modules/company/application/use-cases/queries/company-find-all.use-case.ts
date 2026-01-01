import { Injectable } from '@nestjs/common';
import { CompanyFindAllService } from '../../../domain/services/queries/company-find-all.service';
import { CompanyPaginatedResponseDto } from '../../dtos/responses/company-paginated-response.dto';
import { CompanyAllResponseDto } from '../../dtos/responses/company-all-response.dto';

@Injectable()
export class CompanyFindAllUseCase {
    constructor(private readonly service: CompanyFindAllService) { }

    async execute(page: string, limit: string, search: string | null): Promise<CompanyPaginatedResponseDto> {
        const result = await this.service.execute(Number(page), Number(limit), search);

        // Map Entity to DTO
        // Note: The Repository/Service result `CompanyPaginatedResult` has `items: CompanyEntity[]`.
        return {
            items: result.items.map(c => ({
                id: c.id,
                razonSocial: c.razonSocial,
                numeroDocumento: c.numeroDocumento,
                domicilioFiscal: c.domicilioFiscal,
                ubigeo: c.ubigeo,
            }) as CompanyAllResponseDto),
            currentPage: result.currentPage,
            totalPages: result.totalPages,
            totalItems: result.totalItems,
        };
    }
}
