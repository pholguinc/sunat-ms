import { Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { SearchSunatResponseDto } from '../../dtos/responses/search-sunat-response.dto';
import { SearchSunatService } from '../../../domain/services/queries/search-sunat.service';

@Injectable()
export class SearchSunatUseCase {
    constructor(private readonly service: SearchSunatService) { }

    execute(ruc: string): Observable<SearchSunatResponseDto> {
        return this.service.execute(ruc).pipe(
            map((entity) => new SearchSunatResponseDto(entity)),
        );
    }
}
