import { ModulesPermissionsPaginatedRequestDto } from "../../application/dtos/requests/paginated-roles-request.dto";
import { ModulesPermissionsPaginatedResponseDto } from "../../application/dtos/responses/permission-paginated-response.dto";

export interface IModulesPermissionsFindAll {
  execute(
    request: ModulesPermissionsPaginatedRequestDto,
  ): Promise<ModulesPermissionsPaginatedResponseDto>;
}