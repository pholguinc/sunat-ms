import { Observable } from 'rxjs';
import { ReniecPersonEntity } from '../entities/reniec-person.entity';
import { SunatCompanyEntity } from '../entities/sunat-company.entity';
import { ExchangeRateEntity } from '../entities/exchange-rate.entity';

export abstract class ExternalServicesRepositoryPort {
    abstract getDataReniec(dni: string): Observable<ReniecPersonEntity>;
    abstract getDataSunat(ruc: string): Observable<SunatCompanyEntity>;
    abstract getDataExchangeRate(): Observable<ExchangeRateEntity>;
}
