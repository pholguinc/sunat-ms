import { UpdatePermissionRequestDto } from '../../application/dtos/requests/permission-update-request.dto';
import { PermissionResponseDto } from '../../application/dtos/responses/permission-response.dto';
export interface IPermissionsUpdate {
  execute(id: string, request: UpdatePermissionRequestDto): Promise<PermissionResponseDto>;
}