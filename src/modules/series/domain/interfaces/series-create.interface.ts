import { SeriesCreateRequestDto } from "../../application/dtos/requests/series-create-request.dto";
import { SeriesResponseDto } from '../../application/dtos/responses/series-response.dto';

export interface ISeriesCreate {
      execute(request: SeriesCreateRequestDto): Promise<SeriesResponseDto>;
    
}