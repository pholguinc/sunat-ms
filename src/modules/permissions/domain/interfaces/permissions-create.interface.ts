import { CreatePermissionRequestDto } from '../../application/dtos/requests/permission-create-request.dto';
import { PermissionResponseDto } from '../../application/dtos/responses/permission-response.dto';
import { PermissionsEntity } from '../entities/permissions.entity';

export interface IPermissionsCreate {
  execute(request: CreatePermissionRequestDto): Promise<PermissionResponseDto>;
}