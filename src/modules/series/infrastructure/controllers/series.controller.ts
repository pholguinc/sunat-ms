import { Body, Controller, Post, HttpStatus, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBody, ApiQuery } from '@nestjs/swagger';
import { SeriesCreateUseCase } from '../../application/use-cases/commands/series-create.use-case';
import { SeriesCreateRequestDto } from '../../application/dtos/requests/series-create-request.dto';
import { ApiErrorResponses, ApiSuccessResponse } from 'src/utils/decorators/api-swagger.decorator';
import { SeriesResponseDto } from '../../application/dtos/responses/series-response.dto';
import { SeriesPaginatedRequestDto } from '../../application/dtos/requests/series-paginated-request.dto';
import { SeriesFindAllUseCase } from '../../application/use-cases/queries/series-find-all.use-case';

@ApiTags('Series (Correlativos)')
@Controller('series')
export class SeriesController {
  constructor(private readonly createUseCase: SeriesCreateUseCase, private readonly findAllUseCase: SeriesFindAllUseCase) { }

  @Post()
  @ApiOperation({ summary: 'Crear nueva serie de documentos' })
  @ApiSuccessResponse(HttpStatus.CREATED, 'Serie creada exitosamente', SeriesResponseDto)
  @ApiErrorResponses(HttpStatus.BAD_REQUEST, HttpStatus.CONFLICT, HttpStatus.INTERNAL_SERVER_ERROR)
  @ApiBody({ type: SeriesCreateRequestDto })
  async createInvoice(@Body() request: SeriesCreateRequestDto) {
    return await this.createUseCase.execute(request);
  }

  @Get('list')
  @ApiOperation({
    summary: 'Obtener la lista de todos las series paginada',
    description: 'Permite obtener todos las series registradas',
  })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'search', required: false, type: String })
  @ApiQuery({ name: 'isActive', required: false, type: Boolean })
  @ApiSuccessResponse(HttpStatus.OK, 'Lista de roles obtenida correctamente')
  @ApiErrorResponses(
    HttpStatus.BAD_REQUEST,
    HttpStatus.CONFLICT,
    HttpStatus.INTERNAL_SERVER_ERROR,
  )
  async findAll(@Query() query: SeriesPaginatedRequestDto) {
    return this.findAllUseCase.execute(query);
  }
}
