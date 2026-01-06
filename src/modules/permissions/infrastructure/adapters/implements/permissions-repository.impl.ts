import { Injectable } from '@nestjs/common';
import { FindAllOptions, ModuleWithPermissions, PermissionsRepositoryPort } from '../ports/permissions-repository.port';
import { PermissionsEntity } from '../../../domain/entities/permissions.entity';
import { PermissionsFactory } from '../../../domain/factories/permissions.factory';
import { PrismaService } from 'prisma/prisma.service';
import { CreatePermissionRequestDto } from 'src/modules/permissions/application/dtos/requests/permission-create-request.dto';
import { UpdatePermissionRequestDto } from 'src/modules/permissions/application/dtos/requests/permission-update-request.dto';
import { UpdatePermissionStatusRequestDto } from 'src/modules/permissions/application/dtos/requests/permission-update-status-request.dto';

@Injectable()
export class PermissionsRepositoryImpl extends PermissionsRepositoryPort {
  constructor(private readonly prisma: PrismaService) {
    super();
  }

  async create(request: CreatePermissionRequestDto): Promise<PermissionsEntity> {
    const permission = await this.prisma.permission.create({ data: request });
    return PermissionsFactory.createFromPrisma(permission);
  }

  async findByOne(id: string): Promise<PermissionsEntity | null> {
    const permission = await this.prisma.permission.findUnique({ where: { id } });
    if (!permission) return null;

    return PermissionsFactory.createFromPrisma(permission);
  }

  async findByIds(ids: string[]): Promise<PermissionsEntity[]> {
    const permissions = await this.prisma.permission.findMany({
      where: { id: { in: ids } },
    });
    return permissions.map(p => PermissionsFactory.createFromPrisma(p));
  }

  async findByName(name: string): Promise<PermissionsEntity | null> {
    const permission = await this.prisma.permission.findUnique({
      where: { name },
    });

    return permission ? PermissionsFactory.createFromPrisma(permission) : null;
  }

  async update(id: string, request: UpdatePermissionRequestDto): Promise<PermissionsEntity> {
    const permission = await this.prisma.permission.update({
      where: { id },
      data: request,
    });
    return PermissionsFactory.createFromPrisma(permission);
  }

  async updateStatus(request: UpdatePermissionStatusRequestDto): Promise<PermissionsEntity> {
    const permission = await this.prisma.permission.update({
      where: { id: request.id },
      data: { isActive: request.isActive },
    });
    return PermissionsFactory.createFromPrisma(permission);
  }

  async findAll(options: FindAllOptions): Promise<[PermissionsEntity[], number]> {
    const { skip, take, search } = options;

    const where: any = {};
    if (search) {
      where.name = { contains: search, mode: 'insensitive' };
    }

    const [permissions, total] = await Promise.all([
      this.prisma.permission.findMany({
        where,
        skip,
        take,
        orderBy: [{ module: { name: 'asc' } }, { name: 'asc' }],
        include: { module: true },
      }),
      this.prisma.permission.count({ where }),
    ]);

    return [permissions.map(p => PermissionsFactory.createFromPrismaWithModule(p)), total];
  }

  async findAllGrouped(options: FindAllOptions): Promise<[ModuleWithPermissions[], number]> {
    const { skip, take, search } = options;

    // Filter by module name if needed, or by permission name?
    // Usually grouped view filters by module.
    const where: any = {};
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        // Also search in permissions? Maybe too complex for now.
      ];
    }

    // Paginate MODULES, not permissions
    const [modules, total] = await Promise.all([
      this.prisma.module.findMany({
        where,
        skip,
        take,
        orderBy: { name: 'asc' },
        include: {
          permissions: {
            orderBy: { name: 'asc' },
          },
        },
      }),
      this.prisma.module.count({ where }),
    ]);

    const result: ModuleWithPermissions[] = modules.map(m => ({
      id: m.id,
      name: m.name,
      isActive: m.isActive,
      permissions: m.permissions.map(p => PermissionsFactory.createFromPrisma(p)),
    }));

    return [result, total];
  }
}
