import { SystemConfigEntity } from '../entities/system-config.entity';

export class SystemConfigFactory {
    static createFromPrisma(data: any): SystemConfigEntity {
        return new SystemConfigEntity(
            data.id,
            data.nameCompany,
            data.logoUrl,
            data.faviconUrl,
            data.companyId,
            data.branchId,
            data.createdAt,
            data.updatedAt,
            data.company,
            data.branch,
        );
    }
}