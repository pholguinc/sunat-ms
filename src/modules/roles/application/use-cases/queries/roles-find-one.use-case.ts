import { Injectable } from '@nestjs/common';
import { RolesFindOneService } from '../../../domain/services/queries/roles-find-one.service';
import { RolesEntity } from '../../../domain/entities/roles.entity';
import { IRolesFindOne } from '../../..//domain/interfaces/roles-find-one.interface';

@Injectable()
export class RolesFindOneUseCase implements IRolesFindOne {
  constructor(private readonly service: RolesFindOneService) {}

  async execute(id: string): Promise<RolesEntity> {
    return await this.service.execute(id);
  }
}