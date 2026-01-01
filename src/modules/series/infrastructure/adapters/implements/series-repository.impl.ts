import { Injectable, Logger } from '@nestjs/common';
import { SeriesCreateRequestDto } from 'src/modules/series/application/dtos/requests/series-create-request.dto';
import { SeriesEntity } from 'src/modules/series/domain/entities/series.entity';
import { SeriesRepositoryPort } from '../ports/series-repository.port';
import { PrismaService } from 'prisma/prisma.service';
import { SeriesFactory } from 'src/modules/series/domain/factories/series.factory';

@Injectable()
export class SeriesRepositoryImpl implements SeriesRepositoryPort {
  private readonly logger = new Logger(SeriesRepositoryImpl.name);

  constructor(private readonly prisma: PrismaService) { }

  async create(data: SeriesCreateRequestDto): Promise<SeriesEntity> {
    const series = await this.prisma.documentSeries.create({
      data: {
        ...data,
        updatedAt: null,
      },
    });
    return SeriesFactory.createFromPrisma(series);
  }

  async findBySerieAndDocumentType(
    serie: string,
    receiptTypeId: string,
  ): Promise<SeriesEntity | null> {
    return await this.prisma.documentSeries.findFirst({
      where: {
        serie,
        receiptTypeId,
      },
    });
  }

  async findBySerieAndDocumentTypeAndBranch(
    serie: string,
    receiptTypeId: string,
    branchId: string,
  ): Promise<SeriesEntity | null> {
    return await this.prisma.documentSeries.findFirst({
      where: {
        serie,
        receiptTypeId,
        branchId,
      },
    });
  }
}

