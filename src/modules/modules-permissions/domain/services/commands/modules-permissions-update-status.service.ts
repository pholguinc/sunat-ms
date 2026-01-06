import { Injectable, NotFoundException } from "@nestjs/common";
import { IModulesPermissionsUpdateStatus } from "../../interfaces/modules-permissions-update-status.interface";
import { ModulesPermissionsEntity } from "../../entities/modules-permissions.entity";
import { ModulesPermissionsRepositoryPort } from "src/modules/modules-permissions/infrastructure/adapters/ports/modules-permissions-repository.port";
import { ModulesPermissionsUpdateStatusRequestDto } from "src/modules/modules-permissions/application/dtos/requests/modules-permissions-update-status-request.dto";

@Injectable()
export class ModulesPermissionsUpdateStatusService {
  constructor(private readonly repository: ModulesPermissionsRepositoryPort) { }

  async execute(
    request: ModulesPermissionsUpdateStatusRequestDto,
  ) {
    const module = await this.repository.findByOne(request.id);
    if (!module)
      throw new NotFoundException(`El módulo de permisos con ID "${request.id}" no existe.`);

    await this.repository.updateStatus(request);

  }
}