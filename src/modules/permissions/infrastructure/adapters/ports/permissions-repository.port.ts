import { CreatePermissionRequestDto } from 'src/modules/permissions/application/dtos/requests/permission-create-request.dto';
import { PermissionsEntity } from '../../../domain/entities/permissions.entity';
import { UpdatePermissionRequestDto } from 'src/modules/permissions/application/dtos/requests/permission-update-request.dto';
import { UpdatePermissionStatusRequestDto } from 'src/modules/permissions/application/dtos/requests/permission-update-status-request.dto';

// Interface for the grouped result (can be moved to a shared interface file if needed)
export interface ModuleWithPermissions {
  id: string;
  name: string;
  isActive: boolean;
  permissions: PermissionsEntity[];
}

export interface FindAllOptions {
  skip: number;
  take: number;
  search?: string;
}

export abstract class PermissionsRepositoryPort {
  abstract create(
    request: CreatePermissionRequestDto,
  ): Promise<PermissionsEntity>;
  abstract findByOne(id: string): Promise<PermissionsEntity | null>;
  abstract findByIds(ids: string[]): Promise<PermissionsEntity[]>;
  abstract findByName(
    name: string,
  ): Promise<PermissionsEntity | null>;
  abstract update(
    id: string,
    request: UpdatePermissionRequestDto,
  ): Promise<PermissionsEntity>;
  abstract updateStatus(
    request: UpdatePermissionStatusRequestDto,
  ): Promise<PermissionsEntity>;
  abstract findAll(
    options: FindAllOptions,
  ): Promise<[PermissionsEntity[], number]>;
  abstract findAllGrouped(
    options: FindAllOptions,
  ): Promise<[ModuleWithPermissions[], number]>;
}