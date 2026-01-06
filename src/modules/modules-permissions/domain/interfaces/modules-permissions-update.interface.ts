import { ModulesPermissionsUpdateRequestDto } from "../../application/dtos/requests/modules-permissions-update-request.dto";
import { ModulesPermissionsResponseDto } from "../../application/dtos/responses/permission-response.dto";

export interface IModulesPermissionsUpdate {
  execute(
    id: string,
    request: ModulesPermissionsUpdateRequestDto,
  ): Promise<ModulesPermissionsResponseDto>;
}