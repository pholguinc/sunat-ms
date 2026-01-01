import { Observable } from 'rxjs';
import { ReniecPersonEntity } from '../entities/reniec-person.entity';

export interface ISearchReniec {
    execute(dni: string): Observable<ReniecPersonEntity>;
}
