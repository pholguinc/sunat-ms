import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { UpdateRoleRequestDto } from '../../../application/dtos/requests/roles-updated-request.dto';
import { RolesRepositoryPort } from '../../../infrastructure/adapters/ports/roles-repository.port';
import { RolesEntity } from '../../entities/roles.entity';
import { PermissionsRepositoryPort } from 'src/modules/permissions/infrastructure/adapters/ports/permissions-repository.port';

@Injectable()
export class RolesUpdateService {
  constructor(
    private readonly repository: RolesRepositoryPort,
    private readonly permissionsRepository: PermissionsRepositoryPort,
  ) { }

  async execute(id: string, request: UpdateRoleRequestDto): Promise<RolesEntity> {
    const existing = await this.repository.findByOne(id);
    if (!existing)
      throw new NotFoundException(`El rol con ID "${id}" no existe.`);

    if (request.name && request.branchId) {
      const duplicated = await this.repository.findByName(
        request.name,
        request.branchId,
      );
      if (duplicated && duplicated.id !== id) {
        throw new BadRequestException(
          `El rol "${request.name}" ya existe en esta sucursal.`,
        );
      }
    }

    if (request.permissions) {
      if (request.permissions.length === 0) {
        throw new BadRequestException('Debe asignar al menos un permiso al rol.');
      }

      // Validate if permissions exist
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

    const updatedRole = await this.repository.update(id, request);
    return updatedRole;
  }
}