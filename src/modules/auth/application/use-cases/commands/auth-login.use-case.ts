import { Injectable } from '@nestjs/common';
import { AuthLoginService } from 'src/modules/auth/domain/services/commands/auth-login.service';
import { AuthLoginRequestDto } from '../../dtos/requests/auth-login-request.dto';
import { AuthLoginResponseDto } from '../../dtos/responses/auth-login-response.dto';

@Injectable()
export class AuthLoginUseCase {
    constructor(private readonly authLoginService: AuthLoginService) { }

    async execute(request: AuthLoginRequestDto): Promise<AuthLoginResponseDto> {
        return this.authLoginService.execute(request);
    }
}
