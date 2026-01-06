import { Injectable } from '@nestjs/common';
import { RolesEntity } from '../../../domain/entities/roles.entity';
import { RolesFactory } from '../../../domain/factories/roles.factory';
import { FindAllOptions, RolesRepositoryPort } from '../ports/roles-repository.port';
import { CreateRoleRequestDto } from 'src/modules/roles/application/dtos/requests/roles-create-request.dto';
import { UpdateRoleRequestDto } from 'src/modules/roles/application/dtos/requests/roles-updated-request.dto';
import { UpdateRoleStatusRequestDto } from 'src/modules/roles/application/dtos/requests/update-role-status-request.dto';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class RolesRepositoryImpl extends RolesRepositoryPort {
  constructor(private readonly prisma: PrismaService) {
    super();
  }

  async create(request: CreateRoleRequestDto): Promise<RolesEntity> {
    const { permissions, ...roleData } = request;

    const result = await this.prisma.$transaction(async (tx) => {
      const role = await tx.role.create({
        data: {
          name: roleData.name,
          description: roleData.description,
          isActive: roleData.isActive ?? true,
          branchId: roleData.branchId,
        },
      });

      if (permissions && permissions.length > 0) {
        await tx.rolePermission.createMany({
          data: permissions.map((permissionId) => ({
            roleId: role.id,
            permissionId,
          })),
        });
      }

      const roleWithPermissions = await tx.role.findUnique({
        where: { id: role.id },
        include: {
          rolePermissions: {
            include: { permission: true },
          },
        },
      });

      return roleWithPermissions;
    });

    return RolesFactory.createFromPrisma(result);
  }

  async findByOne(id: string): Promise<RolesEntity | null> {
    const role = await this.prisma.role.findUnique({
      where: { id },
      include: {
        rolePermissions: {
          include: {
            permission: true,
          },
        },
      },
    });
    if (!role) return null;

    return RolesFactory.createFromPrisma(role);
  }

  async findByName(name: string, branchId: string): Promise<RolesEntity | null> {
    const role = await this.prisma.role.findUnique({
      where: { name_branchId: { name, branchId } },
    });

    return role ? RolesFactory.createFromPrisma(role) : null;
  }

  async update(id: string, request: UpdateRoleRequestDto): Promise<RolesEntity> {
    const result = await this.prisma.$transaction(async (tx) => {
      await tx.role.update({
        where: { id },
        data: {
          name: request.name,
          description: request.description,
          isActive: request.isActive,
          branchId: request.branchId,
        },
      });

      if (request.permissions && request.permissions.length > 0) {
        await tx.rolePermission.deleteMany({
          where: { roleId: id },
        });

        await tx.rolePermission.createMany({
          data: request.permissions.map((permissionId) => ({
            roleId: id,
            permissionId,
          })),
        });
      }

      const roleWithPermissions = await tx.role.findUnique({
        where: { id },
        include: {
          rolePermissions: {
            include: { permission: true },
          },
        },
      });

      return roleWithPermissions;
    });

    return RolesFactory.createFromPrisma(result);
  }

  async updateStatus(request: UpdateRoleStatusRequestDto): Promise<RolesEntity> {
    const role = await this.prisma.role.update({
      where: { id: request.id },
      data: { isActive: request.isActive },
    });
    return RolesFactory.createFromPrisma(role);
  }

  async findAll(options: FindAllOptions): Promise<[RolesEntity[], number]> {
    const { skip, take, search } = options;

    const where: any = {};
    if (search) {
      where.name = { contains: search, mode: 'insensitive' };
    }

    const [roles, total] = await Promise.all([
      this.prisma.role.findMany({
        where,
        skip,
        take,
        orderBy: { name: 'asc' },
      }),
      this.prisma.role.count({ where }),
    ]);

    return [roles.map(r => RolesFactory.createFromPrisma(r)), total];
  }
}