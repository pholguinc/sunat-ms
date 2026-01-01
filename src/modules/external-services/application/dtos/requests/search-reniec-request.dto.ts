import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Length } from 'class-validator';

export class SearchReniecRequestDto {
    @ApiProperty({
        example: '12345678',
        description: 'Número de DNI a consultar',
        minLength: 8,
        maxLength: 8,
    })
    @IsString()
    @IsNotEmpty()
    @Length(8, 8)
    dni: string;
}
