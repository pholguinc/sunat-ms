import { BranchesEntity } from "../entities/branches.entity";

export class BranchesFactory {
  static createFromPrisma(dto: BranchesEntity): BranchesEntity {
    return new BranchesEntity(
      dto.id,
      dto.name,
      dto.address,
      dto.phone,
      dto.email,
      dto.companyId,
      dto.isActive,
      dto.createdAt,
      dto.updatedAt,
    );
  }
}