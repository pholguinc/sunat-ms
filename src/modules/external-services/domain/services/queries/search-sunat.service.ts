import { Injectable, BadRequestException } from '@nestjs/common';
import { ExternalServicesRepositoryPort } from '../../interfaces/external-services-repository.port';
import { Observable } from 'rxjs';
import { SunatCompanyEntity } from '../../entities/sunat-company.entity';

@Injectable()
export class SearchSunatService {
    constructor(private readonly repository: ExternalServicesRepositoryPort) { }

    execute(ruc: string): Observable<SunatCompanyEntity> {
        if (!ruc) {
            throw new BadRequestException('El RUC es requerido');
        }
        return this.repository.getDataSunat(ruc);
    }
}
