import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { BranchesRepositoryImpl } from 'src/modules/branches/infrastructure/adapters/implements/branches-repository.impl';
import { BranchesRepositoryPort } from 'src/modules/branches/infrastructure/adapters/ports/branches-repository.port';
import { SeriesCreateRequestDto } from 'src/modules/series/application/dtos/requests/series-create-request.dto';
import { SeriesResponseDto } from 'src/modules/series/application/dtos/responses/series-response.dto';
import { SeriesRepositoryPort } from 'src/modules/series/infrastructure/adapters/ports/series-repository.port';
import { SeriesEntity } from '../../entities/series.entity';

@Injectable()
export class SeriesCreateService {
  constructor(
    private readonly repository: SeriesRepositoryPort,
    private readonly branchesRepository: BranchesRepositoryPort,
  ) { }

  async execute(request: SeriesCreateRequestDto): Promise<SeriesEntity> {
    const branch = await this.branchesRepository.findByOne(request.branchId);
    if (!branch) {
      throw new NotFoundException(`La sucursal con ID "${request.branchId}" no existe.`);
    }

    const existing = await this.repository.findBySerieAndDocumentTypeAndBranch(
      request.serie,
      request.receiptTypeId,
      request.branchId,
    );
    if (existing) {
      throw new BadRequestException(
        `Ya existe una serie "${request.serie}" para el tipo de documento "FACTURA" en esta sucursal.`,
      );
    }

    const newSeries = await this.repository.create({
      ...request,
    });

    return newSeries;
  }


  async executeBill() {

  }
}