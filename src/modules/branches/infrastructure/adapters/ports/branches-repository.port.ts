import { BranchesCreateRequestDto } from "src/modules/branches/application/dtos/requests/branches-create-request.dto";
import { BranchesEntity } from "src/modules/branches/domain/entities/branches.entity";

export abstract class BranchesRepositoryPort {
  abstract create(data: BranchesCreateRequestDto): Promise<BranchesEntity>;

  abstract findByName(name: string): Promise<BranchesEntity | null>;

  abstract findByOne(id: string): Promise<BranchesEntity | null>;
}