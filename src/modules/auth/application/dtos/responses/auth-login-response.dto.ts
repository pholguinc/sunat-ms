import { ApiProperty } from '@nestjs/swagger';

export class AuthLoginResponseDto {
    @ApiProperty({
        example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        description: 'Token JWT de acceso',
    })
    access_token: string;

    constructor(accessToken: string) {
        this.access_token = accessToken;
    }
}
