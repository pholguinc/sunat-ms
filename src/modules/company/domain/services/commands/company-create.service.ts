import { Injectable } from '@nestjs/common';
import { CompanyRepositoryPort, CompanyPaginatedResult } from '../../../infrastructure/adapters/ports/company-repository.port';
import { CompanyEntity } from '../../entities/company.entity';
import { CreateCompanyRequestDto } from '../../../application/dtos/requests/create-company-request.dto';

@Injectable()
export class CompanyCreateService {
    constructor(private readonly repository: CompanyRepositoryPort) { }

    async execute(request: CreateCompanyRequestDto, certificadoBase64: string): Promise<CompanyEntity> {
        // Domain validations could go here
        return this.repository.create(request, certificadoBase64);
    }
}
