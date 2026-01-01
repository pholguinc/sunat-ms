import { Observable } from 'rxjs';
import { ExchangeRateEntity } from '../entities/exchange-rate.entity';

export interface ISearchExchangeRate {
    execute(): Observable<ExchangeRateEntity>;
}
