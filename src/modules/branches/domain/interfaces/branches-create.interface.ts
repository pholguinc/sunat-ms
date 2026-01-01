import { BranchesCreateRequestDto } from "../../application/dtos/requests/branches-create-request.dto";
import { BranchesResponseDto } from "../../application/dtos/responses/branches-response.dto";

export interface IBranchesCreate {
  execute(request: BranchesCreateRequestDto): Promise<BranchesResponseDto>;
}