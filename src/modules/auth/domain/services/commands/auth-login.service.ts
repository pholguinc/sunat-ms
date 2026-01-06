import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AuthRepositoryPort } from 'src/modules/auth/infrastructure/adapters/ports/auth-repository.port';
import { IAuthCredentials } from '../../interfaces/auth-credentials.interface';
import { AuthLoginResponseDto } from 'src/modules/auth/application/dtos/responses/auth-login-response.dto';

@Injectable()
export class AuthLoginService {
    constructor(
        private readonly repository: AuthRepositoryPort,
        private readonly jwtService: JwtService,
    ) { }

    async execute(credentials: IAuthCredentials): Promise<AuthLoginResponseDto> {
        const user = await this.repository.findByUsernameOrEmail(credentials.username);
        if (!user) {
            throw new UnauthorizedException('Usuario no encontrado');
        }

        const isValid = await this.repository.validatePassword(user, credentials.password);
        if (!isValid) {
            throw new UnauthorizedException('Contraseña incorrecta');
        }

        const payload = {
            sub: user.id,
            username: user.username,
            roleId: user.roleId,
            branchId: user.branchId
        };
        const accessToken = this.jwtService.sign(payload);

        return new AuthLoginResponseDto(accessToken);
    }
}
