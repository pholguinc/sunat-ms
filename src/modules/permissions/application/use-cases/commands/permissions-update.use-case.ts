import { HttpStatus, Injectable } from '@nestjs/common';
import { PermissionsUpdateService } from '../../../domain/services/commands/permissions-update.service';
import { UpdatePermissionRequestDto } from '../../dtos/requests/permission-update-request.dto';
import { IPermissionsUpdate } from 'src/modules/permissions/domain/interfaces/permissions-update.interface';
import { PermissionResponseDto } from '../../dtos/responses/permission-response.dto';

@Injectable()
export class PermissionsUpdateUseCase implements IPermissionsUpdate {
  constructor(private readonly service: PermissionsUpdateService) {}
  async execute(id: string, request: UpdatePermissionRequestDto){
    await this.service.execute(id, request);
    return new PermissionResponseDto('Permiso actualizado correctamente');
  }
}
