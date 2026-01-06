import { BadRequestException, Injectable } from '@nestjs/common';
import { PermissionsRepositoryPort } from '../../../infrastructure/adapters/ports/permissions-repository.port';
import { PermissionPaginatedRequestDto } from 'src/modules/permissions/application/dtos/requests/permission-paginated-request.dto';
import {
  ModuleWithPermissionsDto,
  PermissionGroupedResponseDto,
  PermissionItemDto,
} from 'src/modules/permissions/application/dtos/responses/permission-grouped-response.dto';

@Injectable()
export class PermissionsFindAllService {
  constructor(private readonly repository: PermissionsRepositoryPort) { }

  async execute(
    request: PermissionPaginatedRequestDto,
  ): Promise<PermissionGroupedResponseDto> {
    if (request.page < 1 || request.limit < 1) {
      throw new BadRequestException(
        'La página y el límite deben ser mayores a 0',
      );
    }

    const skip = (request.page - 1) * request.limit;

    // Use findAllGrouped to paginate by Modules
    const [modulesData, totalItems] = await this.repository.findAllGrouped({
      skip,
      take: request.limit,
      search: request.search,
    });

    const totalPages = Math.ceil(totalItems / request.limit);

    const modules: ModuleWithPermissionsDto[] = modulesData.map((m) => ({
      id: m.id,
      name: m.name,
      isActive: m.isActive,
      permissions: m.permissions.map((p) => ({
        id: p.id,
        name: p.name,
        slug: p.slug,
        isActive: p.isActive,
      })),
    }));

    return {
      modules,
      currentPage: request.page,
      totalPages,
      totalItems,
    };
  }
}