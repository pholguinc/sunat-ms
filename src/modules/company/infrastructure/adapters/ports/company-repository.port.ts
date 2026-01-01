
// Helper interface for pagination result in domain (or just return the App DTO if following prompt looseness)
// Prompt doesn't specify pagination details. I'll define a generic interface here or use the DTO if needed.

import { CreateCompanyRequestDto } from "src/modules/company/application/dtos/requests/create-company-request.dto";
import { UpdateCompanyRequestDto } from "src/modules/company/application/dtos/requests/update-compnay-request.dto";
import { CompanyEntity } from "src/modules/company/domain/entities/company.entity";

// But to separate, I will return a raw structure.
export interface CompanyPaginatedResult {
    items: CompanyEntity[];
    totalItems: number;
    currentPage: number;
    totalPages: number;
}

export abstract class CompanyRepositoryPort {
    abstract create(request: CreateCompanyRequestDto, certificadoBase64: string): Promise<CompanyEntity>;
    abstract findAll(page: number, limit: number, search: string | null): Promise<CompanyPaginatedResult>;
    abstract findById(id: string): Promise<CompanyEntity | null>;
    abstract update(id: string, request: UpdateCompanyRequestDto): Promise<CompanyEntity>;
}
