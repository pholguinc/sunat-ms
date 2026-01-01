import { Observable } from 'rxjs';
import { SunatCompanyEntity } from '../entities/sunat-company.entity';

export interface ISearchSunat {
    execute(ruc: string): Observable<SunatCompanyEntity>;
}
