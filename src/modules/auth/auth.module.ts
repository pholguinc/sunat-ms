import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './controllers/auth.controller';
import { AuthService } from './services/auth.service';
import { AuthRepository } from './repositories/auth.repository';
import { AuthGuard } from './guards/auth.guard';

@Module({
    imports: [
        JwtModule.register({
          secret: process.env.JWT_SECRET || 'SECRET_KEY', // Cambiar por env
          signOptions: { expiresIn: '1h' },
        }),
      ],
  controllers: [AuthController],
  providers: [AuthService, AuthRepository, AuthGuard],
  exports: [JwtModule, AuthGuard],
})
export class AuthModule {}
