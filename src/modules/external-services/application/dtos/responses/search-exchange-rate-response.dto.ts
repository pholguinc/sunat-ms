import { ApiProperty } from '@nestjs/swagger';

export class SearchExchangeRateResponseDto {
    @ApiProperty({ example: 'USD', description: 'Moneda' })
    moneda: string;

    @ApiProperty({ example: 3.75, description: 'Precio de compra' })
    compra: number;

    @ApiProperty({ example: 3.80, description: 'Precio de venta' })
    venta: number;

    @ApiProperty({ example: 'SBS', description: 'Fuente de datos' })
    origen: string;

    @ApiProperty({ example: '2023-12-01', description: 'Fecha del tipo de cambio' })
    fecha: string;

    constructor(data: Partial<SearchExchangeRateResponseDto>) {
        Object.assign(this, data);
    }
}
