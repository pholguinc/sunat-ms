import { Injectable } from '@nestjs/common';
import { ModulesPermissionsPaginatedRequestDto } from '../../dtos/requests/paginated-roles-request.dto';
import { ModulesPermissionsPaginatedResponseDto } from '../../dtos/responses/permission-paginated-response.dto';
import { IModulesPermissionsFindAll } from 'src/modules/modules-permissions/domain/interfaces/modules-permissions-find-all.interface';
import { ModulesPermissionsFindAllService } from 'src/modules/modules-permissions/domain/services/queries/modules-permissions-find-all.service';

@Injectable()
export class ModulesPermissionsFindAllUseCase implements IModulesPermissionsFindAll {
  constructor(private readonly service: ModulesPermissionsFindAllService) { }

  async execute(
    request: ModulesPermissionsPaginatedRequestDto,
  ): Promise<ModulesPermissionsPaginatedResponseDto> {
    return this.service.execute(request);
  }
}