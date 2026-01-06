import { Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { SystemConfigRepositoryPort } from '../ports/system-config-repository.port';
import { SystemConfigEntity } from 'src/modules/system-config/domain/entities/system-config.entity';
import { SystemConfigFactory } from 'src/modules/system-config/domain/factories/system-config.factory';

@Injectable()
export class SystemConfigRepositoryImpl extends SystemConfigRepositoryPort {
    constructor(private readonly prisma: PrismaService) {
        super();
    }

    async findByBranchId(branchId: string): Promise<SystemConfigEntity | null> {
        const config = await this.prisma.systemConfiguration.findUnique({
            where: { branchId },
            include: {
                company: true,
                branch: true,
            },
        });

        if (!config) return null;

        return SystemConfigFactory.createFromPrisma(config);
    }
}