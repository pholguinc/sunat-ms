import { ApiProperty } from "@nestjs/swagger";

export class SendSunatResponseDto {
    @ApiProperty({ example: true, description: 'Indicador de éxito (true: Aceptado, false: Rechazado)' })
    status: boolean;

    @ApiProperty({ example: '0', description: 'Código de respuesta de SUNAT (0 = Aceptado)' })
    response_sunat_code: string;

    @ApiProperty({ example: 'La Factura número F001-43 ha sido aceptada', description: 'Descripción de la respuesta de SUNAT' })
    response_sunat_description: string;

    @ApiProperty({ example: 'F001-43', description: 'ID de referencia del comprobante', required: false })
    reference_id?: string;
}
