import { Injectable, NotFoundException } from '@nestjs/common';
import { SystemConfigRepositoryPort } from '../../../infrastructure/adapters/ports/system-config-repository.port';
import { SystemConfigEntity } from '../../entities/system-config.entity';

@Injectable()
export class SystemConfigFindByBranchService {
    constructor(private readonly repository: SystemConfigRepositoryPort) { }

    async execute(branchId: string): Promise<SystemConfigEntity> {
        const config = await this.repository.findByBranchId(branchId);

        if (!config) {
            throw new NotFoundException(`Configuración no encontrada para la sucursal ${branchId}`);
        }

        return config;
    }
}
