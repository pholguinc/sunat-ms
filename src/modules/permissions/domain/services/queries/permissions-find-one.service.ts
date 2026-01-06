import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PermissionsRepositoryPort } from '../../../infrastructure/adapters/ports/permissions-repository.port';
import { PermissionsEntity } from '../../entities/permissions.entity';

@Injectable()
export class PermissionsFindOneService {
  constructor(private readonly repository: PermissionsRepositoryPort) {}

  async execute(id: string): Promise<PermissionsEntity> {
    const permission = await this.repository.findByOne(id);

    if (!permission) {
      throw new NotFoundException(`El permiso no existe.`);
    }

    if (!permission.moduleId) {
      throw new BadRequestException(`El permiso no tiene moduleId`);
    }

    if (!permission.isActive) {
      throw new BadRequestException(`El permiso está inactivo`);
    }

    return permission;
  }
}
