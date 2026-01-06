import { BadRequestException, Injectable } from '@nestjs/common';
import { ModulesPermissionsEntity } from '../../entities/modules-permissions.entity';
import { ModulesPermissionsRepositoryPort } from 'src/modules/modules-permissions/infrastructure/adapters/ports/modules-permissions-repository.port';
import { CreateModulesPermissionsRequestDto } from 'src/modules/modules-permissions/application/dtos/requests/modules-permissions-create-request.dto';

@Injectable()
export class ModulesPermissionsCreateService {
  constructor(private readonly repository: ModulesPermissionsRepositoryPort) { }

  async execute(
    request: CreateModulesPermissionsRequestDto,
  ): Promise<ModulesPermissionsEntity> {
    const existing = await this.repository.findByName(request.name);
    if (existing) throw new BadRequestException(`El módulo ${request.name} ya existe.`);

    const newModule = await this.repository.create({
      ...request,
    });

    return newModule;
  }
}
