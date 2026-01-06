import { RolesEntity } from '../entities/roles.entity';
import { CreateRoleRequestDto } from '../../application/dtos/requests/roles-create-request.dto';
import { Role } from '@prisma/client';
import { RolesResponseDto } from '../../application/dtos/responses/roles-response.dto';

export interface IRolesCreate {
  execute(data: CreateRoleRequestDto): Promise<RolesResponseDto>;
}