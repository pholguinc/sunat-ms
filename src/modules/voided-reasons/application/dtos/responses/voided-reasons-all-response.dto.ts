import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class VoidedReasonsAllResponseDto {
    @ApiProperty({
        example: 'cuid_123456789',
        description: 'Identificador único del motivo de anulación',
    })
    id: string;

    @ApiProperty({
        example: 'ERR_RUC',
        description: 'Código único del motivo de anulación',
    })
    codigo: string;

    @ApiProperty({
        example: 'Error en RUC/DNI del Cliente',
        description: 'Nombre descriptivo del motivo de anulación',
    })
    nombre: string;

    @ApiProperty({
        example: 'Se emitió el comprobante con RUC o número de documento de identidad incorrecto del cliente',
        description: 'Descripción detallada del motivo de anulación',
    })
    descripcion: string;

    @ApiPropertyOptional({
        example: 'Error en RUC del cliente - Se consignó 20123456789 cuando el correcto es 20987654321',
        description: 'Ejemplo de uso del motivo de anulación',
        nullable: true,
    })
    ejemplo: string | null;

    @ApiProperty({
        example: 'ERROR_DATOS_CLIENTE',
        description: 'Categoría a la que pertenece el motivo (ERROR_DATOS_CLIENTE, ERROR_DESCRIPCION, ERROR_CALCULO, ERROR_TRIBUTARIO, ERROR_ADMINISTRATIVO, OPERACION_NO_REALIZADA, ERROR_DOCUMENTO, ERROR_PAGO, OTROS)',
    })
    categoria: string;

    @ApiProperty({
        example: true,
        description: 'Indica si el motivo requiere una justificación adicional al anular',
    })
    requiereJustificacion: boolean;

    @ApiProperty({
        example: true,
        description: 'Indica si el motivo de anulación está activo',
    })
    activo: boolean;

    @ApiProperty({
        example: 1,
        description: 'Orden de visualización del motivo',
    })
    orden: number;

    @ApiProperty({
        example: '2025-12-01T10:00:00.000Z',
        description: 'Fecha de creación del registro',
    })
    createdAt: Date;

    @ApiPropertyOptional({
        example: '2025-12-15T15:30:00.000Z',
        description: 'Fecha de última actualización del registro',
        nullable: true,
    })
    updatedAt: Date | null;
}