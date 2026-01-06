import { Injectable } from '@nestjs/common';
import { AuthRegisterService } from 'src/modules/auth/domain/services/commands/auth-register.service';
import { AuthRegisterRequestDto } from '../../dtos/requests/auth-register-request.dto';
import { AuthRegisterResponseDto } from '../../dtos/responses/auth-register-response.dto';

@Injectable()
export class AuthRegisterUseCase {
    constructor(private readonly authRegisterService: AuthRegisterService) { }

    async execute(request: AuthRegisterRequestDto): Promise<AuthRegisterResponseDto> {
        return this.authRegisterService.execute(request);
    }
}
