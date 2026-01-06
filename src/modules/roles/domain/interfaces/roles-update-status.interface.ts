import { UpdateRoleStatusRequestDto } from "../../application/dtos/requests/update-role-status-request.dto";
import { RolesResponseDto } from "../../application/dtos/responses/roles-response.dto";
import { RolesEntity } from "../entities/roles.entity";

export interface IRolesUpdateStatus {
  execute(request: UpdateRoleStatusRequestDto): Promise<RolesResponseDto>;
}