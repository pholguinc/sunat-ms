import { RolesAllResponseDto } from "../../application/dtos/responses/roles-all-response.dto";
import { RolesEntity } from "../entities/roles.entity";

export interface IRolesFindOne {
  execute(id: string): Promise<RolesEntity>;
}