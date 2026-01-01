import { Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { SearchExchangeRateResponseDto } from '../../dtos/responses/search-exchange-rate-response.dto';
import { SearchExchangeRateService } from '../../../domain/services/queries/search-exchange-rate.service';

@Injectable()
export class SearchExchangeRateUseCase {
    constructor(private readonly service: SearchExchangeRateService) { }

    execute(): Observable<SearchExchangeRateResponseDto> {
        return this.service.execute().pipe(
            map((entity) => new SearchExchangeRateResponseDto(entity)),
        );
    }
}
