import { Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { SearchReniecResponseDto } from '../../dtos/responses/search-reniec-response.dto';
import { SearchReniecService } from '../../../domain/services/queries/search-reniec.service';

@Injectable()
export class SearchReniecUseCase {
    constructor(private readonly service: SearchReniecService) { }

    execute(dni: string): Observable<SearchReniecResponseDto> {
        return this.service.execute(dni).pipe(
            map((entity) => new SearchReniecResponseDto(entity)),
        );
    }
}
