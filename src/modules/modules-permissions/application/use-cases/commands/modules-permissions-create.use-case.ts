import { Injectable } from '@nestjs/common';
import { CreateModulesPermissionsRequestDto } from '../../dtos/requests/modules-permissions-create-request.dto';
import { ModulesPermissionsResponseDto } from '../../dtos/responses/permission-response.dto';
import { IModulesPermissionsCreate } from 'src/modules/modules-permissions/domain/interfaces/modules-permissions-create.interface';
import { ModulesPermissionsCreateService } from 'src/modules/modules-permissions/domain/services/commands/modules-permissions-create.service';

@Injectable()
export class ModulesPermissionsCreateUseCase
  implements IModulesPermissionsCreate {
  constructor(private readonly service: ModulesPermissionsCreateService) { }
  async execute(
    request: CreateModulesPermissionsRequestDto,
  ): Promise<ModulesPermissionsResponseDto> {
    await this.service.execute(request);
    return new ModulesPermissionsResponseDto(
      'Módulo de permisos creado correctamente',
    );
  }
}
