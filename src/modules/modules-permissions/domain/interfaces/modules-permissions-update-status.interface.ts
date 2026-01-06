import { ModulesPermissionsUpdateStatusRequestDto } from "../../application/dtos/requests/modules-permissions-update-status-request.dto";
import { ModulesPermissionsResponseDto } from "../../application/dtos/responses/permission-response.dto";
import { ModulesPermissionsEntity } from "../entities/modules-permissions.entity";

export interface IModulesPermissionsUpdateStatus {
  execute(
    request: ModulesPermissionsUpdateStatusRequestDto,
  ): Promise<ModulesPermissionsResponseDto>;
}