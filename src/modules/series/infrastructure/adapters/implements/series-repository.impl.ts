import { Injectable, Logger } from '@nestjs/common';
import { SeriesCreateRequestDto } from 'src/modules/series/application/dtos/requests/series-create-request.dto';
import { SeriesEntity } from 'src/modules/series/domain/entities/series.entity';
import { FindAllOptions, SeriesRepositoryPort } from '../ports/series-repository.port';
import { PrismaService } from 'prisma/prisma.service';
import { SeriesFactory } from 'src/modules/series/domain/factories/series.factory';

@Injectable()
export class SeriesRepositoryImpl implements SeriesRepositoryPort {
  private readonly logger = new Logger(SeriesRepositoryImpl.name);

  constructor(private readonly prisma: PrismaService) { }
  async findAll(options: FindAllOptions): Promise<[SeriesEntity[], number]> {
    const { skip, take, search, receiptTypeId, branchId, isActive, companyId } = options;
    console.log('Repo Options:', options);

    const where: any = {};
    if (search) {

      where.serie = { contains: search, mode: 'insensitive' };
    }

    if (receiptTypeId) where.receiptTypeId = receiptTypeId;
    if (branchId) where.branchId = branchId;
    if (isActive !== undefined) where.isActive = isActive;
    if (companyId) {
      where.branch = {
        companyId: companyId
      };
    }

    const [roles, total] = await Promise.all([
      this.prisma.documentSeries.findMany({
        where,
        skip,
        take,
        orderBy: { serie: 'asc' },
        include: {
          branch: {
            include: {
              company: true
            }
          },
          receiptType: true,
        }
      }),
      this.prisma.documentSeries.count({ where }),
    ]);

    return [roles.map(r => SeriesFactory.createFromPrisma(r)), total];
  }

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

