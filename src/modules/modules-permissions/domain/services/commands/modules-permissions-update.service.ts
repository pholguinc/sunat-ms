import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { ModulesPermissionsEntity } from '../../entities/modules-permissions.entity';
import { ModulesPermissionsUpdateRequestDto } from 'src/modules/modules-permissions/application/dtos/requests/modules-permissions-update-request.dto';
import { ModulesPermissionsRepositoryPort } from 'src/modules/modules-permissions/infrastructure/adapters/ports/modules-permissions-repository.port';

@Injectable()
export class ModulesPermissionsUpdateService {
  constructor(private readonly repository: ModulesPermissionsRepositoryPort) { }
  async execute(
    id: string,
    request: ModulesPermissionsUpdateRequestDto,
  ): Promise<ModulesPermissionsEntity> {
    const existing = await this.repository.findByOne(id);
    if (!existing)
      throw new NotFoundException(`El módulo no existe.`);

    if (request.name) {
      const duplicated = await this.repository.findByName(request.name);
      if (duplicated && duplicated.id !== id) {
        throw new BadRequestException(`El módulo ya existe.`);
      }
    }

    return await this.repository.update(id, request);
  }
}