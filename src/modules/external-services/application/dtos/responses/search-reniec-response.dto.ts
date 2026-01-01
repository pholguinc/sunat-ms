import { ApiProperty } from '@nestjs/swagger';

export class SearchReniecResponseDto {
    @ApiProperty({ example: '12345678', description: 'Número de DNI' })
    dni: string;

    @ApiProperty({ example: 'JUAN', description: 'Nombres' })
    nombres: string;

    @ApiProperty({ example: 'PEREZ', description: 'Apellido Paterno' })
    apellidoPaterno: string;

    @ApiProperty({ example: 'GOMEZ', description: 'Apellido Materno' })
    apellidoMaterno: string;

    @ApiProperty({ example: '1', description: 'Dígena de verificación' })
    codVerifica: string;

    constructor(data: Partial<SearchReniecResponseDto>) {
        Object.assign(this, data);
    }
}
