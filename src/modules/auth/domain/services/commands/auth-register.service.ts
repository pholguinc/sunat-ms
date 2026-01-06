import { ConflictException, Injectable } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';
import { AuthRepositoryPort } from 'src/modules/auth/infrastructure/adapters/ports/auth-repository.port';
import { AuthRegisterResponseDto } from 'src/modules/auth/application/dtos/responses/auth-register-response.dto';
import { IAuthRegisterData } from '../../interfaces/auth-credentials.interface';

@Injectable()
export class AuthRegisterService {
    constructor(
        private readonly repository: AuthRepositoryPort,
        private readonly jwtService: JwtService,
    ) { }

    async execute(data: IAuthRegisterData): Promise<AuthRegisterResponseDto> {
        // Check if username already exists
        const existingUsername = await this.repository.findByUsername(data.username);
        if (existingUsername) {
            throw new ConflictException('El nombre de usuario ya existe');
        }

        // Check if email already exists
        const existingEmail = await this.repository.findByEmail(data.email);
        if (existingEmail) {
            throw new ConflictException('El correo electrónico ya está registrado');
        }

        const hashedPassword = await bcrypt.hash(data.password, 10);
        const newUser = await this.repository.create(data, hashedPassword);

        const payload = {
            sub: newUser.id,
            username: newUser.username,
            roleId: newUser.roleId,
            branchId: newUser.branchId
        };
        const accessToken = this.jwtService.sign(payload);

        return new AuthRegisterResponseDto('Usuario registrado exitosamente', accessToken);
    }
}
