import { Injectable } from '@nestjs/common';
import { CompanyFindByIdService } from '../../../domain/services/queries/company-find-by-id.service';
import { CompanyEntity } from '../../../domain/entities/company.entity';

@Injectable()
export class CompanyFindByIdUseCase {
    constructor(private readonly service: CompanyFindByIdService) { }

    async execute(id: string): Promise<CompanyEntity> {
        return this.service.execute(id);
    }
}
