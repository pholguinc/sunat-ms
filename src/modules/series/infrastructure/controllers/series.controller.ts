import { Body, Controller, Post, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBody } from '@nestjs/swagger';
import { SeriesCreateUseCase } from '../../application/use-cases/commands/series-create.use-case';
import { SeriesCreateRequestDto } from '../../application/dtos/requests/series-create-request.dto';
import { ApiErrorResponses, ApiSuccessResponse } from 'src/utils/decorators/api-swagger.decorator';
import { SeriesResponseDto } from '../../application/dtos/responses/series-response.dto';

@ApiTags('Series (Correlativos)')
@Controller('series')
export class SeriesController {
  constructor(private readonly createUseCase: SeriesCreateUseCase) { }

  @Post()
  @ApiOperation({ summary: 'Crear nueva serie de documentos' })
  @ApiSuccessResponse(HttpStatus.CREATED, 'Serie creada exitosamente', SeriesResponseDto)
  @ApiErrorResponses(HttpStatus.BAD_REQUEST, HttpStatus.CONFLICT, HttpStatus.INTERNAL_SERVER_ERROR)
  @ApiBody({ type: SeriesCreateRequestDto })
  async createInvoice(@Body() request: SeriesCreateRequestDto) {
    return await this.createUseCase.execute(request);
  }
}
