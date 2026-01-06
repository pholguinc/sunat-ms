import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from '../controllers/auth.controller';
import { AuthLoginService } from '../../domain/services/commands/auth-login.service';
import { AuthRegisterService } from '../../domain/services/commands/auth-register.service';
import { AuthLoginUseCase } from '../../application/use-cases/commands/auth-login.use-case';
import { AuthRegisterUseCase } from '../../application/use-cases/commands/auth-register.use-case';
import { AuthRepositoryPort } from '../adapters/ports/auth-repository.port';
import { AuthRepositoryImpl } from '../adapters/implements/auth-repository.impl';
import { AuthGuard } from '../guards/auth.guard';
import { PermissionsGuard } from '../guards/permissions.guard';

@Module({
    imports: [
        JwtModule.register({
            secret: process.env.JWT_SECRET || 'SECRET_KEY',
            signOptions: { expiresIn: '1h' },
        }),
    ],
    controllers: [AuthController],
    providers: [
        // Use Cases
        AuthLoginUseCase,
        AuthRegisterUseCase,
        // Domain Services
        AuthLoginService,
        AuthRegisterService,
        // Guards
        AuthGuard,
        PermissionsGuard, // Add Guard
        // Repositories
        {
            provide: AuthRepositoryPort,
            useClass: AuthRepositoryImpl,
        },
    ],
    exports: [
        AuthRepositoryPort,
        JwtModule,
        AuthGuard,
        PermissionsGuard, // Export Guard
    ],
})
export class AuthModule { }
