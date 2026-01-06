import { CreateModulesPermissionsRequestDto } from "../../application/dtos/requests/modules-permissions-create-request.dto";
import { ModulesPermissionsResponseDto } from "../../application/dtos/responses/permission-response.dto";

export interface IModulesPermissionsCreate {
  execute(
    request: CreateModulesPermissionsRequestDto,
  ): Promise<ModulesPermissionsResponseDto>;
}