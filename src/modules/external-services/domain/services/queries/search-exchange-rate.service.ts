import { Injectable } from '@nestjs/common';
import { ExternalServicesRepositoryPort } from '../../interfaces/external-services-repository.port';
import { Observable } from 'rxjs';
import { ExchangeRateEntity } from '../../entities/exchange-rate.entity';

@Injectable()
export class SearchExchangeRateService {
    constructor(private readonly repository: ExternalServicesRepositoryPort) { }

    execute(): Observable<ExchangeRateEntity> {
        return this.repository.getDataExchangeRate();
    }
}
