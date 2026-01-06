import { BadRequestException, Injectable } from '@nestjs/common';
import { PermissionsRepositoryPort } from '../../../infrastructure/adapters/ports/permissions-repository.port';
import { PermissionsEntity } from '../../entities/permissions.entity';
import { CreatePermissionRequestDto } from 'src/modules/permissions/application/dtos/requests/permission-create-request.dto';

@Injectable()
export class PermissionsCreateService {
  constructor(private readonly repository: PermissionsRepositoryPort) {}

   async execute(request: CreatePermissionRequestDto): Promise<PermissionsEntity> {
      const existing = await this.repository.findByName(request.name);
      if (existing)
        throw new BadRequestException(`El permiso ya existe.`);

      const newPermission = await this.repository.create({
        ...request,
      });

      return newPermission;
    }
}