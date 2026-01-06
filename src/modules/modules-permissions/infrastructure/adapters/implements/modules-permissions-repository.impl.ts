import { Injectable } from '@nestjs/common';
import {
  FindAllOptions,
  ModulesPermissionsRepositoryPort,
} from '../ports/modules-permissions-repository.port';
import { PrismaService } from 'prisma/prisma.service';
import { CreateModulesPermissionsRequestDto } from 'src/modules/modules-permissions/application/dtos/requests/modules-permissions-create-request.dto';
import { ModulesPermissionsEntity } from 'src/modules/modules-permissions/domain/entities/modules-permissions.entity';
import { ModulesPermissionsFactory } from 'src/modules/modules-permissions/domain/factories/modules-permissions.factory';
import { ModulesPermissionsUpdateRequestDto } from 'src/modules/modules-permissions/application/dtos/requests/modules-permissions-update-request.dto';
import { ModulesPermissionsUpdateStatusRequestDto } from 'src/modules/modules-permissions/application/dtos/requests/modules-permissions-update-status-request.dto';

@Injectable()
export class ModulesPermissionsRepositoryImpl extends ModulesPermissionsRepositoryPort {
  constructor(private readonly prisma: PrismaService) {
    super();
  }

  async create(
    request: CreateModulesPermissionsRequestDto,
  ): Promise<ModulesPermissionsEntity> {
    const module = await this.prisma.module.create({ data: request });
    return ModulesPermissionsFactory.createFromPrisma(module);
  }

  async findByOne(id: string): Promise<ModulesPermissionsEntity | null> {
    const module = await this.prisma.module.findUnique({ where: { id } });
    if (!module) return null;

    return ModulesPermissionsFactory.createFromPrisma(module);
  }

  async findByName(name: string): Promise<ModulesPermissionsEntity | null> {
    const module = await this.prisma.module.findUnique({ where: { name } });
    return module ? ModulesPermissionsFactory.createFromPrisma(module) : null;
  }

  async update(
    id: string,
    request: ModulesPermissionsUpdateRequestDto,
  ): Promise<ModulesPermissionsEntity> {
    const module = await this.prisma.module.update({
      where: { id },
      data: request,
    });
    return ModulesPermissionsFactory.createFromPrisma(module);
  }

  async updateStatus(
    request: ModulesPermissionsUpdateStatusRequestDto,
  ): Promise<ModulesPermissionsEntity> {
    const module = await this.prisma.module.update({
      where: { id: request.id },
      data: { isActive: request.isActive },
    });
    return ModulesPermissionsFactory.createFromPrisma(module);
  }

  async findAll(
    options: FindAllOptions,
  ): Promise<[ModulesPermissionsEntity[], number]> {
    const { skip, take, search } = options;

    const where: any = {};
    if (search) where.name = { contains: search, mode: 'insensitive' };

    const [modules, total] = await Promise.all([
      this.prisma.module.findMany({
        where,
        skip,
        take,
        orderBy: { name: 'asc' },
      }),
      this.prisma.module.count({ where }),
    ]);

    return [modules.map(m => ModulesPermissionsFactory.createFromPrisma(m)), total];
  }
}
