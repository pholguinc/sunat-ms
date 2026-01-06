import { UpdatePermissionStatusRequestDto } from "../../application/dtos/requests/permission-update-status-request.dto";
import { PermissionResponseDto } from "../../application/dtos/responses/permission-response.dto";

export interface IPermissionsUpdateStatus {
  execute(request: UpdatePermissionStatusRequestDto): Promise<PermissionResponseDto>;
}