import { BadRequestException, Injectable } from '@nestjs/common';
import { RolesRepositoryPort } from '../../../infrastructure/adapters/ports/roles-repository.port';
import { RolesPaginatedResponseDto } from '../../../application/dtos/responses/roles-paginated-response.dto';
import { RolesAllResponseDto } from '../../../application/dtos/responses/roles-all-response.dto';
import { RolesPaginatedRequestDto } from '../../../application/dtos/requests/roles-paginated-request.dto';

@Injectable()
export class RolesFindAllService {
  constructor(private readonly repository: RolesRepositoryPort) { }

  async execute(
    request: RolesPaginatedRequestDto
  ): Promise<RolesPaginatedResponseDto> {
    if (request.page < 1 || request.limit < 1) {
      throw new BadRequestException(
        'La página y el límite deben ser mayores a 0',
      );
    }

    const skip = (request.page - 1) * request.limit;

    const [roles, totalItems] = await this.repository.findAll({
      skip,
      take: request.limit,
      search: request.search,
    });

    const totalPages = Math.ceil(totalItems / request.limit);

    const items: RolesAllResponseDto[] = roles.map((role) => ({
      id: role.id,
      name: role.name,
      description: role.description,
      isActive: role.isActive,
      branchId: role.branchId,
    }));

    return {
      items,
      currentPage: request.page,
      totalPages,
      totalItems,
    };
  }
}