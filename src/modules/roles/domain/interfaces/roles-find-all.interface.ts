import { RolesPaginatedRequestDto } from "../../application/dtos/requests/roles-paginated-request.dto";
import { RolesPaginatedResponseDto } from "../../application/dtos/responses/roles-paginated-response.dto";

export interface IRolesFindAll {
  execute(request: RolesPaginatedRequestDto): Promise<RolesPaginatedResponseDto>;
}