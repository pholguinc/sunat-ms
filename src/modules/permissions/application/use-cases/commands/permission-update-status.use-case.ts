import { Injectable } from '@nestjs/common';
import { UpdatePermissionStatusRequestDto } from '../../dtos/requests/permission-update-status-request.dto';
import { PermissionResponseDto } from '../../dtos/responses/permission-response.dto';
import { PermissionsUpdateStatusService } from 'src/modules/permissions/domain/services/commands/permission-update-status.service';
import { IPermissionsUpdateStatus } from 'src/modules/permissions/domain/interfaces/permissions-update-status.interface';

@Injectable()
export class PermissionsUpdateStatusUseCase implements IPermissionsUpdateStatus {
  constructor(private readonly service: PermissionsUpdateStatusService) { }
  async execute(
    request: UpdatePermissionStatusRequestDto,
  ): Promise<PermissionResponseDto> {
    await this.service.execute(request);
    return new PermissionResponseDto('Estado actualizado correctamente');
  }
}
