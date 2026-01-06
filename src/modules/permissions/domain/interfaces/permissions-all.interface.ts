import { PermissionPaginatedRequestDto } from '../../application/dtos/requests/permission-paginated-request.dto';
import { PermissionPaginatedResponseDto } from '../../application/dtos/responses/permission-paginated-response.dto';

export interface IPermissionsAll {
  findAll(
    request: PermissionPaginatedRequestDto,
  ): Promise<PermissionPaginatedResponseDto>;
}
