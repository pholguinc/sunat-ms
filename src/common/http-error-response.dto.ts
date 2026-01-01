import { ApiProperty } from '@nestjs/swagger';

export class HttpErrorResponseDto {
    @ApiProperty({ example: 400, description: 'Código de estado HTTP' })
    statusCode: number;

    @ApiProperty({ example: 'Solicitud inválida', description: 'Mensaje de error' })
    message: string | string[];

    @ApiProperty({ example: 'Bad Request', description: 'Nombre del error', required: false })
    error?: string;
}
