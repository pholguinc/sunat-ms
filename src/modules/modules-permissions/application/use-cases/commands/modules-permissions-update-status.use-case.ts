import { Injectable } from "@nestjs/common";
import { ModulesPermissionsUpdateStatusRequestDto } from "../../dtos/requests/modules-permissions-update-status-request.dto";
import { ModulesPermissionsResponseDto } from "../../dtos/responses/permission-response.dto";
import { ModulesPermissionsUpdateStatusService } from "src/modules/modules-permissions/domain/services/commands/modules-permissions-update-status.service";
import { IModulesPermissionsUpdateStatus } from "src/modules/modules-permissions/domain/interfaces/modules-permissions-update-status.interface";

@Injectable()
export class ModulesPermissionsUpdateStatusUseCase
  implements IModulesPermissionsUpdateStatus {
  constructor(
    private readonly service: ModulesPermissionsUpdateStatusService,
  ) { }
  async execute(
    request: ModulesPermissionsUpdateStatusRequestDto,
  ): Promise<ModulesPermissionsResponseDto> {
    await this.service.execute(request);
    return new ModulesPermissionsResponseDto('Estado actualizado con éxito');

  }
}
