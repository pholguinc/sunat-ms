import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateRoleRequestDto } from '../../../application/dtos/requests/roles-create-request.dto';
import { RolesRepositoryPort } from '../../../infrastructure/adapters/ports/roles-repository.port';
import { RolesEntity } from '../../entities/roles.entity';
import { PermissionsRepositoryPort } from 'src/modules/permissions/infrastructure/adapters/ports/permissions-repository.port';

@Injectable()
export class RolesCreateService {
  constructor(
    private readonly repository: RolesRepositoryPort,
    private readonly permissionsRepository: PermissionsRepositoryPort,
  ) { }

  async execute(request: CreateRoleRequestDto): Promise<RolesEntity> {
    const existing = await this.repository.findByName(
      request.name,
      request.branchId,
    );
    if (existing)
      throw new BadRequestException(`El rol ${request.name} ya existe.`);

    // Validate if permissions exist (only if provided)
    if (request.permissions && request.permissions.length > 0) {
      const foundPermissions = await this.permissionsRepository.findByIds(
        request.permissions,
      );
      if (foundPermissions.length !== request.permissions.length) {
        const foundIds = foundPermissions.map((p) => p.id);
        const invalidIds = request.permissions.filter(
          (id) => !foundIds.includes(id),
        );
        throw new BadRequestException(
          `Los siguientes permisos no existen: ${invalidIds.join(', ')}`,
        );
      }
    }

    const newRole = await this.repository.create({
      ...request,
    });

    return newRole;
  }
}