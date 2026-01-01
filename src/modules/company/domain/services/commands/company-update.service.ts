import { Injectable, NotFoundException } from '@nestjs/common';
import { CompanyRepositoryPort } from '../../../infrastructure/adapters/ports/company-repository.port';
import { CompanyEntity } from '../../entities/company.entity';
import { UpdateCompanyRequestDto } from '../../../application/dtos/requests/update-compnay-request.dto';

@Injectable()
export class CompanyUpdateService {
    constructor(private readonly repository: CompanyRepositoryPort) { }

    async execute(id: string, request: UpdateCompanyRequestDto): Promise<CompanyEntity> {
        const existing = await this.repository.findById(id);
        if (!existing) {
            throw new NotFoundException(`Company with id ${id} not found`);
        }
        return this.repository.update(id, request);
    }
}
