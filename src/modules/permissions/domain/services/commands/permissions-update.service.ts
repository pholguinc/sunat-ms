import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PermissionsRepositoryPort } from '../../../infrastructure/adapters/ports/permissions-repository.port';
import { PermissionsEntity } from '../../entities/permissions.entity';
import { UpdatePermissionRequestDto } from 'src/modules/permissions/application/dtos/requests/permission-update-request.dto';

@Injectable()
export class PermissionsUpdateService {
  constructor(private readonly repository: PermissionsRepositoryPort) {}

    async execute(
      id: string,
      request: UpdatePermissionRequestDto,
    ): Promise<PermissionsEntity> {
      const existing = await this.repository.findByOne(id);
      if (!existing)
        throw new NotFoundException(`El permiso no existe.`);

      if (request.name) {
        const duplicated = await this.repository.findByName(
          request.name,
        );
        if (duplicated && duplicated.id !== id) {
          throw new BadRequestException(
            `El permiso ya existe.`,
          );
        }
      }

      const updatedPermission = await this.repository.update(id, request);
      return updatedPermission;
    }

}