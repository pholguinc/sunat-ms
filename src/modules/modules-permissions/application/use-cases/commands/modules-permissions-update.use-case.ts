import { Injectable } from '@nestjs/common';

import { ModulesPermissionsUpdateService } from '../../../domain/services/commands/modules-permissions-update.service';
import { ModulesPermissionsResponseDto } from '../../dtos/responses/permission-response.dto';
import { ModulesPermissionsUpdateRequestDto } from '../../dtos/requests/modules-permissions-update-request.dto';
import { IModulesPermissionsUpdate } from 'src/modules/modules-permissions/domain/interfaces/modules-permissions-update.interface';

@Injectable()
export class ModulesPermissionsUpdateUseCase
  implements IModulesPermissionsUpdate {
  constructor(private readonly service: ModulesPermissionsUpdateService) { }

  async execute(
    id: string,
    request: ModulesPermissionsUpdateRequestDto,
  ): Promise<ModulesPermissionsResponseDto> {
    await this.service.execute(id, request);
    return new ModulesPermissionsResponseDto(
      'Módulo de permisos actualizado correctamente',
    );
  }
}
