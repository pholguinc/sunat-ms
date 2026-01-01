import { Injectable, NotFoundException } from '@nestjs/common';
import { CompanyRepositoryPort } from '../../../infrastructure/adapters/ports/company-repository.port';
import { CompanyEntity } from '../../entities/company.entity';

@Injectable()
export class CompanyFindByIdService {
    constructor(private readonly repository: CompanyRepositoryPort) { }

    async execute(id: string): Promise<CompanyEntity> {
        const company = await this.repository.findById(id);
        if (!company) {
            throw new NotFoundException(`Company with id ${id} not found`);
        }
        return company;
    }
}
