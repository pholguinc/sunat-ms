import { CreateRoleRequestDto } from '../../../application/dtos/requests/roles-create-request.dto';
import { RolesEntity } from '../../../domain/entities/roles.entity';
import { UpdateRoleRequestDto } from '../../../application/dtos/requests/roles-updated-request.dto';
import { UpdateRoleStatusRequestDto } from '../../../application/dtos/requests/update-role-status-request.dto';

export interface FindAllOptions {
  skip: number;
  take: number;
  search?: string;
}

export abstract class RolesRepositoryPort {
  abstract create(request: CreateRoleRequestDto): Promise<RolesEntity>;
  abstract findByOne(id: string): Promise<RolesEntity | null>;
  abstract findByName(
    name: string,
    locationId: string,
  ): Promise<RolesEntity | null>;
  abstract update(
    id: string,
    request: UpdateRoleRequestDto,
  ): Promise<RolesEntity>;
  abstract updateStatus(
    request: UpdateRoleStatusRequestDto,
  ): Promise<RolesEntity>;
  abstract findAll(options: FindAllOptions): Promise<[RolesEntity[], number]>;
}
