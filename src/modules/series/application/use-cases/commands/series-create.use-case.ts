import { Injectable } from '@nestjs/common';
import { ISeriesCreate } from 'src/modules/series/domain/interfaces/series-create.interface';
import { SeriesCreateService } from 'src/modules/series/domain/services/commands/series-create.service';
import { SeriesCreateRequestDto } from '../../dtos/requests/series-create-request.dto';
import { SeriesEntity } from 'src/modules/series/domain/entities/series.entity';
import { SeriesResponseDto } from '../../dtos/responses/series-response.dto';

@Injectable()
export class SeriesCreateUseCase implements ISeriesCreate {
  constructor(private readonly service: SeriesCreateService) {}

  async execute(request: SeriesCreateRequestDto): Promise<SeriesResponseDto> {
    await this.service.execute(request);
    return new SeriesResponseDto('Serie creada correctamente');
  }
}
