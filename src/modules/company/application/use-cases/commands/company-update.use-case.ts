import { Injectable } from '@nestjs/common';
import { CompanyUpdateService } from '../../../domain/services/commands/company-update.service';
import { UpdateCompanyRequestDto } from '../../dtos/requests/update-compnay-request.dto';
import { CompanyResponseDto } from '../../dtos/responses/company-response.dto';

@Injectable()
export class CompanyUpdateUseCase {
    constructor(private readonly service: CompanyUpdateService) { }

    async execute(id: string, request: UpdateCompanyRequestDto): Promise<CompanyResponseDto> {
        await this.service.execute(id, request);
        return new CompanyResponseDto(true, 'Company updated successfully');
    }
}
