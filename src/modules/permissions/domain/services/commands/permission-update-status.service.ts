import { Injectable, NotFoundException } from "@nestjs/common";

import { PermissionsEntity } from "../../entities/permissions.entity";
import { PermissionsRepositoryPort } from "src/modules/permissions/infrastructure/adapters/ports/permissions-repository.port";
import { UpdatePermissionStatusRequestDto } from "src/modules/permissions/application/dtos/requests/permission-update-status-request.dto";

@Injectable()
export class PermissionsUpdateStatusService {
  constructor(private readonly repository: PermissionsRepositoryPort) { }

  async execute(request: UpdatePermissionStatusRequestDto): Promise<PermissionsEntity> {
    const permission = await this.repository.findByOne(request.id);
    if (!permission)
      throw new NotFoundException(`El permiso con ID "${request.id}" no existe.`);

    const updatePermission = await this.repository.updateStatus(request);

    return updatePermission;
  }
}