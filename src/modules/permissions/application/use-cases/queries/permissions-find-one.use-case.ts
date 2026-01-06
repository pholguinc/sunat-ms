import { Injectable } from '@nestjs/common';
import { PermissionsFindOneService } from '../../../domain/services/queries/permissions-find-one.service';
import { IPermissionFindOne } from 'src/modules/permissions/domain/interfaces/permissions-find-one.interface';
import { PermissionsEntity } from 'src/modules/permissions/domain/entities/permissions.entity';


@Injectable()
export class PermissionsFindOneUseCase implements IPermissionFindOne {
  constructor(private readonly service: PermissionsFindOneService) {}

  async execute(id: string): Promise<PermissionsEntity> {
    return await this.service.execute(id);
  }
}