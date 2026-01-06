import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class AuthLoginRequestDto {
    @ApiProperty({
        example: 'johndoe',
        description: 'Nombre de usuario o correo electrónico',
    })
    @IsString()
    @IsNotEmpty()
    username: string;

    @ApiProperty({
        example: 'SecurePass123!',
        description: 'Contraseña del usuario',
    })
    @IsString()
    @IsNotEmpty()
    password: string;
}
