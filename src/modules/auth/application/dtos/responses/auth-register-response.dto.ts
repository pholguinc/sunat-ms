import { ApiProperty } from '@nestjs/swagger';

export class AuthRegisterResponseDto {
    @ApiProperty({
        example: 'Usuario registrado exitosamente',
        description: 'Mensaje de confirmación del registro',
    })
    message: string;

    @ApiProperty({
        example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        description: 'Token de acceso (JWT) para auto-login',
        required: false,
    })
    accessToken?: string;

    constructor(message: string, accessToken?: string) {
        this.message = message;
        this.accessToken = accessToken;
    }
}
