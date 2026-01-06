import { Injectable } from '@nestjs/common';
import { ISeriesFindAll } from 'src/modules/series/domain/interfaces/series-find-all.interface';
import { SeriesFindAllService } from 'src/modules/series/domain/services/queries/series-find-all.service';
import { SeriesPaginatedRequestDto } from 'src/modules/series/application/dtos/requests/series-paginated-request.dto';
import { SeriesPaginatedResponseDto } from 'src/modules/series/application/dtos/responses/series-paginated-response.dto';


@Injectable()
export class SeriesFindAllUseCase implements ISeriesFindAll {
    constructor(private readonly service: SeriesFindAllService) { }
    async execute(
        dto: SeriesPaginatedRequestDto,
    ): Promise<SeriesPaginatedResponseDto> {
        return this.service.execute(dto);
    }
}