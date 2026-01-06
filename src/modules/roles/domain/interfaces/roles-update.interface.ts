import { UpdateRoleRequestDto } from '../../application/dtos/requests/roles-updated-request.dto';
import { RolesResponseDto } from '../../application/dtos/responses/roles-response.dto';
import { RolesEntity } from '../entities/roles.entity';

export interface IRolesUpdate {
  execute(id: string, request: UpdateRoleRequestDto): Promise<RolesResponseDto>;
}