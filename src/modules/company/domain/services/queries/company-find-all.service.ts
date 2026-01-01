import { Injectable } from '@nestjs/common';
import { CompanyRepositoryPort, CompanyPaginatedResult } from '../../../infrastructure/adapters/ports/company-repository.port';

@Injectable()
export class CompanyFindAllService {
    constructor(private readonly repository: CompanyRepositoryPort) { }

    async execute(page: number, limit: number, search: string | null): Promise<CompanyPaginatedResult> {
        return this.repository.findAll(page, limit, search);
    }
}
