import { SystemConfigEntity } from "src/modules/system-config/domain/entities/system-config.entity";

export abstract class SystemConfigRepositoryPort {
    abstract findByBranchId(branchId: string): Promise<SystemConfigEntity | null>;
}