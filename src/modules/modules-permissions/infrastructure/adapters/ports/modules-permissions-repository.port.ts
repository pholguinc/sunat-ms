import { CreateModulesPermissionsRequestDto } from "src/modules/modules-permissions/application/dtos/requests/modules-permissions-create-request.dto";
import { ModulesPermissionsUpdateRequestDto } from "src/modules/modules-permissions/application/dtos/requests/modules-permissions-update-request.dto";
import { ModulesPermissionsUpdateStatusRequestDto } from "src/modules/modules-permissions/application/dtos/requests/modules-permissions-update-status-request.dto";
import { ModulesPermissionsEntity } from "src/modules/modules-permissions/domain/entities/modules-permissions.entity";

export interface FindAllOptions {
  skip: number;
  take: number;
  search?: string;
}
export abstract class ModulesPermissionsRepositoryPort {
  abstract create(
    request: CreateModulesPermissionsRequestDto,
  ): Promise<ModulesPermissionsEntity>;
  abstract findByOne(id: string): Promise<ModulesPermissionsEntity | null>;
  abstract findByName(name: string): Promise<ModulesPermissionsEntity | null>;
  abstract update(
    id: string,
    request: ModulesPermissionsUpdateRequestDto,
  ): Promise<ModulesPermissionsEntity>;
  abstract updateStatus(
    request: ModulesPermissionsUpdateStatusRequestDto,
  ): Promise<ModulesPermissionsEntity>;
  abstract findAll(
    options: FindAllOptions,
  ): Promise<[ModulesPermissionsEntity[], number]>;
}
