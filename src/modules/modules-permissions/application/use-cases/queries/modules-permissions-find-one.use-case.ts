import { Injectable } from '@nestjs/common';
import { ModulesPermissionsEntity } from 'src/modules/modules-permissions/domain/entities/modules-permissions.entity';
import { IModulesPermissionsFindOne } from 'src/modules/modules-permissions/domain/interfaces/modules-permissions-find-one.interface';
import { ModulesPermissionsFindOneService } from 'src/modules/modules-permissions/domain/services/queries/modules-permissions-find-one.service';

@Injectable()
export class ModulesPermissionsFindOneUseCase
  implements IModulesPermissionsFindOne {
  constructor(private readonly service: ModulesPermissionsFindOneService) { }

  async execute(id: string): Promise<ModulesPermissionsEntity> {
    return await this.service.execute(id);
  }
}
