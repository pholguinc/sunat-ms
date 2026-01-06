import { BadRequestException, Injectable } from '@nestjs/common';
import { VoidedReasonsPaginatedRequestDto } from 'src/modules/voided-reasons/application/dtos/requests/voided-reasons-paginated-request.dto';
import { VoidedReasonsRepositoryPort } from 'src/modules/voided-reasons/infrastructure/adapters/ports/voided-reasons-repository.port';
import { VoidedReasonsPaginatedResponseDto } from 'src/modules/voided-reasons/application/dtos/responses/voided-reasons-paginate-response.dto';

@Injectable()
export class VoidedReasonsFindAllService {

    constructor(private readonly repository: VoidedReasonsRepositoryPort) { }

    async execute(
        request: VoidedReasonsPaginatedRequestDto,
    ): Promise<VoidedReasonsPaginatedResponseDto> {
        if (request.page < 1 || request.limit < 1) {
            throw new BadRequestException(
                'La página y el límite deben ser mayores a 0',
            );
        }

        const result = await this.repository.findAll(request);

        return {
            items: result.items,
            currentPage: result.currentPage,
            totalPages: result.totalPages,
            totalItems: result.totalItems,
        };
    }

}