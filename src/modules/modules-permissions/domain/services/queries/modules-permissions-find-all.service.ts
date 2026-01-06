import { BadRequestException, Injectable } from '@nestjs/common';
import { ModulesPermissionsPaginatedRequestDto } from 'src/modules/modules-permissions/application/dtos/requests/paginated-roles-request.dto';
import { ModulesPermissionsAllResponseDto } from 'src/modules/modules-permissions/application/dtos/responses/permission-all-response.dto';
import { ModulesPermissionsPaginatedResponseDto } from 'src/modules/modules-permissions/application/dtos/responses/permission-paginated-response.dto';
import { ModulesPermissionsRepositoryPort } from 'src/modules/modules-permissions/infrastructure/adapters/ports/modules-permissions-repository.port';

@Injectable()
export class ModulesPermissionsFindAllService {
  constructor(private readonly repository: ModulesPermissionsRepositoryPort) { }

  async execute(
    request: ModulesPermissionsPaginatedRequestDto,
  ): Promise<ModulesPermissionsPaginatedResponseDto> {
    if (request.page < 1 || request.limit < 1) {
      throw new BadRequestException(
        'La página y el límite deben ser mayores a 0',
      );
    }

    const skip = (request.page - 1) * request.limit;

    const [modules, totalItems] = await this.repository.findAll({
      skip,
      take: request.limit,
      search: request.search,
    });

    const totalPages = Math.ceil(totalItems / request.limit);

    const items: ModulesPermissionsAllResponseDto[] = modules.map((module) => ({
      id: module.id,
      name: module.name,
      isActive: module.isActive,
    }));

    return {
      items,
      currentPage: request.page,
      totalPages,
      totalItems,
    };
  }
}
