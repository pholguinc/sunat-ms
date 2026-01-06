import { Injectable } from '@nestjs/common';
import { SystemConfigFindByBranchService } from '../../../domain/services/queries/system-config-find-by-branch.service';
import { SystemConfigResponseDto } from '../../dtos/responses/system-config-response.dto';

@Injectable()
export class SystemConfigFindByBranchUseCase {
    constructor(private readonly service: SystemConfigFindByBranchService) { }

    async execute(branchId: string): Promise<SystemConfigResponseDto> {
        const entity = await this.service.execute(branchId);
        return {
            id: entity.id,
            nameCompany: entity.nameCompany,
            logoUrl: entity.logoUrl,
            faviconUrl: entity.faviconUrl,
            companyId: entity.companyId,
            branchId: entity.branchId,
            company: entity.company,
            branch: entity.branch,
        };
    }
}
