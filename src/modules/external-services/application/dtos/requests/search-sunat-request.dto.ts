import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Length } from 'class-validator';

export class SearchSunatRequestDto {
    @ApiProperty({
        example: '20123456789',
        description: 'Número de RUC a consultar',
        minLength: 11,
        maxLength: 11,
    })
    @IsString()
    @IsNotEmpty()
    @Length(11, 11)
    ruc: string;
}
