import { SeriesPaginatedRequestDto } from "../../application/dtos/requests/series-paginated-request.dto";
import { SeriesPaginatedResponseDto } from "../../application/dtos/responses/series-paginated-response.dto";

export interface ISeriesFindAll {
    execute(request: SeriesPaginatedRequestDto): Promise<SeriesPaginatedResponseDto>;
}