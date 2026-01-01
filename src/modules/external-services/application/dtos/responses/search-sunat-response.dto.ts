import { ApiProperty } from '@nestjs/swagger';

export class SearchSunatResponseDto {
    @ApiProperty({ example: '20123456789', description: 'Número de RUC' })
    ruc: string;

    @ApiProperty({ example: 'EMPRESA S.A.C.', description: 'Razón Social' })
    razonSocial: string;

    @ApiProperty({ example: 'ACTIVO', description: 'Estado del contribuyente' })
    estado: string;

    @ApiProperty({ example: 'HABIDO', description: 'Condición del contribuyente' })
    condicion: string;

    @ApiProperty({ example: 'AV. PRINCIPAL 123', description: 'Dirección fiscal' })
    direccion: string;

    @ApiProperty({ example: '150101', description: 'Código de Ubigeo' })
    ubigeo: string;

    @ApiProperty({ example: 'LIMA', description: 'Departamento' })
    departamento: string;

    @ApiProperty({ example: 'LIMA', description: 'Provincia' })
    provincia: string;

    @ApiProperty({ example: 'LIMA', description: 'Distrito' })
    distrito: string;

    constructor(data: Partial<SearchSunatResponseDto>) {
        Object.assign(this, data);
    }
}
