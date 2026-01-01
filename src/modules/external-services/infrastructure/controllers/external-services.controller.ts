import { Controller, Get, HttpStatus, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { ApiErrorResponses, ApiSuccessResponse } from 'src/utils/decorators/api-swagger.decorator';
import { SearchReniecUseCase } from '../../application/use-cases/queries/search-reniec.use-case';
import { SearchSunatUseCase } from '../../application/use-cases/queries/search-sunat.use-case';
import { SearchExchangeRateUseCase } from '../../application/use-cases/queries/search-exchange-rate.use-case';
import { SearchReniecRequestDto } from '../../application/dtos/requests/search-reniec-request.dto';
import { SearchSunatRequestDto } from '../../application/dtos/requests/search-sunat-request.dto';
import { SearchReniecResponseDto } from '../../application/dtos/responses/search-reniec-response.dto';
import { SearchSunatResponseDto } from '../../application/dtos/responses/search-sunat-response.dto';
import { SearchExchangeRateResponseDto } from '../../application/dtos/responses/search-exchange-rate-response.dto';

@ApiTags('Servicios Externos')
@Controller('external-services')
export class ExternalServicesController {
    constructor(
        private readonly reniecUseCase: SearchReniecUseCase,
        private readonly sunatUseCase: SearchSunatUseCase,
        private readonly exchangeRateUseCase: SearchExchangeRateUseCase,
    ) { }

    @Get('reniec')
    @ApiOperation({ summary: 'Consultar datos de persona por DNI (RENIEC)' })
    @ApiSuccessResponse(HttpStatus.OK, 'Datos de persona obtenidos correctamente', SearchReniecResponseDto)
    @ApiErrorResponses(HttpStatus.BAD_REQUEST, HttpStatus.INTERNAL_SERVER_ERROR)
    getDataReniec(@Query() query: SearchReniecRequestDto) {
        return this.reniecUseCase.execute(query.dni);
    }

    @Get('sunat')
    @ApiOperation({ summary: 'Consultar datos de empresa por RUC (SUNAT)' })
    @ApiSuccessResponse(HttpStatus.OK, 'Datos de empresa obtenidos correctamente', SearchSunatResponseDto)
    @ApiErrorResponses(HttpStatus.BAD_REQUEST, HttpStatus.INTERNAL_SERVER_ERROR)
    getDataSunat(@Query() query: SearchSunatRequestDto) {
        return this.sunatUseCase.execute(query.ruc);
    }

    @Get('exchange-rate')
    @ApiOperation({ summary: 'Consultar tipo de cambio actual (SBS/SUNAT)' })
    @ApiSuccessResponse(HttpStatus.OK, 'Tipo de cambio obtenido correctamente', SearchExchangeRateResponseDto)
    @ApiErrorResponses(HttpStatus.BAD_REQUEST, HttpStatus.INTERNAL_SERVER_ERROR)
    getDataExchangeRate() {
        return this.exchangeRateUseCase.execute();
    }
}
