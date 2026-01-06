import { HttpStatus, Injectable } from '@nestjs/common';
import { PermissionsCreateService } from '../../../domain/services/commands/permissions-create.service';
import { CreatePermissionRequestDto } from '../../dtos/requests/permission-create-request.dto';
import { PermissionResponseDto } from '../../dtos/responses/permission-response.dto';
import { IPermissionsCreate } from 'src/modules/permissions/domain/interfaces/permissions-create.interface';

@Injectable()
export class PermissionsCreateUseCase implements IPermissionsCreate {
  constructor(private readonly service: PermissionsCreateService) { }

  async execute(request: CreatePermissionRequestDto) {
    await this.service.execute(request);
    return new PermissionResponseDto('Permiso creado correctamente');
  }
}