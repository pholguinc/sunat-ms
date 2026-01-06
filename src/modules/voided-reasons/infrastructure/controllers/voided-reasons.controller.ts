import { Controller, Get, HttpStatus, Query } from '@nestjs/common';
import { VoidedReasonsFindAllService } from '../../domain/services/queries/voided-reasons-find-all.service';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { ApiErrorResponses, ApiSuccessResponse } from 'src/utils/decorators/api-swagger.decorator';
import { VoidedReasonsPaginatedRequestDto } from '../../application/dtos/requests/voided-reasons-paginated-request.dto';
import { VoidedReasonsPaginatedResponseDto } from '../../application/dtos/responses/voided-reasons-paginate-response.dto';

@ApiTags('Voided Reasons')
@Controller('voided-reasons')
export class VoidedReasonsController {

    constructor(
        private readonly findAllUseCase: VoidedReasonsFindAllService,
    ) { }

    @Get()
    @ApiOperation({
        summary: 'Obtener lista paginada de motivos de anulación',
        description: `Obtiene una lista paginada de todos los motivos de anulación disponibles para comunicar bajas a SUNAT.
        
Los motivos están organizados en las siguientes categorías:
- **ERROR_DATOS_CLIENTE**: Errores en RUC, razón social o dirección del cliente
- **ERROR_DESCRIPCION**: Errores en descripción de productos, cantidades o códigos
- **ERROR_CALCULO**: Errores en precios, IGV, totales o tipos de cambio
- **ERROR_TRIBUTARIO**: Errores en afectación tributaria o tasas de impuestos
- **ERROR_ADMINISTRATIVO**: Comprobantes duplicados, emitidos por error o al cliente equivocado
- **OPERACION_NO_REALIZADA**: Ventas canceladas, servicios no prestados o mercadería devuelta
- **ERROR_DOCUMENTO**: Documentos no entregados, perdidos o deteriorados
- **ERROR_PAGO**: Errores en forma de pago, medio de pago o plazos
- **OTROS**: Otros motivos no contemplados`,
    })
    @ApiSuccessResponse(
        HttpStatus.OK,
        'Lista de motivos de anulación obtenida correctamente',
        VoidedReasonsPaginatedResponseDto,
    )
    @ApiErrorResponses(
        HttpStatus.BAD_REQUEST,
        HttpStatus.INTERNAL_SERVER_ERROR,
    )
    async findAll(@Query() query: VoidedReasonsPaginatedRequestDto): Promise<VoidedReasonsPaginatedResponseDto> {
        return this.findAllUseCase.execute(query);
    }

}