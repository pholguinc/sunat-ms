import { Injectable } from '@nestjs/common';
import { ISeriesFindAll } from '../../interfaces/series-find-all.interface';
import { SeriesRepositoryPort } from 'src/modules/series/infrastructure/adapters/ports/series-repository.port';
import { BadRequestException } from '@nestjs/common';
import { SeriesPaginatedRequestDto } from 'src/modules/series/application/dtos/requests/series-paginated-request.dto';
import { SeriesPaginatedResponseDto } from 'src/modules/series/application/dtos/responses/series-paginated-response.dto';
import { SeriesAllResponseDto } from 'src/modules/series/application/dtos/responses/series-all-response.dto';

@Injectable()
export class SeriesFindAllService {
    constructor(private readonly repository: SeriesRepositoryPort) { }

    async execute(
        request: SeriesPaginatedRequestDto
    ): Promise<SeriesPaginatedResponseDto> {
        console.log('Service Request:', request);
        const skip = (request.page - 1) * request.limit;

        const [roles, totalItems] = await this.repository.findAll({
            skip,
            take: request.limit,
            search: request.search,
            receiptTypeId: request.receiptTypeId,
            branchId: request.branchId,
            isActive: request.isActive === 'true' ? true : (request.isActive === 'false' ? false : undefined),
            companyId: request.company,
        });

        const totalPages = Math.ceil(totalItems / request.limit);

        const items: SeriesAllResponseDto[] = roles.map((role) => ({
            id: role.id,
            serie: role.serie,
            correlative: role.correlative,
            isActive: role.isActive,
            company: role.company,
            branch: role.branch,
            receiptType: role.receiptType,
        }));

        return {
            items,
            currentPage: request.page,
            totalPages,
            totalItems,
        };
    }
}