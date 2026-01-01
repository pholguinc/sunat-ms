import { Inject, Injectable, Logger } from '@nestjs/common';
import { BranchesRepositoryPort } from '../ports/branches-repository.port';
import { BranchesCreateRequestDto } from 'src/modules/branches/application/dtos/requests/branches-create-request.dto';
import { PrismaService } from 'prisma/prisma.service';
import { BranchesFactory } from 'src/modules/branches/domain/factories/branches.factory';
import { BranchesEntity } from 'src/modules/branches/domain/entities/branches.entity';

@Injectable()
export class BranchesRepositoryImpl implements BranchesRepositoryPort {
  private readonly logger = new Logger(BranchesRepositoryImpl.name);

  constructor(private readonly prisma: PrismaService) {}
  async create(data: BranchesCreateRequestDto): Promise<BranchesEntity> {
    const branch = await this.prisma.branch.create({
      data: {
        ...data,
      },
    });
    return BranchesFactory.createFromPrisma(branch);
  }

  async findByName(name: string): Promise<BranchesEntity | null> {
    const branch = await this.prisma.branch.findUnique({
      where: { name },
    });

    if (!branch) {
      return null;
    }
    return BranchesFactory.createFromPrisma(branch);
  }

  async findByOne(id: string): Promise<BranchesEntity | null> {
    const branch = await this.prisma.branch.findUnique({ where: { id } });
    if (!branch) return null;

    const entity = BranchesFactory.createFromPrisma(branch);

    return entity;
  }
}
