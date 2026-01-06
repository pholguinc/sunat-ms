import { Injectable, NotFoundException } from '@nestjs/common';
import { ModulesPermissionsEntity } from '../../entities/modules-permissions.entity';
import { ModulesPermissionsRepositoryPort } from 'src/modules/modules-permissions/infrastructure/adapters/ports/modules-permissions-repository.port';


@Injectable()
export class ModulesPermissionsFindOneService {
  constructor(private readonly repository: ModulesPermissionsRepositoryPort) { }
  async execute(id: string): Promise<ModulesPermissionsEntity> {
    const modules = await this.repository.findByOne(id);

    if (!modules) {
      throw new NotFoundException(`El módulo no existe.`);
    }

    return modules;
  }
}
