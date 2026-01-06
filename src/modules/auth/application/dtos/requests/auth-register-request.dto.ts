import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, IsStrongPassword, IsUUID } from 'class-validator';

export class AuthRegisterRequestDto {
    @ApiProperty({
        example: 'johndoe',
        description: 'Nombre de usuario único',
    })
    @IsString()
    @IsNotEmpty()
    username: string;

    @ApiProperty({
        example: 'John',
        description: 'Nombre del usuario',
    })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({
        example: 'Doe',
        description: 'Apellido del usuario',
    })
    @IsString()
    @IsNotEmpty()
    lastName: string;

    @ApiProperty({
        example: 'john.doe@email.com',
        description: 'Correo electrónico del usuario',
    })
    @IsEmail()
    @IsNotEmpty()
    email: string;

    @ApiProperty({
        example: 'SecurePass123!',
        description: 'Contraseña segura (mínimo 8 caracteres, mayúsculas, minúsculas, números y símbolos)',
    })
    @IsStrongPassword()
    @IsNotEmpty()
    password: string;

    @ApiProperty({
        example: 'uuid-branch-123',
        description: 'ID de la sucursal',
    })
    @IsUUID()
    @IsNotEmpty()
    branchId: string;

    @ApiProperty({
        example: 'uuid-role-456',
        description: 'ID del rol',
    })
    @IsUUID()
    @IsNotEmpty()
    roleId: string;
}
